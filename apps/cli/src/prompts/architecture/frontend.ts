import type { Backend, Frontend } from "@/types";

import { log } from "@clack/prompts";

import { DEFAULT_CONFIG } from "@/constants";
import { isFrontendAllowedWithBackend } from "@/config/compatibility-rules";
import { getPromptDriver, isFirstPrompt } from "@/presentation/context";
import { exitCancelled, exitWithError } from "@/presentation/errors";
import { canPromptInteractively } from "@/presentation/prompt-environment";
import type { PromptMultiResolution, PromptOption } from "@/prompts/core/prompt-contract";
import {
  GO_BACK_SYMBOL,
  isCancel,
  isGoBack,
  navigableMultiselect,
  navigableSelect,
  setIsFirstPrompt,
} from "@/prompts/core/navigable";
import { getAuthIncompatibility } from "@/types";

export const WEB_FRONTEND_PROMPT_OPTIONS: PromptOption<Frontend>[] = [
  {
    value: "tanstack-router",
    label: "TanStack Router",
    hint: "Modern and scalable routing for React Applications",
  },
  {
    value: "react-router",
    label: "React Router",
    hint: "A user-obsessed, standards-focused, multi-strategy router",
  },
  {
    value: "react-vite",
    label: "React + Vite",
    hint: "Client-routed React SPA powered by Vite",
  },
  {
    value: "vanilla-vite",
    label: "Vite (Vanilla TypeScript)",
    hint: "Framework-free TypeScript, HTML, and CSS powered by Vite",
  },
  {
    value: "vue",
    label: "Vue 3 + Vite",
    hint: "Standalone Vue 3 SPA powered by Vite",
  },
  {
    value: "next",
    label: "Next.js",
    hint: "The React Framework for the Web",
  },
  {
    value: "vinext",
    label: "Vinext",
    hint: "The Vite Compiler for Next.js",
  },
  {
    value: "nuxt",
    label: "Nuxt",
    hint: "The Progressive Web Framework for Vue.js",
  },
  {
    value: "svelte",
    label: "SvelteKit",
    hint: "Full-stack Svelte framework with SSR and server routes",
  },
  {
    value: "solid",
    label: "Solid",
    hint: "Simple and performant reactivity for building user interfaces",
  },
  {
    value: "solid-start",
    label: "SolidStart",
    hint: "Full-stack Solid framework with SSR and API routes",
  },
  {
    value: "tanstack-start-solid",
    label: "TanStack Start (Solid)",
    hint: "TanStack Start on Solid with TanStack Router and server routes",
  },
  {
    value: "astro",
    label: "Astro",
    hint: "Content-focused with Island Architecture",
  },
  {
    value: "tanstack-start",
    label: "TanStack Start",
    hint: "SSR, Server Functions, API Routes and more with TanStack Router",
  },
  {
    value: "qwik",
    label: "Qwik",
    hint: "Resumable framework with instant load times",
  },
  {
    value: "angular",
    label: "Angular",
    hint: "Enterprise-grade TypeScript framework by Google",
  },
  {
    value: "redwood",
    label: "RedwoodJS",
    hint: "Opinionated fullstack (React + GraphQL + Prisma)",
  },
  {
    value: "fresh",
    label: "Fresh",
    hint: "Deno-native framework with islands architecture",
  },
];

export const NATIVE_FRONTEND_PROMPT_OPTIONS: PromptOption<Frontend>[] = [
  {
    value: "native-bare",
    label: "StyleSheet",
    hint: "Expo with StyleSheet (no styling library)",
  },
  {
    value: "native-uniwind",
    label: "Uniwind",
    hint: "Fastest Tailwind bindings for React Native with HeroUI Native",
  },
  {
    value: "native-unistyles",
    label: "Unistyles",
    hint: "Consistent styling for React Native",
  },
];

type FrontendPromptContext = {
  frontendOptions?: Frontend[];
  backend?: Backend;
  auth?: string;
};

export function resolveFrontendPrompt(
  context: FrontendPromptContext = {},
): PromptMultiResolution<Frontend> {
  const options = [
    ...WEB_FRONTEND_PROMPT_OPTIONS.filter((option) =>
      isFrontendAllowedWithBackend(option.value, context.backend, context.auth),
    ),
    ...NATIVE_FRONTEND_PROMPT_OPTIONS,
  ];

  return context.frontendOptions !== undefined
    ? {
        shouldPrompt: false,
        mode: "multiple",
        options,
        autoValue: context.frontendOptions,
      }
    : {
        shouldPrompt: true,
        mode: "multiple",
        options,
        initialValue: DEFAULT_CONFIG.frontend,
      };
}

/**
 * Reason a frontend selection leaves the requested auth with no backend to run on. The prompt asks
 * again instead of handing the backend prompt a selection it has no choice for.
 */
export function getFrontendSelectionIssue(
  frontends: Frontend[],
  context: Pick<FrontendPromptContext, "backend" | "auth"> = {},
): string | null {
  return getAuthIncompatibility(
    context.auth,
    { ecosystem: "typescript", backend: context.backend, frontend: frontends },
    { partial: true },
  );
}

