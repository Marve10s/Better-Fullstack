import { lifecycleResult } from "@better-fullstack/project-lifecycle/contracts";
import { CRYSTAL_PROJECT_DEFAULTS } from "@better-fullstack/types";
import { intro, log, note, outro } from "@clack/prompts";
import consola from "consola";
import fs from "fs-extra";
import path from "node:path";
import pc from "picocolors";

import type { BetaTuiSession } from "@/tui/start";
import type {
  Addons,
  CreateInput,
  DirectoryConflict,
  PresetOptionSelection,
  ProjectConfig,
  ToolingCategoryId,
} from "@/types";

import { resolveCreateConfigBase } from "@/config/config-source";
import { displayConfig } from "@/config/display-config";
import {
  getRequestedAuthRejection,
  getRequestedDatabaseSetupRejection,
  getRequestedJobQueueRejection,
  getRequestedOrmRejection,
  getRequestedVectorDbRejection,
  resolveCompatibilityAdjustments,
} from "@/config/stack-compatibility";
import { getTemplateConfig, getTemplateDescription } from "@/config/templates";
import { BUILDER_URL, getDefaultConfig } from "@/constants";
import { CreateCommandOptionsSchema } from "@/create-command-input";
import { createProject } from "@/helpers/core/create-project";
import { generateReproducibleCommand } from "@/lifecycle/generate-reproducible-command";
import { getCurrentLifecycleVersions } from "@/lifecycle/scaffold-manifest";
import { openUrl } from "@/platform/open-url";
import { isSilent, runWithContextAsync } from "@/presentation/context";
import { CLIError, UserCancelledError, exitCancelled, exitWithError } from "@/presentation/errors";
import { displayPreflightWarnings } from "@/presentation/preflight-display";
import { canPromptInteractively } from "@/presentation/prompt-environment";
import { renderTitle } from "@/presentation/render-title";
import {
  assertGeneratedVerificationComplete,
  runGeneratedChecks,
} from "@/project/generated-checks";
import {
  handleDirectoryConflict,
  overwriteFingerprint,
  setupProjectDirectory,
} from "@/project/project-directory";
import { addToHistory } from "@/project/project-history";
import { gatherConfig } from "@/prompts/core/config-prompts";
import { isCancel, isGoBack, navigableSelect } from "@/prompts/core/navigable";
import { getProjectName } from "@/prompts/project/project-name";
import {
  SHAPE_DEFAULT_ECOSYSTEM,
  dotnetFrontendPartSpecs,
  mobilePlatformFromFlags,
  nativeMobilePartSpecs,
  noticeNativeInstallSkipped,
  shapeFlagsForEcosystem,
} from "@/prompts/project/project-shape";
import { getVersionChannelChoice } from "@/prompts/project/version-channel";
import {
  maybeShowTelemetryNotice,
  type TelemetrySource,
  trackEvent,
  trackProjectCreation,
} from "@/telemetry/analytics";
import {
  ProjectCreationError,
  projectCreationFailure,
  type CreationStage,
} from "@/telemetry/creation-failure";
import {
  getKotlinJavaIncompatibilityReason,
  getReplacedCodeQualityTools,
  getToolingCapability,
  getToolingCategory,
  hasJavaScriptWorkspaceRoot,
  isToolingOverlayOnly,
  toolingRequiresJavaScriptWorkspace,
  isToolingOverlayPart,
  legacyProjectConfigToStackParts,
} from "@/types";
import {
  getProvidedFlags,
  assertShapeInputIsUsable,
  assertCrystalInputIsUsable,
  assertRubyInputIsUsable,
  processAndValidateFlags,
  processProvidedFlagsWithoutValidation,
  validateConfigCompatibility,
} from "@/validation";

export interface CreateHandlerOptions {
  silent?: boolean;
  generatedCheckRunner?: typeof runGeneratedChecks;
}

type BuilderPromptEnvironment = {
  npmConfigUserAgent?: string;
  forceBuilderPrompt?: string;
  skipBuilderPrompt?: string;
  silent?: boolean;
  stdinIsTTY?: boolean;
  stdoutIsTTY?: boolean;
  ci?: string;
};

type BuilderPromptGateInput = Pick<CreateInput, "yes" | "part" | "template"> &
  Partial<ProjectConfig> & {
    config?: string;
    fromHistory?: number;
    yolo?: boolean;
    manualDb?: boolean;
    dryRun?: boolean;
  };

const NON_STACK_CREATE_OPTION_KEYS = new Set([
  "template",
  "fromHistory",
  "config",
  "yes",
  "yolo",
  "manualDb",
  "part",
  "verbose",
  "dryRun",
  "verify",
  "versionChannel",
  "directoryConflict",
  "renderTitle",
  "disableAnalytics",
  "tui",
  "motion",
]);

const CREATE_STACK_FLAG_KEYS = new Set(
  Object.keys(CreateCommandOptionsSchema.shape).filter(
    (key) => !NON_STACK_CREATE_OPTION_KEYS.has(key),
  ),
);

