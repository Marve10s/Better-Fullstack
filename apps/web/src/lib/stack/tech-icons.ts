// Icon registry for theme-aware tech icon rendering.
// Maps every tech id from TECH_OPTIONS / ECOSYSTEMS to one of:
//   SiConfig  → rendered from cdn.simpleicons.org with auto-computed colour
//   LocalConfig → rendered from a local /public/icon/* file or external URL

type SiConfig = {
  type: "si";
  slug: string;
  hex: string;
  needsInvert?: "dark" | "light";
  /** Keep brand hex in every theme (skip luminance-based recoloring). */
  fixedColor?: boolean;
};
type LocalConfig = {
  type: "local";
  src: string;
  /** CSS invert strategy for local SVGs that use hardcoded colours.
   *  'dark'  → invert-0 dark:invert  (black icon: show white on dark bg)
   *  'light' → invert dark:invert-0  (white icon: show dark on light bg)
   *  'both'  → no filter             (colourful, always fine)
   *  absent  → no filter             (colourful or currentColor adapts automatically)
   */
  needsInvert?: "dark" | "light" | "both";
};
export type IconConfig = SiConfig | LocalConfig;

function luminance(hex: string): number {
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getSiUrl(slug: string, hex: string): string {
  return `https://cdn.simpleicons.org/${slug}/${hex}`;
}

export function getInvertClass(needsInvert?: "dark" | "light" | "both"): string {
  if (needsInvert === "dark") return "invert-0 dark:invert";
  if (needsInvert === "light") return "invert dark:invert-0";
  return "";
}

export function getBrandInvertClass(hex: string): string {
  const L = luminance(hex);
  if (L < 0.25) return "dark:brightness-0 dark:invert";
  if (L > 0.75) return "brightness-0 dark:brightness-100";
  return "";
}

const SI_URL_PATTERN = /^https:\/\/cdn\.simpleicons\.org\/[^/]+(?:\/([0-9a-fA-F]{6}))?$/;

export function getSiUrlInvertClass(url: string): string {
  const hex = SI_URL_PATTERN.exec(url)?.[1];
  return hex ? getBrandInvertClass(hex) : "";
}

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------
// Keys are the `id` values from TECH_OPTIONS and ECOSYSTEMS.
// currentColor SVGs loaded via <img> always render as black in external context,
// so they need needsInvert: 'dark' to become white on dark backgrounds.

export const ICON_REGISTRY: Record<string, IconConfig> = {
  enabled: { type: "local", src: "/icon/webmcp.svg" },
  eslint: { type: "si", slug: "eslint", hex: "4B32C3" },
  prettier: { type: "si", slug: "prettier", hex: "F7B93E" },
  axios: { type: "si", slug: "axios", hex: "5A29E4" },
  ws: { type: "si", slug: "nodedotjs", hex: "5FA04E" },
  "vanilla-vite": { type: "si", slug: "vite", hex: "646CFF" },
  firebase: { type: "si", slug: "firebase", hex: "DD2C00" },
  "graphql-codegen": { type: "si", slug: "graphql", hex: "E10098" },
  "openapi-typescript": { type: "si", slug: "openapiinitiative", hex: "6BA539" },
  "apollo-client": { type: "si", slug: "apollographql", hex: "311C87" },
  ga4: { type: "si", slug: "googleanalytics", hex: "E37400" },
  "vercel-analytics": { type: "si", slug: "vercel", hex: "000000" },
  paypal: { type: "si", slug: "paypal", hex: "003087" },
  xendit: { type: "local", src: "https://github.com/xendit.png" },
  medusa: { type: "si", slug: "medusa", hex: "000000" },
  electron: { type: "si", slug: "electron", hex: "47848F" },
  capacitor: { type: "si", slug: "capacitor", hex: "119EFF" },
  "styled-components": { type: "si", slug: "styledcomponents", hex: "DB7093" },
  passport: { type: "si", slug: "passport", hex: "34E27A" },
  mocha: { type: "si", slug: "mocha", hex: "8D6748" },
  contentful: { type: "si", slug: "contentful", hex: "2478CC" },
  nango: { type: "local", src: "/icon/nango.svg", needsInvert: "dark" },
  // ─── Ecosystems ────────────────────────────────────────────────────────────
  typescript: { type: "si", slug: "typescript", hex: "3178C6" },
  "react-native": { type: "si", slug: "react", hex: "61DAFB", fixedColor: true },
  rust: { type: "si", slug: "rust", hex: "000000", needsInvert: "dark" },
  python: { type: "si", slug: "python", hex: "3776AB" },
  go: { type: "si", slug: "go", hex: "00ADD8" },
  java: { type: "local", src: "/icon/java.svg" },
  crystal: { type: "si", slug: "crystal", hex: "000000" },
  kemal: { type: "si", slug: "crystal", hex: "000000" },
  lucky: { type: "si", slug: "crystal", hex: "000000" },
  athena: { type: "si", slug: "crystal", hex: "000000" },
  marten: { type: "si", slug: "crystal", hex: "000000" },
  ruby: { type: "si", slug: "ruby", hex: "CC342D" },
  sinatra: { type: "si", slug: "ruby", hex: "CC342D" },
  rails: { type: "si", slug: "rubyonrails", hex: "D30001" },
  roda: { type: "si", slug: "ruby", hex: "CC342D" },
  grape: { type: "si", slug: "ruby", hex: "CC342D" },
  "active-record": { type: "si", slug: "rubyonrails", hex: "D30001" },
  sequel: { type: "si", slug: "sqlite", hex: "003B57" },
  rom: { type: "si", slug: "ruby", hex: "CC342D" },
  omniauth: { type: "si", slug: "openid", hex: "F78C40" },
  rodauth: { type: "si", slug: "ruby", hex: "CC342D" },
  minitest: { type: "si", slug: "ruby", hex: "CC342D" },
  rspec: { type: "si", slug: "ruby", hex: "CC342D" },
  "test-unit": { type: "si", slug: "ruby", hex: "CC342D" },
  "dry-validation": { type: "si", slug: "ruby", hex: "CC342D" },
  "active-model": { type: "si", slug: "rubyonrails", hex: "D30001" },
  "json-schemer": { type: "si", slug: "json", hex: "000000" },
  memcached: { type: "si", slug: "ruby", hex: "CC342D" },
  memory: { type: "si", slug: "rubyonrails", hex: "D30001" },
  sidekiq: { type: "si", slug: "ruby", hex: "CC342D" },
  resque: { type: "si", slug: "redis", hex: "DC382D" },
  "solid-queue": { type: "si", slug: "rubyonrails", hex: "D30001" },
  mail: { type: "si", slug: "ruby", hex: "CC342D" },
  "action-mailer": { type: "si", slug: "rubyonrails", hex: "D30001" },
  logger: { type: "si", slug: "ruby", hex: "CC342D" },
  "semantic-logger": { type: "si", slug: "ruby", hex: "CC342D" },
  ougai: { type: "si", slug: "ruby", hex: "CC342D" },
  lograge: { type: "si", slug: "rubyonrails", hex: "D30001" },
  faraday: { type: "si", slug: "ruby", hex: "CC342D" },
  httparty: { type: "si", slug: "ruby", hex: "CC342D" },
  httpx: { type: "si", slug: "ruby", hex: "CC342D" },
  php: { type: "si", slug: "php", hex: "777BB4" },
  slim: { type: "si", slug: "php", hex: "777BB4" },
  laravel: { type: "si", slug: "laravel", hex: "FF2D20" },
  symfony: { type: "si", slug: "symfony", hex: "000000", needsInvert: "dark" },
  doctrine: { type: "si", slug: "doctrine", hex: "FC6A31" },
  elixir: { type: "si", slug: "elixir", hex: "4B275F" },
  dotnet: { type: "si", slug: "dotnet", hex: "512BD4" },
  "aspnet-minimal": { type: "si", slug: "dotnet", hex: "512BD4" },
  "aspnet-mvc": { type: "si", slug: "dotnet", hex: "512BD4" },
  "aspnet-blazor": { type: "si", slug: "blazor", hex: "512BD4" },
  "ef-core": { type: "si", slug: "dotnet", hex: "512BD4" },
  "aspnet-identity": { type: "si", slug: "dotnet", hex: "512BD4" },
  "auth0-aspnet": { type: "si", slug: "auth0", hex: "EB5424" },
  "minimal-api": { type: "si", slug: "openapiinitiative", hex: "6BA539" },
  "graphql-hotchocolate": { type: "si", slug: "graphql", hex: "E10098" },
  "grpc-dotnet": { type: "local", src: "/icon/grpc.svg" },
  "testcontainers-dotnet": {
    type: "local",
    src: "https://raw.githubusercontent.com/testcontainers/testcontainers-dotnet/main/docs/logo.svg",
  },
  "hosted-services": { type: "si", slug: "dotnet", hex: "512BD4" },
  signalr: { type: "si", slug: "dotnet", hex: "512BD4" },
  "opentelemetry-dotnet": { type: "si", slug: "opentelemetry", hex: "000000" },
  "health-checks": { type: "si", slug: "dotnet", hex: "512BD4" },
  "memory-cache": { type: "si", slug: "dotnet", hex: "512BD4" },
  azure: { type: "local", src: "https://azure.microsoft.com/favicon.ico" },
  aws: { type: "local", src: "https://aws.amazon.com/favicon.ico" },
  phoenix: { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  "phoenix-live-view": { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  "ecto-sql": { type: "si", slug: "postgresql", hex: "4169E1" },
  ecto: { type: "si", slug: "elixir", hex: "4B275F" },
  "phx-gen-auth": { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  ueberauth: { type: "si", slug: "openid", hex: "000000" },
  guardian: { type: "si", slug: "jsonwebtokens", hex: "000000" },
  absinthe: { type: "si", slug: "graphql", hex: "E10098" },
  channels: { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  presence: { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  pubsub: { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  "live-view-streams": { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  oban: { type: "si", slug: "postgresql", hex: "4169E1" },
  quantum: { type: "si", slug: "elixir", hex: "4B275F" },
  exq: { type: "si", slug: "elixir", hex: "4B275F" },
  "ecto-changesets": { type: "si", slug: "elixir", hex: "4B275F" },
  "nimble-options": { type: "si", slug: "elixir", hex: "4B275F" },
  peri: { type: "si", slug: "elixir", hex: "4B275F" },
  tarams: { type: "si", slug: "elixir", hex: "4B275F" },
  req: { type: "si", slug: "elixir", hex: "4B275F" },
  finch: { type: "si", slug: "elixir", hex: "4B275F" },
  jason: { type: "si", slug: "elixir", hex: "4B275F" },
  "elixir-json": { type: "si", slug: "elixir", hex: "4B275F" },
  jiffy: { type: "si", slug: "erlang", hex: "A90533" },
  swoosh: { type: "si", slug: "elixir", hex: "4B275F" },
  cachex: { type: "si", slug: "elixir", hex: "4B275F" },
  nebulex: { type: "si", slug: "elixir", hex: "4B275F" },
  telemetry: { type: "si", slug: "elixir", hex: "4B275F" },
  prom_ex: { type: "si", slug: "prometheus", hex: "E6522C" },
  ex_unit: { type: "si", slug: "elixir", hex: "4B275F" },
  mox: { type: "si", slug: "elixir", hex: "4B275F" },
  bypass: { type: "si", slug: "elixir", hex: "4B275F" },
  wallaby: { type: "si", slug: "elixir", hex: "4B275F" },
  credo: { type: "si", slug: "elixir", hex: "4B275F" },
  dialyxir: { type: "si", slug: "elixir", hex: "4B275F" },
  sobelow: { type: "si", slug: "elixir", hex: "4B275F" },
  myxql: { type: "si", slug: "mysql", hex: "4479A1" },
  ecto_sqlite3: { type: "si", slug: "sqlite", hex: "003B57" },
  pow: { type: "si", slug: "elixir", hex: "4B275F" },
  open_api_spex: { type: "si", slug: "openapiinitiative", hex: "6BA539" },
  ex_aws: { type: "local", src: "https://aws.amazon.com/favicon.ico" },
  floki: { type: "si", slug: "elixir", hex: "4B275F" },
  rustler: { type: "si", slug: "rust", hex: "000000" },
  tesla: { type: "si", slug: "elixir", hex: "4B275F" },
  bamboo: { type: "si", slug: "elixir", hex: "4B275F" },
  redix: { type: "si", slug: "redis", hex: "FF4438" },
  stream_data: { type: "si", slug: "elixir", hex: "4B275F" },
  ex_machina: { type: "si", slug: "elixir", hex: "4B275F" },
  excoveralls: { type: "si", slug: "coveralls", hex: "3F5767" },
  mix_audit: { type: "si", slug: "elixir", hex: "4B275F" },
  gettext: { type: "si", slug: "elixir", hex: "4B275F" },
  linguist: { type: "si", slug: "elixir", hex: "4B275F" },
  "ex-cldr-messages": { type: "si", slug: "elixir", hex: "4B275F" },
  bandit: { type: "si", slug: "elixir", hex: "4B275F" },
  cowboy: { type: "si", slug: "erlang", hex: "A90533" },
  ash: { type: "si", slug: "elixir", hex: "4B275F" },
  ex_doc: { type: "si", slug: "elixir", hex: "4B275F" },
  libcluster: { type: "si", slug: "elixir", hex: "4B275F" },
  "dns-cluster": { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  "distributed-erlang": { type: "si", slug: "erlang", hex: "A90533" },
  "logger-json": { type: "si", slug: "json", hex: "000000" },
  "logger-file-backend": { type: "si", slug: "elixir", hex: "4B275F" },
  logster: { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  dotenvy: { type: "si", slug: "dotenv", hex: "ECD53F" },
  skogsra: { type: "si", slug: "elixir", hex: "4B275F" },
  confex: { type: "si", slug: "elixir", hex: "4B275F" },
  amqp: { type: "si", slug: "rabbitmq", hex: "FF6600" },
  gnat: { type: "si", slug: "natsdotio", hex: "27AAE1" },
  brod: { type: "si", slug: "apachekafka", hex: "231F20" },
  eex: { type: "si", slug: "elixir", hex: "4B275F" },
  "solid-liquid": { type: "si", slug: "elixir", hex: "4B275F" },
  bbmustache: { type: "si", slug: "erlang", hex: "A90533" },
  "option-parser": { type: "si", slug: "elixir", hex: "4B275F" },
  optimus: { type: "si", slug: "elixir", hex: "4B275F" },
  owl: { type: "si", slug: "elixir", hex: "4B275F" },
  "mix-release": { type: "si", slug: "elixir", hex: "4B275F" },
  gigalixir: { type: "si", slug: "elixir", hex: "4B275F" },

  // ─── API ───────────────────────────────────────────────────────────────────
  trpc: { type: "si", slug: "trpc", hex: "398CCB" },
  orpc: { type: "local", src: "/icon/orpc.svg" },
  "graphql-yoga": { type: "si", slug: "graphql", hex: "E10098" },
  "apollo-server": { type: "si", slug: "apollographql", hex: "311C87" },
  openapi: { type: "si", slug: "openapiinitiative", hex: "6BA539" },

  // ─── Web Frontend ──────────────────────────────────────────────────────────
  "tanstack-router": { type: "local", src: "/icon/tanstack.png" },
  "tanstack-start": { type: "local", src: "/icon/tanstack.png" },
  "tanstack-query": { type: "local", src: "/icon/tanstack.png" },
  swr: { type: "si", slug: "vercel", hex: "000000" },
  "react-router": { type: "local", src: "/icon/react-router.svg" },
  next: { type: "si", slug: "nextdotjs", hex: "000000" },
  // Vinext has no mark of its own; it is a Cloudflare project and uses their logo.
  vinext: { type: "si", slug: "cloudflare", hex: "F38020" },
  nuxt: { type: "local", src: "/icon/nuxt-js.svg" },
  svelte: { type: "si", slug: "svelte", hex: "FF3E00" },
  solid: { type: "local", src: "/icon/solid.svg" },
  "solid-start": { type: "local", src: "/icon/solid.svg" },
  "tanstack-start-solid": { type: "local", src: "/icon/tanstack.png" },
  astro: { type: "local", src: "/icon/astro.svg" },
  qwik: { type: "si", slug: "qwik", hex: "AC7EF4" },
  angular: { type: "si", slug: "angular", hex: "DD0031" },
  redwood: { type: "si", slug: "redwoodjs", hex: "BF4722" },
  fresh: { type: "si", slug: "deno", hex: "000000" },

  // ─── Native Frontend (Expo) ────────────────────────────────────────────────
  "native-bare": { type: "si", slug: "expo", hex: "000020" },
  "native-uniwind": { type: "si", slug: "expo", hex: "000020" },
  "expo-router": { type: "si", slug: "expo", hex: "000020" },
  "expo-notifications": { type: "si", slug: "expo", hex: "000020" },
  "react-navigation": { type: "si", slug: "react", hex: "61DAFB" },
  "react-vite": { type: "si", slug: "react", hex: "61DAFB" },
  uniwind: { type: "si", slug: "tailwindcss", hex: "06B6D4" },
  "self-vinext": { type: "si", slug: "nextdotjs", hex: "000000" },
  "self-svelte": { type: "si", slug: "svelte", hex: "FF3E00" },
  "go-better-auth": { type: "si", slug: "go", hex: "00ADD8" },
  "native-unistyles": { type: "si", slug: "expo", hex: "000020" },

  // ─── Astro Integration ─────────────────────────────────────────────────────
  react: { type: "si", slug: "react", hex: "61DAFB" },
  vue: { type: "si", slug: "vuedotjs", hex: "4FC08D" },
  // svelte, solid already covered above

  // ─── Runtime ───────────────────────────────────────────────────────────────
  // The full-colour logo: the cream Simple Icons mark had to be turned black on light themes.
  bun: { type: "local", src: "/icon/bun.svg" },
  node: { type: "si", slug: "nodedotjs", hex: "5FA04E" },
  workers: { type: "si", slug: "cloudflareworkers", hex: "F38020" },

  // ─── Backend ───────────────────────────────────────────────────────────────
  hono: { type: "local", src: "/icon/hono.svg" },
  elysia: { type: "local", src: "/icon/elysia.svg", needsInvert: "dark" },
  express: { type: "si", slug: "express", hex: "000000" },
  fastify: { type: "si", slug: "fastify", hex: "000000" },
  nestjs: { type: "si", slug: "nestjs", hex: "E0234E" },
  encore: { type: "local", src: "https://encore.dev/assets/branding/logo/logo.svg" },
  adonisjs: { type: "si", slug: "adonisjs", hex: "5A45FF" },
  nitro: { type: "local", src: "/icon/nitro.svg" },
  fets: { type: "local", src: "/icon/fets.svg" },
  convex: { type: "local", src: "/icon/convex.svg" },
  "self-next": { type: "si", slug: "nextdotjs", hex: "000000" },
  "self-tanstack-start": { type: "local", src: "/icon/tanstack.png" },
  "self-astro": { type: "local", src: "/icon/astro.svg" },
  "self-nuxt": { type: "local", src: "/icon/nuxt-js.svg" },
  "self-solid-start": { type: "local", src: "/icon/solid.svg" },
  "self-tanstack-start-solid": { type: "local", src: "/icon/tanstack.png" },

  // ─── Database ──────────────────────────────────────────────────────────────
  sqlite: { type: "si", slug: "sqlite", hex: "003B57" },
  postgres: { type: "si", slug: "postgresql", hex: "4169E1" },
  mysql: { type: "si", slug: "mysql", hex: "4479A1" },
  mongodb: { type: "si", slug: "mongodb", hex: "47A248" },
  edgedb: { type: "local", src: "/icon/edgedb.svg" },
  redis: { type: "si", slug: "redis", hex: "DC382D" },

  // ─── ORM ───────────────────────────────────────────────────────────────────
  drizzle: { type: "si", slug: "drizzle", hex: "C5F74F" },
  prisma: { type: "si", slug: "prisma", hex: "2D3748" },
  mongoose: { type: "si", slug: "mongoose", hex: "880000" },
  typeorm: { type: "si", slug: "typeorm", hex: "E83524" },
  kysely: { type: "local", src: "https://kysely.dev/img/logo.svg" },
  mikroorm: {
    type: "local",
    src: "https://raw.githubusercontent.com/mikro-orm/mikro-orm/master/docs/static/img/logo.svg",
  },
  sequelize: { type: "si", slug: "sequelize", hex: "52B0E7" },

  // ─── DB Setup ──────────────────────────────────────────────────────────────
  turso: { type: "si", slug: "turso", hex: "4FF8D2" },
  d1: { type: "si", slug: "cloudflareworkers", hex: "F38020" },
  neon: { type: "local", src: "/icon/neon.svg" },
  "prisma-postgres": { type: "si", slug: "prisma", hex: "2D3748" },
  "mongodb-atlas": { type: "si", slug: "mongodb", hex: "47A248" },
  supabase: { type: "si", slug: "supabase", hex: "3FCF8E" },
  planetscale: { type: "si", slug: "planetscale", hex: "000000" },
  upstash: { type: "si", slug: "upstash", hex: "00E9A3" },
  docker: { type: "si", slug: "docker", hex: "2496ED" },
  "docker-compose": { type: "si", slug: "docker", hex: "2496ED" },
  kong: { type: "si", slug: "kong", hex: "003459" },
  devcontainer: { type: "si", slug: "docker", hex: "2496ED" },
  "github-actions": { type: "si", slug: "githubactions", hex: "2088FF" },
  nx: { type: "si", slug: "nx", hex: "143055", needsInvert: "dark" },

  // ─── Deploy ────────────────────────────────────────────────────────────────
  cloudflare: { type: "si", slug: "cloudflareworkers", hex: "F38020" },
  fly: { type: "si", slug: "flydotio", hex: "8B5CF6" },
  railway: { type: "si", slug: "railway", hex: "0B0D0E" },
  render: { type: "si", slug: "render", hex: "46E3B7" },
  netlify: { type: "si", slug: "netlify", hex: "00C7B7" },
  sst: { type: "local", src: "/icon/sst.svg" },
  vercel: { type: "si", slug: "vercel", hex: "000000" },

  // ─── Auth ──────────────────────────────────────────────────────────────────
  "better-auth": { type: "local", src: "/icon/better-auth.svg" },
  "better-auth-organizations": { type: "local", src: "/icon/better-auth.svg" },
  clerk: { type: "si", slug: "clerk", hex: "6C47FF" },
  nextauth: { type: "local", src: "/icon/nextauth.png" },
  "stack-auth": { type: "local", src: "/icon/stack-auth.svg" },
  "supabase-auth": { type: "si", slug: "supabase", hex: "3FCF8E" },
  auth0: { type: "si", slug: "auth0", hex: "EB5424" },
  workos: {
    type: "local",
    src: "https://cdn.prod.website-files.com/621f54116cab10f6e9215d8b/621f549024eb2947f6f2f7f7_Favicon%20256x256.png",
  },
  kinde: { type: "local", src: "/icon/kinde.svg" },

  // ─── Rate Limiting ────────────────────────────────────────────────────────
  arcjet: { type: "local", src: "https://arcjet.com/favicon.png" },
  "upstash-ratelimit": { type: "si", slug: "upstash", hex: "00E9A3" },

  // ─── Payments ──────────────────────────────────────────────────────────────
  polar: { type: "local", src: "/icon/polar.svg" },
  stripe: { type: "si", slug: "stripe", hex: "635BFF" },
  "lemon-squeezy": { type: "si", slug: "lemonsqueezy", hex: "FFC233" },
  paddle: { type: "si", slug: "paddle", hex: "3D3D3D" },
  dodo: { type: "local", src: "/icon/dodo.svg" },
  creem: { type: "local", src: "/icon/creem.svg" },
  autumn: { type: "local", src: "/icon/autumn.svg" },
  commet: { type: "local", src: "/icon/commet.svg" },

  // ─── Email ─────────────────────────────────────────────────────────────────
  resend: { type: "si", slug: "resend", hex: "000000" },
  "react-email": { type: "si", slug: "react", hex: "61DAFB" },
  nodemailer: { type: "si", slug: "nodedotjs", hex: "5FA04E" },
  postmark: { type: "local", src: "https://postmarkapp.com/images/logo-stamp-simple.svg" },
  sendgrid: { type: "local", src: "/icon/sendgrid.svg" },
  "aws-ses": { type: "local", src: "/icon/aws-ses.svg" },
  mailgun: { type: "si", slug: "mailgun", hex: "F06B66" },
  plunk: { type: "local", src: "/icon/plunk.svg" },

  // ─── File Upload ───────────────────────────────────────────────────────────
  uploadthing: { type: "local", src: "https://uploadthing.com/favicon.ico" },
  filepond: { type: "local", src: "/icon/filepond.svg" },
  uppy: { type: "local", src: "/icon/uppy.svg" },

  // ─── Observability ─────────────────────────────────────────────────────────
  sentry: { type: "si", slug: "sentry", hex: "362D59" },
  grafana: { type: "si", slug: "grafana", hex: "F46800" },
  opentelemetry: { type: "si", slug: "opentelemetry", hex: "000000" },
  signoz: {
    type: "local",
    src: "https://raw.githubusercontent.com/SigNoz/signoz/main/frontend/public/favicon.ico",
  },
  datadog: { type: "si", slug: "datadog", hex: "632CA6" },
  axiom: { type: "local", src: "https://axiom.co/favicon.ico" },
  betterstack: { type: "si", slug: "betterstack", hex: "111827" },

  // ─── Feature Flags ─────────────────────────────────────────────────────────
  posthog: { type: "si", slug: "posthog", hex: "F54E00" },

  // ─── State Management ──────────────────────────────────────────────────────
  "redux-toolkit": { type: "si", slug: "redux", hex: "764ABC" },
  mobx: { type: "si", slug: "mobx", hex: "FF9955" },
  xstate: { type: "si", slug: "xstate", hex: "2C3E50" },

  // ─── Forms ─────────────────────────────────────────────────────────────────
  "react-hook-form": { type: "si", slug: "reacthookform", hex: "EC5990" },
  "tanstack-form": { type: "local", src: "/icon/tanstack.png" },

  // ─── Validation ────────────────────────────────────────────────────────────
  zod: { type: "si", slug: "zod", hex: "3E67B1" },

  // ─── CSS ───────────────────────────────────────────────────────────────────
  tailwind: { type: "si", slug: "tailwindcss", hex: "06B6D4" },
  scss: { type: "si", slug: "sass", hex: "CC6699" },
  less: { type: "si", slug: "less", hex: "1D365D" },
  "postcss-only": { type: "si", slug: "postcss", hex: "DD3A0A" },

  // ─── UI Library ────────────────────────────────────────────────────────────
  "shadcn-ui": { type: "si", slug: "shadcnui", hex: "000000" },
  "shadcn-svelte": { type: "si", slug: "shadcnui", hex: "000000" },
  daisyui: { type: "si", slug: "daisyui", hex: "1AD1A5" },
  "radix-ui": { type: "si", slug: "radixui", hex: "161618" },
  "headless-ui": { type: "si", slug: "headlessui", hex: "66E3FF" },
  "chakra-ui": { type: "si", slug: "chakraui", hex: "319795" },
  nextui: { type: "local", src: "/icon/nextui.svg", needsInvert: "dark" }, // stroke="currentColor"
  mantine: { type: "si", slug: "mantine", hex: "339AF0" },
  mui: { type: "si", slug: "mui", hex: "007FFF" },
  antd: { type: "si", slug: "antdesign", hex: "0170FE" },
  "base-ui": { type: "local", src: "/icon/base-ui.svg", needsInvert: "dark" },
  evlog: { type: "si", slug: "typescript", hex: "3178C6" },

  // ─── shadcn Base Libraries ───────────────────────────────────────────────────
  radix: { type: "si", slug: "radixui", hex: "161618" },
  base: { type: "local", src: "/icon/base-ui.svg", needsInvert: "dark" },

  // ─── shadcn Icon Libraries ─────────────────────────────────────────────────
  lucide: { type: "si", slug: "lucide", hex: "F56565" },
  tabler: { type: "local", src: "/icon/tabler.svg", needsInvert: "dark" },
  hugeicons: { type: "local", src: "/icon/hugeicons.svg" },
  phosphor: { type: "si", slug: "phosphoricons", hex: "C4F042" },
  remixicon: { type: "si", slug: "remix", hex: "000000" },
  "react-icons": { type: "si", slug: "react", hex: "61DAFB" },

  // ─── shadcn Fonts ──────────────────────────────────────────────────────────
  geist: { type: "si", slug: "vercel", hex: "000000" },
  "jetbrains-mono": { type: "si", slug: "jetbrains", hex: "000000" },
  "geist-mono": { type: "si", slug: "vercel", hex: "000000" },

  // ─── Package Manager ───────────────────────────────────────────────────────
  npm: { type: "si", slug: "npm", hex: "CB3837" },
  pnpm: { type: "si", slug: "pnpm", hex: "F69220" },
  yarn: { type: "si", slug: "yarn", hex: "2C8EBF" },
  // bun handled above

  // ─── Code Quality ──────────────────────────────────────────────────────────
  biome: { type: "si", slug: "biome", hex: "60A5FA" },
  knip: { type: "local", src: "https://knip.dev/favicon.svg" },
  gitleaks: { type: "local", src: "https://github.com/gitleaks.png" },
  oxlint: { type: "si", slug: "oxc", hex: "FF915C" },
  "shadcn-lint": { type: "si", slug: "shadcnui", hex: "000000" },
  ultracite: { type: "local", src: "/icon/ultracite.svg", needsInvert: "dark" }, // currentColor

  // ─── Documentation ─────────────────────────────────────────────────────────
  starlight: { type: "local", src: "/icon/starlight.svg" },
  fumadocs: { type: "local", src: "/icon/fumadocs.svg" },

  // ─── App Platforms ─────────────────────────────────────────────────────────
  turborepo: { type: "si", slug: "turborepo", hex: "EF4444" },
  "vite-plus": {
    type: "local",
    src: "https://raw.githubusercontent.com/voidzero-dev/vite-plus/main/docs/public/favicon.svg",
  },
  tauri: { type: "si", slug: "tauri", hex: "FFC131" },
  storybook: { type: "si", slug: "storybook", hex: "FF4785" },
  pwa: { type: "si", slug: "pwa", hex: "5A0FC8" },

  // ─── Git ───────────────────────────────────────────────────────────────────
  true: { type: "si", slug: "git", hex: "F05032" }, // git category id="true"

  // ─── AI ────────────────────────────────────────────────────────────────────
  "vercel-ai": { type: "si", slug: "vercel", hex: "000000" },
  mastra: { type: "local", src: "/icon/mastra.svg", needsInvert: "dark" }, // currentColor
  voltagent: { type: "local", src: "/icon/voltagent.svg", needsInvert: "dark" }, // currentColor
  langgraph: { type: "local", src: "/icon/langgraph.svg", needsInvert: "dark" }, // currentColor
  "openai-agents": { type: "local", src: "/icon/openai.svg", needsInvert: "dark" }, // black icon
  "google-adk": { type: "si", slug: "google", hex: "4285F4" },
  modelfusion: { type: "si", slug: "vercel", hex: "000000" },
  langchain: { type: "si", slug: "langchain", hex: "1C3C3C" },
  "ai-cli": { type: "si", slug: "vercel", hex: "000000" },

  // ─── Realtime ──────────────────────────────────────────────────────────────
  "socket-io": { type: "si", slug: "socketdotio", hex: "010101" },
  partykit: { type: "si", slug: "cloudflare", hex: "F38020" },
  ably: { type: "local", src: "/icon/ably.svg" },
  pusher: { type: "si", slug: "pusher", hex: "300D4F" },
  liveblocks: { type: "local", src: "/icon/liveblocks.svg", needsInvert: "dark" }, // currentColor

  // ─── Job Queue ─────────────────────────────────────────────────────────────
  bullmq: { type: "si", slug: "redis", hex: "DC382D" },
  "trigger-dev": { type: "local", src: "/icon/trigger-dev.svg" },
  inngest: { type: "local", src: "/icon/inngest.svg" },
  temporal: { type: "local", src: "/icon/temporal.svg" },
  "pg-boss": { type: "si", slug: "postgresql", hex: "4169E1" },
  "upstash-qstash": { type: "si", slug: "upstash", hex: "00E9A3" },
  hatchet: { type: "local", src: "/icon/hatchet.svg" },

  // ─── Effect ────────────────────────────────────────────────────────────────
  effect: { type: "local", src: "/icon/effect.svg", needsInvert: "dark" }, // currentColor
  "effect-full": { type: "local", src: "/icon/effect.svg", needsInvert: "dark" },

  // ─── Caching ───────────────────────────────────────────────────────────────
  "upstash-redis": { type: "si", slug: "upstash", hex: "00E9A3" },

  // ─── i18n ─────────────────────────────────────────────────────────────────
  paraglide: {
    type: "local",
    src: "https://raw.githubusercontent.com/opral/paraglide-js/refs/heads/main/assets/paraglideNoBg.png",
  },
  i18next: { type: "si", slug: "i18next", hex: "26A69A" },
  "next-intl": { type: "local", src: "/icon/next-intl.svg" },

  // ─── Search ────────────────────────────────────────────────────────────────
  meilisearch: { type: "si", slug: "meilisearch", hex: "FF5CAA" },
  bleve: { type: "local", src: "/icon/bleve.svg" },
  typesense: { type: "local", src: "/icon/typesense.png" },
  elasticsearch: { type: "si", slug: "elasticsearch", hex: "005571" },
  opensearch: { type: "si", slug: "opensearch", hex: "005EB8" },
  algolia: { type: "si", slug: "algolia", hex: "003DFF" },

  // ─── Vector DB ───────────────────────────────────────────────────────────────
  pgvector: { type: "si", slug: "postgresql", hex: "4169E1" },
  qdrant: { type: "si", slug: "qdrant", hex: "DC244C" },
  chroma: { type: "local", src: "/icon/chroma.svg" },
  pinecone: { type: "local", src: "/icon/pinecone.svg" },
  weaviate: { type: "local", src: "/icon/weaviate.png" },
  "upstash-vector": { type: "si", slug: "upstash", hex: "00E9A3" },
  turbopuffer: { type: "local", src: "/icon/turbopuffer.png" },
  lancedb: { type: "local", src: "/icon/lancedb.png" },

  // ─── File Storage ──────────────────────────────────────────────────────────
  s3: { type: "local", src: "/icon/aws-s3.svg" },
  r2: { type: "si", slug: "cloudflare", hex: "F38020" },
  cloudinary: { type: "si", slug: "cloudinary", hex: "3448C5" },
  "supabase-storage": { type: "si", slug: "supabase", hex: "3FCF8E" },
  intlayer: { type: "local", src: "/icon/intlayer.svg" },

  // ─── Animation ─────────────────────────────────────────────────────────────
  "framer-motion": { type: "si", slug: "framer", hex: "0055FF" },
  gsap: { type: "si", slug: "greensock", hex: "88CE02" },
  "auto-animate": { type: "local", src: "/icon/auto-animate.svg" },
  lottie: { type: "si", slug: "airbnb", hex: "FF5A5F" },

  // ─── Testing ───────────────────────────────────────────────────────────────
  vitest: { type: "si", slug: "vitest", hex: "6E9F18" },
  "vitest-playwright": { type: "si", slug: "vitest", hex: "6E9F18" },
  jest: { type: "si", slug: "jest", hex: "C21325" },
  playwright: { type: "local", src: "/icon/playwright.svg" },
  cypress: { type: "si", slug: "cypress", hex: "69D3A7" },

  // ─── CMS ───────────────────────────────────────────────────────────────────
  payload: { type: "local", src: "/icon/payload.svg", needsInvert: "dark" }, // currentColor
  sanity: { type: "si", slug: "sanity", hex: "F03E2F" },
  strapi: { type: "si", slug: "strapi", hex: "4945FF" },
  tinacms: { type: "local", src: "/icon/tinacms.svg" },
  directus: { type: "si", slug: "directus", hex: "263238" },
  keystatic: { type: "local", src: "/icon/keystatic.svg" },

  // ─── Rust ──────────────────────────────────────────────────────────────────
  axum: { type: "local", src: "/icon/axum.svg" },
  poem: { type: "local", src: "/icon/poem.svg" },
  loco: { type: "local", src: "/icon/loco.svg" },
  "actix-web": { type: "local", src: "/icon/actix.svg" },
  leptos: { type: "local", src: "/icon/leptos.svg" },
  dioxus: { type: "local", src: "/icon/dioxus.svg" },
  yew: { type: "si", slug: "rust", hex: "000000" },
  warp: { type: "si", slug: "rust", hex: "000000" },
  salvo: { type: "si", slug: "rust", hex: "000000" },
  "sea-orm": { type: "local", src: "/icon/seaorm.svg" },
  rusqlite: { type: "si", slug: "sqlite", hex: "003B57" },
  "tokio-postgres": { type: "si", slug: "postgresql", hex: "4169E1" },
  tonic: { type: "local", src: "/icon/tonic.svg" },
  jsonrpsee: { type: "si", slug: "rust", hex: "000000" },
  rand: { type: "si", slug: "rust", hex: "000000" },
  regex: { type: "si", slug: "rust", hex: "000000" },
  rayon: { type: "si", slug: "rust", hex: "000000" },
  itertools: { type: "si", slug: "rust", hex: "000000" },
  rstest: { type: "si", slug: "rust", hex: "000000" },
  "cargo-nextest": { type: "si", slug: "rust", hex: "000000" },
  "cargo-audit": { type: "si", slug: "rust", hex: "000000" },
  rdkafka: { type: "si", slug: "apachekafka", hex: "231F20" },
  "async-nats": { type: "si", slug: "natsdotio", hex: "27AAE1" },
  openidconnect: { type: "si", slug: "openid", hex: "F78C40" },
  "tower-sessions": { type: "si", slug: "rust", hex: "000000" },
  metrics: { type: "si", slug: "prometheus", hex: "E6522C" },
  minijinja: { type: "si", slug: "rust", hex: "000000" },

  // ─── Python ────────────────────────────────────────────────────────────────
  fastapi: { type: "si", slug: "fastapi", hex: "009688" },
  django: { type: "si", slug: "django", hex: "092E20" },
  flask: { type: "si", slug: "flask", hex: "000000" },
  litestar: { type: "local", src: "/icon/litestar.svg" },
  aiohttp: { type: "si", slug: "aiohttp", hex: "2C5BB4" },
  streamlit: { type: "si", slug: "streamlit", hex: "FF4B4B" },
  pymongo: { type: "si", slug: "mongodb", hex: "47A248" },
  pydantic: { type: "si", slug: "pydantic", hex: "E92063" },
  "openai-sdk": { type: "local", src: "/icon/openai.svg", needsInvert: "dark" },
  "anthropic-sdk": { type: "si", slug: "anthropic", hex: "191919" },
  haystack: { type: "si", slug: "python", hex: "3776AB" },
  pytorch: { type: "si", slug: "pytorch", hex: "EE4C2C" },
  transformers: { type: "si", slug: "huggingface", hex: "FFD21E", fixedColor: true },
  "scikit-learn": { type: "si", slug: "scikitlearn", hex: "F7931E" },
  tensorflow: { type: "si", slug: "tensorflow", hex: "FF6F00" },
  mcp: { type: "si", slug: "modelcontextprotocol", hex: "000000" },
  authlib: { type: "si", slug: "auth0", hex: "EB5424" },
  jwt: { type: "si", slug: "jsonwebtokens", hex: "000000" },
  pyjwt: { type: "si", slug: "jsonwebtokens", hex: "000000" },
  "django-rest-framework": { type: "si", slug: "django", hex: "092E20" },
  "django-ninja": { type: "si", slug: "django", hex: "092E20" },
  celery: { type: "si", slug: "celery", hex: "37814A" },
  rq: { type: "si", slug: "redis", hex: "DC382D" },
  dramatiq: { type: "si", slug: "python", hex: "3776AB" },
  huey: { type: "si", slug: "redis", hex: "DC382D" },
  strawberry: { type: "si", slug: "graphql", hex: "E10098" },
  ariadne: { type: "si", slug: "graphql", hex: "E10098" },
  ruff: { type: "si", slug: "ruff", hex: "D7FF64" },
  mypy: { type: "si", slug: "python", hex: "3776AB" },
  "pytest-cov": { type: "si", slug: "pytest", hex: "0A9EDC" },
  "prometheus-client": { type: "si", slug: "prometheus", hex: "E6522C" },
  loguru: { type: "si", slug: "python", hex: "3776AB" },
  structlog: { type: "si", slug: "python", hex: "3776AB" },
  boto3: { type: "local", src: "/icon/aws-s3.svg" },
  requests: { type: "local", src: "/icon/requests.svg", needsInvert: "dark" },
  numpy: { type: "si", slug: "numpy", hex: "013243" },
  pandas: { type: "si", slug: "pandas", hex: "150458" },
  scipy: { type: "si", slug: "scipy", hex: "8CAAE6" },
  pillow: { type: "local", src: "/icon/pillow.svg" },
  gunicorn: { type: "si", slug: "gunicorn", hex: "499848" },
  poetry: { type: "si", slug: "poetry", hex: "60A5FA" },
  "confluent-kafka": { type: "si", slug: "apachekafka", hex: "231F20" },

  // ─── Go ────────────────────────────────────────────────────────────────────
  gin: { type: "si", slug: "gin", hex: "00ADD8" },
  echo: { type: "si", slug: "go", hex: "00ADD8" },
  fiber: { type: "si", slug: "go", hex: "00ADD8" },
  chi: { type: "si", slug: "go", hex: "00ADD8" },
  stdlib: { type: "si", slug: "go", hex: "00ADD8" },
  "grpc-go": { type: "local", src: "/icon/grpc.svg" },
  grpc: { type: "local", src: "/icon/grpc.svg" },
  "urfave-cli": { type: "si", slug: "go", hex: "00ADD8" },
  logrus: { type: "si", slug: "go", hex: "00ADD8" },
  "go-zero": { type: "si", slug: "go", hex: "00ADD8" },
  kratos: { type: "si", slug: "go", hex: "00ADD8" },
  httprouter: { type: "si", slug: "go", hex: "00ADD8" },
  sqlx: { type: "si", slug: "go", hex: "00ADD8" },
  "grpc-gateway": { type: "local", src: "/icon/grpc.svg" },
  "connect-go": { type: "si", slug: "go", hex: "00ADD8" },
  "oapi-codegen": { type: "si", slug: "openapiinitiative", hex: "6BA539" },
  testcontainers: { type: "si", slug: "docker", hex: "2496ED" },
  "ginkgo-gomega": { type: "si", slug: "go", hex: "00ADD8" },
  mockery: { type: "si", slug: "go", hex: "00ADD8" },
  prometheus: { type: "si", slug: "prometheus", hex: "E6522C" },
  "kafka-go": { type: "si", slug: "apachekafka", hex: "231F20" },
  asynq: { type: "si", slug: "redis", hex: "DC382D" },
  river: { type: "si", slug: "postgresql", hex: "4169E1" },
  gocron: { type: "si", slug: "go", hex: "00ADD8" },
  validator: { type: "si", slug: "go", hex: "00ADD8" },
  "golangci-lint": { type: "si", slug: "go", hex: "00ADD8" },
  "golang-migrate": { type: "si", slug: "go", hex: "00ADD8" },
  goose: { type: "si", slug: "go", hex: "00ADD8" },
  atlas: { type: "si", slug: "go", hex: "00ADD8" },
  templ: { type: "si", slug: "go", hex: "00ADD8" },
  fx: { type: "si", slug: "uber", hex: "000000" },

  // ─── Java ──────────────────────────────────────────────────────────────────
  kotlin: { type: "si", slug: "kotlin", hex: "7F52FF" },
  "spring-boot": { type: "si", slug: "springboot", hex: "6DB33F" },
  quarkus: { type: "si", slug: "quarkus", hex: "4695EB" },
  micronaut: { type: "local", src: "/icon/micronaut.svg" },
  log4j2: { type: "local", src: "/icon/log4j2.svg" },
  maven: { type: "si", slug: "apachemaven", hex: "C71A36" },
  gradle: { type: "si", slug: "gradle", hex: "02303A" },
  "spring-data-jpa": { type: "si", slug: "hibernate", hex: "59666C" },
  "spring-security": { type: "local", src: "/icon/spring-security.svg" },
  "spring-actuator": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-validation": { type: "si", slug: "spring", hex: "6DB33F" },
  flyway: { type: "si", slug: "flyway", hex: "CC0200" },
  liquibase: { type: "si", slug: "liquibase", hex: "2962FF" },
  "springdoc-openapi": { type: "si", slug: "swagger", hex: "85EA2D" },
  lombok: { type: "local", src: "https://projectlombok.org/favicon.ico" },
  mapstruct: { type: "local", src: "https://mapstruct.org/images/mapstruct.png" },
  caffeine: {
    type: "local",
    src: "https://raw.githubusercontent.com/ben-manes/caffeine/master/wiki/logo.png",
  },
  resilience4j: { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-webflux": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-batch": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-kafka": { type: "si", slug: "apachekafka", hex: "231F20" },
  "spring-mail": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-devtools": { type: "si", slug: "springboot", hex: "6DB33F" },
  "micrometer-prometheus": { type: "si", slug: "prometheus", hex: "E6522C" },
  thymeleaf: { type: "si", slug: "thymeleaf", hex: "005F0F" },
  "spring-data-redis": { type: "si", slug: "redis", hex: "FF4438" },
  "spring-data-mongodb": { type: "si", slug: "mongodb", hex: "47A248" },
  "spring-data-elasticsearch": { type: "si", slug: "elasticsearch", hex: "005571" },
  "spring-data-neo4j": { type: "si", slug: "neo4j", hex: "4581C3" },
  "spring-data-cassandra": { type: "si", slug: "apachecassandra", hex: "1287B1" },
  "spring-data-couchbase": { type: "si", slug: "couchbase", hex: "EA2328" },
  "spring-data-jdbc": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-data-rest": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-quartz": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-pulsar": { type: "si", slug: "apachepulsar", hex: "188FFF" },
  "spring-integration": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-websocket": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-rsocket": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-hateoas": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-session-redis": { type: "si", slug: "redis", hex: "FF4438" },
  "spring-session-jdbc": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-ldap": { type: "si", slug: "spring", hex: "6DB33F" },
  "spring-oauth2-client": { type: "local", src: "/icon/spring-security.svg" },
  "spring-saml2": { type: "local", src: "/icon/spring-security.svg" },
  "spring-restclient": { type: "si", slug: "spring", hex: "6DB33F" },
  junit5: { type: "si", slug: "junit5", hex: "25A162" },
  assertj: { type: "local", src: "https://assertj.github.io/doc/images/favicon.png" },
  "rest-assured": { type: "local", src: "https://rest-assured.io/img/logo-transparent.png" },
  wiremock: { type: "local", src: "https://wiremock.org/images/favicon.svg" },
  awaitility: {
    type: "local",
    src: "https://raw.githubusercontent.com/awaitility/awaitility/master/resources/Awaitility_logo_red_small.png",
  },
  archunit: { type: "local", src: "https://www.archunit.org/assets/ArchUnit-Logo.png" },
  jqwik: { type: "local", src: "https://jqwik.net/assets/images/favicon.ico" },

  // Libraries that had no icon: Simple Icons where the project is listed, else its bundled
  // logo or its GitHub avatar.
  pino: { type: "si", slug: "pino", hex: "687634" },
  plausible: { type: "si", slug: "plausibleanalytics", hex: "5850EC" },
  umami: { type: "si", slug: "umami", hex: "000000" },
  nanostores: { type: "si", slug: "nanostores", hex: "000000" },
  formik: { type: "si", slug: "formik", hex: "2563EB" },
  lefthook: { type: "si", slug: "lefthook", hex: "FF1E1E" },
  wxt: { type: "si", slug: "wxt", hex: "67D55E" },
  plasmo: { type: "local", src: "/icon/plasmo.png" },
  opentui: { type: "si", slug: "opentui", hex: "000000" },
  "claude-md": { type: "si", slug: "claude", hex: "D97757" },
  cursorrules: { type: "si", slug: "cursor", hex: "000000" },
  rocket: { type: "si", slug: "rocket", hex: "D33847" },
  ratatui: { type: "si", slug: "ratatui", hex: "000000" },
  "tokio-util": { type: "si", slug: "tokio", hex: "000000" },
  "tokio-test": { type: "si", slug: "tokio", hex: "000000" },
  sqlalchemy: { type: "si", slug: "sqlalchemy", hex: "D71F00" },
  crewai: { type: "si", slug: "crewai", hex: "FF5A50" },
  slog: { type: "si", slug: "go", hex: "00ADD8" },
  rest: { type: "si", slug: "phoenixframework", hex: "FD4F00" },
  moq: { type: "si", slug: "moq", hex: "F4BE00" },
  "eslint-prettier": { type: "si", slug: "eslint", hex: "4B32C3" },
  jsonwebtoken: { type: "si", slug: "jsonwebtokens", hex: "000000" },
  "effect-schema": { type: "local", src: "/icon/effect.svg", needsInvert: "dark" },
  "tanstack-store": { type: "local", src: "/icon/tanstack.png" },
  "tanstack-table": { type: "local", src: "/icon/tanstack.png" },
  "tanstack-virtual": { type: "local", src: "/icon/tanstack.png" },
  "tanstack-db": { type: "local", src: "/icon/tanstack.png" },
  "tanstack-pacer": { type: "local", src: "/icon/tanstack.png" },
  zustand: { type: "local", src: "/icon/zustand.png" },
  valibot: { type: "local", src: "/icon/valibot.svg" },
  "ark-ui": { type: "local", src: "/icon/ark-ui.svg" },
  "park-ui": { type: "local", src: "/icon/park-ui.svg", needsInvert: "dark" },
  "react-spring": { type: "local", src: "/icon/react-spring.png" },
  "modular-forms": { type: "local", src: "/icon/modular-forms.png" },
  unistyles: { type: "local", src: "/icon/unistyles.png" },
  maestro: { type: "local", src: "/icon/maestro.svg", needsInvert: "dark" },
  arktype: { type: "local", src: "https://github.com/arktypeio.png?size=64" },
  bubbletea: { type: "local", src: "https://github.com/charmbracelet.png?size=64" },
  buf: { type: "local", src: "https://github.com/bufbuild.png?size=64" },
  casbin: { type: "local", src: "https://github.com/casbin.png?size=64" },
  clap: { type: "local", src: "https://github.com/clap-rs.png?size=64" },
  dapper: { type: "local", src: "https://github.com/DapperLib.png?size=64" },
  diesel: { type: "local", src: "https://github.com/diesel-rs.png?size=64" },
  "duende-identityserver": { type: "local", src: "https://github.com/DuendeSoftware.png?size=64" },
  ent: { type: "local", src: "https://github.com/ent.png?size=64" },
  "final-form": { type: "local", src: "https://github.com/final-form.png?size=64" },
  flagsmith: { type: "local", src: "https://github.com/Flagsmith.png?size=64" },
  "gluestack-ui": { type: "local", src: "https://github.com/gluestack.png?size=64" },
  gorm: { type: "local", src: "https://github.com/go-gorm.png?size=64" },
  growthbook: { type: "local", src: "https://github.com/growthbook.png?size=64" },
  hangfire: { type: "local", src: "https://github.com/HangfireIO.png?size=64" },
  launchdarkly: { type: "local", src: "https://github.com/launchdarkly.png?size=64" },
  "legend-state": { type: "local", src: "https://github.com/LegendApp.png?size=64" },
  linq2db: { type: "local", src: "https://github.com/linq2db.png?size=64" },
  llamaindex: { type: "local", src: "https://github.com/run-llama.png?size=64" },
  mockito: { type: "local", src: "https://github.com/mockito.png?size=64" },
  msw: { type: "local", src: "https://github.com/mswjs.png?size=64" },
  nlog: { type: "local", src: "https://github.com/NLog.png?size=64" },
  nunit: { type: "local", src: "https://github.com/nunit.png?size=64" },
  "quartz-net": { type: "local", src: "https://github.com/quartznet.png?size=64" },
  serde: { type: "local", src: "https://github.com/serde-rs.png?size=64" },
  serilog: { type: "local", src: "https://github.com/serilog.png?size=64" },
  sqlc: { type: "local", src: "https://github.com/sqlc-dev.png?size=64" },
  tamagui: { type: "local", src: "https://github.com/tamagui.png?size=64" },
  "tortoise-orm": { type: "local", src: "https://github.com/tortoise.png?size=64" },
  "ts-rest": { type: "local", src: "https://github.com/ts-rest.png?size=64" },
  unleash: { type: "local", src: "https://github.com/Unleash.png?size=64" },
  winston: { type: "local", src: "https://github.com/winstonjs.png?size=64" },
  xunit: { type: "local", src: "https://github.com/xunit.png?size=64" },
  yjs: { type: "local", src: "https://github.com/yjs.png?size=64" },
};