export async function getFrontendChoice(
  frontendOptions?: Frontend[],
  backend?: Backend,
  auth?: string,
): Promise<Frontend[] | symbol> {
  const resolution = resolveFrontendPrompt({ frontendOptions, backend, auth });
  if (!resolution.shouldPrompt) {
    return (resolution.autoValue as Frontend[]) ?? [];
  }
  const allowedValues = new Set(resolution.options.map((option) => option.value));
  const initialValues =
    (resolution.initialValue as Frontend[] | undefined) ?? DEFAULT_CONFIG.frontend;
  const initialTypes = [
    ...(initialValues.some((value) =>
      WEB_FRONTEND_PROMPT_OPTIONS.some((option) => option.value === value),
    )
      ? (["web"] as const)
      : []),
    ...(initialValues.some((value) =>
      NATIVE_FRONTEND_PROMPT_OPTIONS.some((option) => option.value === value),
    )
      ? (["native"] as const)
      : []),
  ];

  const restart = getPromptDriver()?.checkpointDecisions?.();
  while (true) {
    restart?.();
    const wasFirstPrompt = isFirstPrompt();

    const frontendTypes = await navigableMultiselect({
      message: "Select project type",
      options: [
        {
          value: "web",
          label: "Web",
          hint: "React, Vue or Svelte Web Application",
        },
        {
          value: "native",
          label: "Native",
          hint: "Create a React Native/Expo app",
        },
      ],
      required: false,
      initialValues: initialTypes.length > 0 ? [...initialTypes] : ["web"],
    });

    if (isGoBack(frontendTypes)) return GO_BACK_SYMBOL;
    if (isCancel(frontendTypes)) return exitCancelled("Operation cancelled");

    setIsFirstPrompt(false);

    const result: Frontend[] = [];
    let shouldRestart = false;

    if (frontendTypes.includes("web")) {
      const webOptions = WEB_FRONTEND_PROMPT_OPTIONS.filter((option) =>
        allowedValues.has(option.value),
      );
      const initialWebValue =
        initialValues.find((value) => webOptions.some((option) => option.value === value)) ??
        webOptions[0]?.value;

      const webFramework = await navigableSelect<Frontend>({
        message: "Select web framework",
        options: webOptions,
        ...(initialWebValue ? { initialValue: initialWebValue } : {}),
      });

      if (isGoBack(webFramework)) {
        shouldRestart = true;
      } else if (isCancel(webFramework)) {
        return exitCancelled("Operation cancelled");
      } else {
        result.push(webFramework as Frontend);
      }
    }

    if (shouldRestart) {
      setIsFirstPrompt(wasFirstPrompt);
      continue;
    }

    if (frontendTypes.includes("native")) {
      const nativeOptions = NATIVE_FRONTEND_PROMPT_OPTIONS.filter((option) =>
        allowedValues.has(option.value),
      );
      const initialNativeValue =
        initialValues.find((value) =>
          nativeOptions.some((option) => option.value === value),
        ) ?? nativeOptions[0]?.value;
      const nativeFramework = await navigableSelect<Frontend>({
        message: "Choose native",
        options: nativeOptions,
        ...(initialNativeValue ? { initialValue: initialNativeValue } : {}),
      });

      if (isGoBack(nativeFramework)) {
        if (frontendTypes.includes("web")) {
          shouldRestart = true;
        } else {
          setIsFirstPrompt(wasFirstPrompt);
          continue;
        }
      } else if (isCancel(nativeFramework)) {
        return exitCancelled("Operation cancelled");
      } else {
        result.push(nativeFramework as Frontend);
      }
    }

    if (shouldRestart) {
      setIsFirstPrompt(wasFirstPrompt);
      continue;
    }

    const selectionIssue = getFrontendSelectionIssue(result, { backend, auth });
    if (selectionIssue) {
      // Without a terminal the same defaults would be chosen again, so stop with the reason.
      if (!canPromptInteractively()) return exitWithError(selectionIssue);
      log.warn(`${selectionIssue}. Choose other frontends, or go back to change earlier answers.`);
      setIsFirstPrompt(wasFirstPrompt);
      continue;
    }

    return result;
  }
}

export async function getNativeFrontendChoice(frontendOptions?: Frontend[]): Promise<Frontend[] | symbol> {
  if (frontendOptions !== undefined) {
    return frontendOptions.filter((frontend) => frontend.startsWith("native-"));
  }

  const nativeFramework = await navigableSelect<Frontend>({
    message: "Choose React Native app type",
    options: NATIVE_FRONTEND_PROMPT_OPTIONS,
    initialValue: "native-bare",
  });

  if (isGoBack(nativeFramework)) return GO_BACK_SYMBOL;
  if (isCancel(nativeFramework)) return exitCancelled("Operation cancelled");

  return [nativeFramework as Frontend];
}