function hasCreateStackFlags(input: BuilderPromptGateInput): boolean {
  return Object.entries(input).some(([key, value]) => {
    if (value === undefined) return false;
    if (key === "template" && value === "none") return false;
    return CREATE_STACK_FLAG_KEYS.has(key);
  });
}

export function shouldShowBuilderRecommendationPrompt({
  input,
  hasConfigBase,
  environment = {},
}: {
  input: BuilderPromptGateInput;
  hasConfigBase: boolean;
  environment?: BuilderPromptEnvironment;
}): boolean {
  if (environment.skipBuilderPrompt === "1") return false;
  if (
    !canPromptInteractively({
      silent: environment.silent,
      stdinIsTTY: environment.stdinIsTTY,
      stdoutIsTTY: environment.stdoutIsTTY,
      ci: environment.ci,
    })
  ) {
    return false;
  }
  if (
    input.yes ||
    input.yolo ||
    input.manualDb ||
    input.dryRun ||
    input.part?.length ||
    hasConfigBase ||
    input.config ||
    input.fromHistory ||
    (input.template && input.template !== "none")
  ) {
    return false;
  }
  if (hasCreateStackFlags(input)) return false;
  if (environment.forceBuilderPrompt === "1") return true;
  return Boolean(environment.npmConfigUserAgent);
}

async function showBuilderRecommendationPrompt() {
  note(
    `The Web Builder walks the full stack visually - every option, live compatibility checks - and hands you back a single command to run.\n\n${BUILDER_URL}`,
    "Prefer a visual builder?",
  );

  const response = await navigableSelect<"open" | "continue" | "tui">({
    message: "How would you like to continue?",
    options: [
      {
        value: "open",
        label: "Open the Web Builder",
        hint: "recommended - opens in your browser",
      },
      {
        value: "continue",
        label: "Continue in the CLI",
      },
      {
        value: "tui",
        label: "Try the new full-screen TUI (beta)",
        hint: "downloads the TUI runtime once",
      },
    ],
    initialValue: "open",
  });

  if (isCancel(response) || isGoBack(response)) return exitCancelled("Operation cancelled");

  if (response === "open") {
    try {
      await openUrl(BUILDER_URL);
      log.success(pc.blue("Opened Web Builder in your browser."));
    } catch {
      log.message(`Please visit ${BUILDER_URL}`);
    }
    outro(pc.magenta("Web Builder is ready when you are."));
    return "opened" as const;
  }

  return response;
}

export function shouldStartBetaTui(
  input: Pick<CreateInput, "yes" | "part"> & { tui?: boolean },
  hasConfigBase: boolean,
  builderChoice: string | undefined,
  environment?: Parameters<typeof canPromptInteractively>[0],
): boolean {
  if (!input.tui && builderChoice !== "tui") return false;
  if (input.yes || input.part?.length || hasConfigBase) return false;
  return canPromptInteractively(environment);
}

function getYesBaseConfig(flagConfig: Partial<ProjectConfig>): ProjectConfig {
  if (flagConfig.ecosystem === "crystal")
    return { ...getDefaultConfig(), ...CRYSTAL_PROJECT_DEFAULTS };
  const baseConfig = getDefaultConfig();
  if (
    flagConfig.stackParts?.length &&
    !isToolingOverlayOnly(flagConfig.stackParts) &&
    !hasJavaScriptWorkspaceRoot(flagConfig.stackParts)
  ) {
    baseConfig.addons = baseConfig.addons.filter(
      (addon) => !toolingRequiresJavaScriptWorkspace(addon),
    );
  }

  if (flagConfig.ecosystem === "php") {
    return {
      ...baseConfig,
      frontend: ["none"],
      backend: "none",
      runtime: "none",
      api: "none",
      database: "none",
      orm: "none",
      auth: "none",
      addons: [],
      examples: [],
      phpWebFramework: "slim",
    };
  }

  // A disabled Rust backend must not inherit the SeaORM backend default.
  if (flagConfig.ecosystem === "rust" && flagConfig.rustWebFramework === "none") {
    return { ...baseConfig, rustOrm: "none", database: "none" };
  }

  if (flagConfig.ecosystem !== "react-native") {
    return baseConfig;
  }

  return {
    ...baseConfig,
    backend: "none",
    runtime: "none",
    frontend: ["native-bare"],
    addons: [],
    examples: [],
    database: "none",
    orm: "none",
    auth: "none",
    payments: "none",
    email: "none",
    fileUpload: "none",
    effect: "none",
    dbSetup: "none",
    api: "none",
    webDeploy: "none",
    serverDeploy: "none",
    cssFramework: "none",
    uiLibrary: "none",
    stateManagement: "none",
    forms: "none",
    testing: "none",
    realtime: "none",
    jobQueue: "none",
    animation: "none",
    logging: "none",
    observability: "none",
    featureFlags: "none",
    integrations: "none",
    ecommerce: "none",
    analytics: "none",
    webMcp: "none",
    cms: "none",
    caching: "none",
    rateLimit: "none",
    botProtection: "none",
    i18n: "none",
    search: "none",
    vectorDb: "none",
    fileStorage: "none",
    mobileNavigation: "expo-router",
    mobileUI: "none",
    mobileStorage: "none",
    mobileTesting: "none",
    mobilePush: "none",
    mobileOTA: "none",
    mobileDeepLinking: "none",
    mobileLibraries: [],
  };
}

function expandToolingOverlay(config: ProjectConfig): ProjectConfig {
  const overlayParts = config.stackParts ?? [];
  if (overlayParts.length === 0) return config;
  if (!overlayParts.every((part) => getToolingCapability(part.toolId))) return config;

  const mismatchedPart = overlayParts.find((part) => !isToolingOverlayPart(part));
  if (mismatchedPart) {
    exitWithError(
      `Tooling part does not match its capability binding: ${mismatchedPart.role}:${mismatchedPart.ecosystem}:${mismatchedPart.toolId}`,
    );
  }

  const overlayCategories = new Set<ToolingCategoryId>();
  const overlayToolIds: Addons[] = [];
  for (const part of overlayParts) {
    const capability = getToolingCapability(part.toolId);
    if (!capability) continue;
    overlayCategories.add(capability.category);
    overlayToolIds.push(part.toolId as Addons);
  }

  const categoriesToReplace = new Set<ToolingCategoryId>(
    [...overlayCategories].filter(
      (category) => getToolingCategory(category)?.selectionMode === "single",
    ),
  );
  if (overlayToolIds.includes("vite-plus")) {
    categoriesToReplace.add("workspaceRunner");
    categoriesToReplace.add("codeQuality");
    categoriesToReplace.add("gitHooks");
  }

  const replacedQualityTools = getReplacedCodeQualityTools(overlayToolIds);
  const addons = (config.addons ?? []).filter((toolId) => {
    if (toolId === "none" || replacedQualityTools.includes(toolId)) return false;
    const capability = getToolingCapability(toolId);
    return !capability || !categoriesToReplace.has(capability.category);
  });
  for (const toolId of overlayToolIds) {
    if (!addons.includes(toolId)) addons.push(toolId);
  }

  const compatibilityConfig = { ...config, addons, stackParts: undefined };
  return {
    ...config,
    addons,
    stackParts: legacyProjectConfigToStackParts(compatibilityConfig, "selected"),
  };
}

function reportCompatibilityAdjustments(adjustments: string[]) {
  if (isSilent() || adjustments.length === 0) return;
  log.warn(pc.yellow("Adjusted incompatible options (use --yolo to bypass):"));
  for (const adjustment of adjustments) {
    log.message(pc.yellow(`  ${adjustment}`));
  }
}

function rejectAdjustedRequestedFlags(
  config: ProjectConfig,
  changes: Partial<ProjectConfig>,
  providedFlags: Set<string>,
  configBase: Partial<CreateInput> | undefined,
) {
  const adjustedConfig = { ...config, ...changes };
  // A database or ORM replayed from a saved config or history entry is the user's choice too.
  const isRequested = (key: "database" | "orm" | "dbSetup" | "runtime") =>
    providedFlags.has(key) || configBase?.[key] !== undefined;
  const rejection =
    (providedFlags.has("jobQueue")
      ? getRequestedJobQueueRejection(config.jobQueue, adjustedConfig)
      : null) ??
    (providedFlags.has("vectorDb")
      ? getRequestedVectorDbRejection(config.vectorDb, adjustedConfig)
      : null) ??
    (providedFlags.has("auth") ? getRequestedAuthRejection(config.auth, adjustedConfig) : null) ??
    getRequestedDatabaseSetupRejection(
      {
        database: isRequested("database") ? config.database : undefined,
        dbSetup: isRequested("dbSetup") ? config.dbSetup : undefined,
        runtime: isRequested("runtime") ? config.runtime : undefined,
      },
      adjustedConfig,
    ) ??
    getRequestedOrmRejection(
      {
        database: isRequested("database") ? config.database : undefined,
        orm: isRequested("orm") ? config.orm : undefined,
      },
      adjustedConfig,
    );
  if (rejection) exitWithError(rejection);
}

function shouldPromptForVersionChannel(
  input: CreateInput & { projectName?: string },
  hasConfigBase: boolean,
): boolean {
  if (
    input.yes ||
    input.part?.length ||
    hasConfigBase ||
    input.versionChannel !== undefined ||
    isSilent()
  ) {
    return false;
  }

  return canPromptInteractively();
}

export function normalizeKotlinJavaSelection(config: ProjectConfig) {
  const hasJavaGraphBackend = config.stackParts?.some(
    (part) =>
      part.role === "backend" &&
      part.ecosystem === "java" &&
      !part.ownerPartId &&
      part.source !== "provided",
  );
  if ((!hasJavaGraphBackend && config.ecosystem !== "java") || config.javaLanguage !== "kotlin") {
    return;
  }
  const kotlinBlocker = getKotlinJavaIncompatibilityReason(config);
  if (!kotlinBlocker) return;
  config.javaLanguage = "java";
  if (config.stackParts) {
    config.stackParts = config.stackParts.filter(
      (part) =>
        !(
          part.role === "language" &&
          part.ecosystem === "java" &&
          part.toolId === "kotlin" &&
          part.source !== "provided"
        ),
    );
  }
  if (!isSilent()) {
    log.warn(pc.yellow(`JVM language set to Java: ${kotlinBlocker}`));
  }
}

export async function createProjectHandler(
  input: CreateInput & {
    projectName?: string;
    fromHistory?: number;
    config?: string;
    presetOptions?: PresetOptionSelection;
    tui?: boolean;
    motion?: boolean;
  },
  options: CreateHandlerOptions = {},
) {
  const { silent = false, generatedCheckRunner = runGeneratedChecks } = options;

  return runWithContextAsync({ silent }, async () => {
    const startTime = Date.now();
    const timeScaffolded = new Date().toISOString();
    let telemetrySource: TelemetrySource = silent
      ? "programmatic"
      : input.yes || input.part?.length || input.config || input.fromHistory
        ? "cli-flags"
        : "cli-interactive";
    let failureStage: CreationStage = "configuration";
    let failureConfig: Partial<ProjectConfig> | Record<string, unknown> = input;
    let betaTui: BetaTuiSession | undefined;

    try {
      if (!isSilent() && input.renderTitle !== false) {
        renderTitle();
      }
      if (!isSilent()) intro(pc.magenta("Creating a new Better Fullstack project"));

      await maybeShowTelemetryNotice();

      if (!isSilent() && input.yolo) {
        consola.fatal("YOLO mode enabled - skipping checks. Things may break!");
      }

      const configBase = await resolveCreateConfigBase(input);
      const hasConfigBase = configBase !== undefined;
      let builderChoice: Awaited<ReturnType<typeof showBuilderRecommendationPrompt>> | undefined;
      if (
        !input.tui &&
        shouldShowBuilderRecommendationPrompt({
          input,
          hasConfigBase,
          environment: {
            npmConfigUserAgent: process.env.npm_config_user_agent,
            forceBuilderPrompt: process.env.BFS_FORCE_BUILDER_PROMPT,
            skipBuilderPrompt: process.env.BFS_SKIP_BUILDER_PROMPT,
          },
        })
      ) {
        builderChoice = await showBuilderRecommendationPrompt();
        if (builderChoice === "opened") return;
      }
      if (shouldStartBetaTui(input, hasConfigBase, builderChoice)) {
        const { startBetaTui } = await import("@/tui/start");
        betaTui = await startBetaTui({
          projectName: input.projectName,
          motion: input.motion,
          versionChannel: input.versionChannel,
        });
      } else if (input.tui && !isSilent()) {
        const reason =
          input.yes || input.part?.length || hasConfigBase
            ? "The beta TUI cannot be combined with --yes, --part, --config, or --from-history."
            : "The beta TUI is not available in this terminal.";
        log.warn(`${reason} Continuing in the classic CLI.`);
      }

      if (hasConfigBase && !isSilent()) {
        log.info(
          pc.cyan(
            input.config
              ? `Using stack from config file: ${input.config}`
              : `Using stack from history entry #${input.fromHistory}`,
          ),
        );
      }

      const definedInput = Object.fromEntries(
        Object.entries(input).filter(([, value]) => value !== undefined),
      ) as typeof input;
      const explicitInput = {
        ...definedInput,
        projectDirectory: input.projectName,
      };
      const originalInput = {
        ...configBase,
        ...explicitInput,
      };
      failureConfig = originalInput;
      const providedFlags = getProvidedFlags(explicitInput);
      // Auth replayed from a saved config or history entry is the user's choice, so an
      // unsupported provider is rejected rather than reset like an unrequested default.
      if (configBase?.auth !== undefined) providedFlags.add("auth");

      // Input-only, so it runs before any directory is resolved, cleared, or
      // created. A rejected shape must never cost the user their files.
      assertCrystalInputIsUsable(originalInput);
      assertRubyInputIsUsable(originalInput);
      assertShapeInputIsUsable(originalInput, providedFlags);

      failureStage = "directory_preparation";
      const useDefaultsForName = Boolean(input.yes) || hasConfigBase;
      let currentPathInput: string;
      if (useDefaultsForName && input.projectName) {
        currentPathInput = input.projectName;
      } else if (useDefaultsForName) {
        const defaultConfig = getDefaultConfig();
        let defaultName: string = defaultConfig.relativePath;
        let counter = 1;
        while (
          (await fs.pathExists(path.resolve(process.cwd(), defaultName))) &&
          (await fs.readdir(path.resolve(process.cwd(), defaultName))).length > 0
        ) {
          defaultName = `${defaultConfig.projectName}-${counter}`;
          counter++;
        }
        currentPathInput = defaultName;
      } else {
        currentPathInput = await getProjectName(input.projectName);
      }

      const versionChannel = shouldPromptForVersionChannel(input, hasConfigBase)
        ? await getVersionChannelChoice()
        : (input.versionChannel ?? configBase?.versionChannel ?? "stable");

      let finalResolvedPath: string;
      let finalBaseName: string;
      let shouldClearDirectory = false;
      let reviewedOverwrite: string | undefined;

      if (input.dryRun) {
        finalBaseName = path.basename(currentPathInput);
        finalResolvedPath = path.resolve(process.cwd(), currentPathInput);
      } else {
        let finalPathInput: string;

        try {
          if (input.directoryConflict) {
            const result = await handleDirectoryConflictProgrammatically(
              currentPathInput,
              input.directoryConflict,
            );
            finalPathInput = result.finalPathInput;
            shouldClearDirectory = result.shouldClearDirectory;
          } else {
            const result = await handleDirectoryConflict(currentPathInput);
            finalPathInput = result.finalPathInput;
            shouldClearDirectory = result.shouldClearDirectory;
          }
        } catch (error) {
          if (error instanceof UserCancelledError || error instanceof CLIError) {
            throw error;
          }
          const elapsedTimeMs = Date.now() - startTime;
          return {
            success: false,
            projectConfig: {
              projectName: "",
              projectDir: "",
              relativePath: "",
              ecosystem: "typescript",
              database: "none",
              orm: "none",
              backend: "none",
              runtime: "none",
              frontend: [],
              addons: [],
              examples: [],
              auth: "none",
              payments: "none",
              email: "none",
              fileUpload: "none",
              effect: "none",
              git: false,
              packageManager: "npm",
              versionChannel: "stable",
              install: false,
              dbSetup: "none",
              api: "none",
              webDeploy: "none",
              serverDeploy: "none",
              cssFramework: "none",
              uiLibrary: "none",
              ai: "none",
              stateManagement: "none",
              validation: "zod",
              forms: "react-hook-form",
              testing: "vitest",
              realtime: "none",
              jobQueue: "none",
              animation: "none",
              logging: "none",
              observability: "none",
              rustWebFramework: "none",
              rustFrontend: "none",
              rustOrm: "none",
              rustApi: "none",
              rustCli: "none",
              rustLibraries: [],
              rustLogging: "none",
              rustErrorHandling: "none",
              rustCaching: "none",
              rustAuth: "none",
              rustRealtime: "none",
              rustMessageQueue: "none",
              rustObservability: "none",
              rustTemplating: "none",
              cms: "none",
              caching: "none",
              rateLimit: "none",
              botProtection: "none",
              i18n: "none",
              search: "none",
              vectorDb: "none",
              featureFlags: "none",
              integrations: "none",
              ecommerce: "none",
              analytics: "none",
              webMcp: "none",
              fileStorage: "none",
              mobileNavigation: "none",
              mobileUI: "none",
              mobileStorage: "none",
              mobileTesting: "none",
              mobilePush: "none",
              mobileOTA: "none",
              mobileDeepLinking: "none",
              mobileLibraries: [],
              pythonWebFramework: "none",
              pythonOrm: "none",
              pythonValidation: "none",
              pythonAi: [],
              pythonAuth: "none",
              pythonApi: "none",
              pythonTaskQueue: "none",
              pythonGraphql: "none",
              pythonQuality: "none",
              pythonTesting: [],
              pythonCaching: "none",
              pythonRealtime: "none",
              pythonObservability: "none",
              pythonLogging: "none",
              pythonCli: [],
              pythonCloudSdk: "none",
              pythonHttpClient: "none",
              pythonData: [],
              pythonMedia: "none",
              pythonServer: "none",
              pythonPackageManager: "uv",
              pythonMessageQueue: "none",
              goWebFramework: "none",
              goOrm: "none",
              goApi: "none",
              goCli: "none",
              goLogging: "none",
              goAuth: "none",
              goTesting: [],
              goRealtime: "none",
              goMessageQueue: "none",
              goCaching: "none",
              goConfig: "none",
              goObservability: "none",
              goValidation: "none",
              goQuality: "none",
              goMigrations: "none",
              goTemplating: "none",
              goProtoTooling: "none",
              goDI: "none",
              crystalWebFramework: "none",
              crystalOrm: "none",
              crystalAuth: "none",
              crystalTesting: "none",
              crystalValidation: "none",
              crystalCache: "none",
              crystalJobs: "none",
              javaWebFramework: "none",
              javaBuildTool: "none",
              javaOrm: "none",
              javaAuth: "none",
              javaApi: "none",
              javaLogging: "none",
              javaLibraries: [],
              javaTestingLibraries: [],
              dotnetWebFramework: "none",
              dotnetOrm: "none",
              dotnetAuth: "none",
              dotnetApi: "none",
              dotnetTesting: [],
              dotnetJobQueue: "none",
              dotnetRealtime: "none",
              dotnetObservability: [],
              dotnetValidation: "none",
              dotnetCaching: "none",
              dotnetDeploy: "none",
              dotnetLibraries: [],
              rubyWebFramework: "none",
              rubyOrm: "none",
              rubyAuth: "none",
              rubyTesting: "none",
              rubyValidation: "none",
              rubyCache: "none",
              rubyJobQueue: "none",
              rubyEmail: "none",
              rubyLogging: "none",
              rubyHttpClient: "none",
              phpWebFramework: "none",
              phpOrm: "none",
              phpAuth: "none",
              phpTesting: "none",
              phpValidation: "none",
              phpCache: "none",
              phpJobQueue: "none",
              phpEmail: "none",
              phpLogging: "none",
              phpHttpClient: "none",
              elixirWebFramework: "none",
              elixirOrm: "none",
              elixirAuth: "none",
              elixirApi: "none",
              elixirRealtime: "none",
              elixirJobs: "none",
              elixirValidation: "none",
              elixirHttp: "none",
              elixirJson: "none",
              elixirEmail: "none",
              elixirCaching: "none",
              elixirObservability: "none",
              elixirTesting: "none",
              elixirQuality: "none",
              elixirI18n: "none",
              elixirHttpServer: "none",
              elixirApplicationFramework: "none",
              elixirDocumentation: "none",
              elixirClustering: "none",
              elixirLogging: "none",
              elixirConfig: "none",
              elixirMessageQueue: "none",
              elixirTemplating: "none",
              elixirCli: "none",
              elixirDeploy: "none",
              elixirLibraries: [],
              aiDocs: [],
            } satisfies ProjectConfig,
            reproducibleCommand: "",
            timeScaffolded,
            elapsedTimeMs,
            projectDirectory: "",
            relativePath: "",
            error: error instanceof Error ? error.message : String(error),
          };
        }

        const setupResult = await setupProjectDirectory(finalPathInput, false);
        finalResolvedPath = setupResult.finalResolvedPath;
        finalBaseName = setupResult.finalBaseName;
        currentPathInput = finalPathInput;
        if (betaTui && shouldClearDirectory) {
          reviewedOverwrite = await overwriteFingerprint(finalResolvedPath);
        }
      }

      failureStage = "configuration";
      let cliInput = originalInput;

      if (input.template && input.template !== "none") {
        const templateConfig = getTemplateConfig(input.template, input.presetOptions);
        if (templateConfig) {
          if (!isSilent()) {
            log.message(pc.bold(pc.cyan(`Using preset: ${pc.white(input.template)}`)));
            log.message(pc.dim(`   ${getTemplateDescription(input.template)}`));
          }
          const userOverrides: Record<string, unknown> = {};
          for (const [key, value] of Object.entries(originalInput)) {
            if (value !== undefined) {
              userOverrides[key] = value;
            }
          }
          cliInput = {
            ...templateConfig,
            ...userOverrides,
            template: input.template,
            projectDirectory: originalInput.projectDirectory,
          };
        }
      }

      const { validatePreflightConfig } = await import("@better-fullstack/template-generator");

      let config: ProjectConfig;
      if (cliInput.yes || cliInput.part?.length || hasConfigBase) {
        if (!silent) telemetrySource = "cli-flags";
        // No prompts run on this path, so a shape contributes its default
        // ecosystem plus both halves of the stack it decides.
        if (cliInput.shape && cliInput.shape !== "fullstack") {
          const platform =
            cliInput.shape === "mobile" ? mobilePlatformFromFlags(cliInput) : undefined;

          if (cliInput.shape === "frontend" && cliInput.ecosystem === "dotnet") {
            // Only the graph reaches the Blazor templates; the flat field does not.
            cliInput = {
              ...shapeFlagsForEcosystem("frontend", "dotnet", { withoutPrompts: true }),
              ...cliInput,
              part: [
                ...(cliInput.part ?? []),
                ...dotnetFrontendPartSpecs(cliInput.dotnetFrontend ?? "blazor-web-app"),
              ],
            };
          } else if (platform && platform !== "react-native") {
            noticeNativeInstallSkipped(platform, cliInput.install);
            cliInput = {
              ...cliInput,
              install: false,
              part: [
                ...(cliInput.part ?? []),
                ...nativeMobilePartSpecs(
                  platform,
                  cliInput.kotlinMobile ?? "jetpack-compose",
                  cliInput.kotlinMobileLibraries ?? [],
                ),
              ],
            };
          } else {
            const ecosystem = cliInput.ecosystem ?? SHAPE_DEFAULT_ECOSYSTEM[cliInput.shape];
            cliInput = {
              ...shapeFlagsForEcosystem(cliInput.shape, ecosystem, { withoutPrompts: true }),
              ...cliInput,
              ecosystem,
            };
          }
        }
        const flagConfig = processProvidedFlagsWithoutValidation(cliInput, finalBaseName);

        config = expandToolingOverlay({
          ...getYesBaseConfig(flagConfig),
          ...flagConfig,
          projectName: finalBaseName,
          projectDir: finalResolvedPath,
          relativePath: currentPathInput,
          versionChannel,
        });

        if (!cliInput.yolo && !isSilent()) {
          const { changes, adjustments } = resolveCompatibilityAdjustments(config);
          rejectAdjustedRequestedFlags(config, changes, providedFlags, configBase);
          if (adjustments.length > 0) {
            config = { ...config, ...changes };
            cliInput = { ...cliInput, ...changes };
            reportCompatibilityAdjustments(adjustments);
          }
        }

        failureConfig = config;
        validateConfigCompatibility(config, providedFlags, cliInput);

        const yesPreflight = validatePreflightConfig(config);
        if (yesPreflight.hasWarnings && !isSilent()) {
          displayPreflightWarnings(yesPreflight);
        }

        if (!isSilent()) {
          log.info(pc.yellow("Using default/flag options (config prompts skipped):"));
          log.message(displayConfig(config));
        }
      } else {
        const flagConfig = processAndValidateFlags(cliInput, providedFlags, finalBaseName);
        const { projectName: _projectNameFromFlags, ...otherFlags } = flagConfig;

        if (!isSilent() && Object.keys(otherFlags).length > 0) {
          log.info(pc.yellow("Using these pre-selected options:"));
          log.message(displayConfig(otherFlags));
          log.message("");
        }

        const gatheredConfig = await gatherConfig(
          flagConfig,
          finalBaseName,
          finalResolvedPath,
          currentPathInput,
          input.shape,
        );
        config = { ...gatheredConfig, versionChannel };

        if (!cliInput.yolo && !isSilent()) {
          const { changes, adjustments } = resolveCompatibilityAdjustments(config);
          rejectAdjustedRequestedFlags(config, changes, providedFlags, configBase);
          if (adjustments.length > 0) {
            config = { ...config, ...changes };
            cliInput = { ...cliInput, ...changes };
            reportCompatibilityAdjustments(adjustments);
          }
        }

        failureConfig = config;
        validateConfigCompatibility(config, providedFlags, cliInput);
      }

      normalizeKotlinJavaSelection(config);

      const preflight = validatePreflightConfig(config);
      if (preflight.hasWarnings && !isSilent()) {
        displayPreflightWarnings(preflight);
      }

      if (betaTui) {
        const warnings = preflight.warnings.map((warning) => {
          const value = Array.isArray(warning.selectedValue)
            ? warning.selectedValue.join(", ")
            : warning.selectedValue;
          return `No template for ${warning.featureDisplayName} (${value}). ${warning.reason}`;
        });
        if (shouldClearDirectory) warnings.unshift(`Overwrite all files in ${config.projectDir}`);
        await betaTui.review(config, warnings);
        if (
          betaTui.hostsScaffold(config, {
            manualDb: cliInput.manualDb ?? input.manualDb,
            dryRun: input.dryRun,
          })
        ) {
          betaTui.launch(config);
        } else {
          await betaTui.close();
        }
      }

      if (input.dryRun) {
        failureStage = "generation";
        const { generateVirtualProject, EMBEDDED_TEMPLATES } =
          await import("@better-fullstack/template-generator");
        const result = await generateVirtualProject({
          config,
          skipDesignLintValidation: cliInput.yolo,
          templates: EMBEDDED_TEMPLATES,
        });

        if (!result.success || !result.tree) {
          throw new Error(result.error || "Failed to generate project templates");
        }

        const files: string[] = [];
        function walk(
          nodes: { type: string; name: string; children?: unknown[] }[],
          prefix: string,
        ) {
          for (const node of nodes) {
            const current = prefix ? `${prefix}/${node.name}` : node.name;
            if (node.type === "directory" && node.children) {
              walk(node.children as typeof nodes, current);
            } else {
              files.push(current);
            }
          }
        }
        walk(result.tree.root.children, "");

        if (!isSilent()) {
          log.info(
            pc.bold(
              pc.cyan(
                `Dry run complete - ${result.tree.fileCount} files in ${result.tree.directoryCount} directories`,
              ),
            ),
          );
          log.message("");
          log.message(pc.bold("Files that would be created:"));
          for (const file of files) {
            log.message(pc.dim(`  ${file}`));
          }
        }

        const reproducibleCommand = generateReproducibleCommand(config);
        if (!isSilent()) {
          log.message("");
          log.success(
            pc.blue(
              `You can reproduce this setup with the following command:\n${reproducibleCommand}`,
            ),
          );
        }

        const elapsedTimeMs = Date.now() - startTime;
        if (!isSilent()) {
          outro(pc.magenta("No files were written (dry run)."));
        }

        return {
          success: true,
          projectConfig: config,
          reproducibleCommand,
          timeScaffolded,
          elapsedTimeMs,
          projectDirectory: config.projectDir,
          relativePath: config.relativePath,
          dryRun: true,
          fileCount: result.tree.fileCount,
          directoryCount: result.tree.directoryCount,
          files,
          lifecycle: lifecycleResult({
            operation: "create",
            status: "planned",
            projectDir: config.projectDir,
            changes: { added: result.tree.fileCount },
            provenance: {
              source: null,
              target: getCurrentLifecycleVersions(),
              verified: true,
            },
            recovery: { available: false, automaticRollback: true },
            nextActions: ["Run the same command without `--dry-run` to create the project."],
          }),
        };
      }

      failureStage = "directory_preparation";
      const createResult = await createProject(config, {
        onScaffoldCheckpoint: betaTui?.onScaffoldCheckpoint,
        clearExistingDirectory: shouldClearDirectory,
        reviewedOverwrite,
        manualDb: cliInput.manualDb ?? input.manualDb,
        yolo: cliInput.yolo,
      });
      const setupFailures = createResult?.setupFailures ?? [];

      failureStage = "verification";
      if (cliInput.verify ?? input.verify) {
        try {
          assertGeneratedVerificationComplete(await generatedCheckRunner(config));
        } catch (error) {
          throw new ProjectCreationError(
            error instanceof Error ? error.message : String(error),
            "verification",
            error,
          );
        }
      }

      failureStage = "post_installation";
      const reproducibleCommand = generateReproducibleCommand(config);
      if (!isSilent()) {
        log.success(
          pc.blue(
            `You can reproduce this setup with the following command:\n${reproducibleCommand}`,
          ),
        );
      }

      const firstFailure = setupFailures[0];
      await trackProjectCreation(config, input.disableAnalytics, {
        source: telemetrySource,
        success: true,
        setupFailures: setupFailures.map((failure) => failure.step),
        failureStage: firstFailure?.step,
        failureReason: firstFailure?.failureReason,
        durationMs: Date.now() - startTime,
      });
      try {
        await addToHistory(config, reproducibleCommand);
      } catch (historyError) {
        if (!isSilent()) {
          log.warn(
            pc.yellow(
              `Failed to write project history: ${historyError instanceof Error ? historyError.message : String(historyError)}`,
            ),
          );
        }
      }

      const elapsedTimeMs = Date.now() - startTime;
      if (!isSilent()) {
        const elapsedTimeInSeconds = (elapsedTimeMs / 1000).toFixed(2);
        if (setupFailures.length > 0) {
          const stepList = setupFailures.map((f) => f.step).join(", ");
          const installCmd =
            config.packageManager === "npm" ? "npm install" : `${config.packageManager} install`;
          log.warn(
            pc.yellow(
              `Project files were scaffolded in ${config.relativePath}, but ${setupFailures.length} setup step(s) did not complete: ${stepList}.\n` +
                `Review the errors above, then finish setup manually (for example, run '${installCmd}' inside the project).`,
            ),
          );
          outro(
            pc.yellow(
              `Project created with ${setupFailures.length} unfinished setup step(s) in ${pc.bold(elapsedTimeInSeconds)}s.`,
            ),
          );
        } else {
          outro(
            pc.magenta(`Project created successfully in ${pc.bold(elapsedTimeInSeconds)} seconds!`),
          );
        }
      }

      await betaTui?.land({
        config,
        elapsedMs: elapsedTimeMs,
        reproducibleCommand,
        setupFailures: setupFailures.map((failure) => failure.step),
      });

      return {
        success: true,
        projectConfig: config,
        reproducibleCommand,
        timeScaffolded,
        elapsedTimeMs,
        projectDirectory: config.projectDir,
        relativePath: config.relativePath,
        setupFailures,
        lifecycle: createResult.lifecycle,
      };
    } catch (error) {
      if (error instanceof UserCancelledError) {
        if (isSilent()) {
          return {
            success: false,
            error: error.message,
            projectConfig: {} as ProjectConfig,
            reproducibleCommand: "",
            timeScaffolded,
            elapsedTimeMs: Date.now() - startTime,
            projectDirectory: "",
            relativePath: "",
          };
        }
        return;
      }
      await trackEvent(
        "project_created",
        failureConfig,
        {
          source: telemetrySource,
          success: false,
          ...projectCreationFailure(error, failureStage),
          durationMs: Date.now() - startTime,
        },
        input.disableAnalytics,
      );
      if (error instanceof CLIError) {
        if (isSilent()) {
          return {
            success: false,
            error: error.message,
            projectConfig: {} as ProjectConfig,
            reproducibleCommand: "",
            timeScaffolded,
            elapsedTimeMs: Date.now() - startTime,
            projectDirectory: "",
            relativePath: "",
          };
        }
        throw error;
      }
      throw error;
    } finally {
      await betaTui?.close();
    }
  });
}

async function handleDirectoryConflictProgrammatically(
  currentPathInput: string,
  strategy: DirectoryConflict,
) {
  const currentPath = path.resolve(process.cwd(), currentPathInput);

  if (!(await fs.pathExists(currentPath))) {
    return { finalPathInput: currentPathInput, shouldClearDirectory: false };
  }

  const dirContents = await fs.readdir(currentPath);
  const isNotEmpty = dirContents.length > 0;

  if (!isNotEmpty) {
    return { finalPathInput: currentPathInput, shouldClearDirectory: false };
  }

  switch (strategy) {
    case "overwrite":
      return { finalPathInput: currentPathInput, shouldClearDirectory: true };

    case "merge":
      return { finalPathInput: currentPathInput, shouldClearDirectory: false };

    case "increment": {
      let counter = 1;
      const baseName = currentPathInput;
      let finalPathInput = `${baseName}-${counter}`;

      while (
        (await fs.pathExists(path.resolve(process.cwd(), finalPathInput))) &&
        (await fs.readdir(path.resolve(process.cwd(), finalPathInput))).length > 0
      ) {
        counter++;
        finalPathInput = `${baseName}-${counter}`;
      }

      return { finalPathInput, shouldClearDirectory: false };
    }

    case "error":
      throw new Error(
        `Directory "${currentPathInput}" already exists and is not empty. Use directoryConflict: "overwrite", "merge", or "increment" to handle this.`,
      );

    default:
      throw new Error(`Unknown directory conflict strategy: ${strategy}`);
  }
}
