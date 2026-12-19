window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "l28",
    "num": 28,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Hybrid Rendering és `routeRules` (ISR / SWR)",
      "en": "Hybrid Rendering & routeRules (ISR / SWR)",
      "zh": "混合渲染与 routeRules (ISR / SWR)"
    },
    "summary": {
      "hu": "Különböző cache- és renderelési stratégiák útvonalanként egyetlen alkalmazásban.",
      "en": "Mix prerendered marketing pages, SWR docs, and dynamic API routes in one app.",
      "zh": "在单个应用中混合预渲染落地页、SWR 文档与动态 API。"
    },
    "code": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: {\n    \"/\": { prerender: true },\n    \"/docs/**\": { swr: 3600 },\n    \"/api/agent/**\": { cors: true, headers: { \"cache-control\": \"no-store\" } }\n  }\n});",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "/",
            "v": "prerendered static HTML"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kezdőlap build időben elkészül és CDN-ről érkezik 10ms alatt.",
          "en": "Marketing routes prerender at build time for instant CDN delivery.",
          "zh": "首页在构建期预渲染，通过 CDN 毫秒级分发。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "/docs/**",
            "v": "SWR 3600s"
          },
          {
            "k": "/api/agent/**",
            "v": "no-store"
          }
        ],
        "out": [
          "Hybrid Nitro routeRules configured"
        ],
        "explain": {
          "hu": "Az ágens API sosem cache-elődik elavultan (`no-store`).",
          "en": "Agent endpoints explicitly opt out of stale caching (`no-store`).",
          "zh": "智能体接口显式禁用缓存（`no-store`），确保响应实时。"
        }
      }
    ],
    "agenticNote": {
      "hu": "A Nitro `routeRules` nulla infrastruktúra-kóddal fut Netlify-on, Cloudflare-en, Vercelen vagy Node-on.",
      "en": "Nitro `routeRules` translate automatically across Netlify, Cloudflare, Vercel, and Node.",
      "zh": "Nitro `routeRules` 可自动适配 Netlify、Cloudflare、Vercel 与 Node 部署。"
    },
    "quiz": {
      "q": {
        "hu": "Mit jelent a `swr: 3600` beállítás a Nuxt `routeRules`-ban?",
        "en": "What does `swr: 3600` mean in Nuxt `routeRules`?",
        "zh": "Nuxt `routeRules` 中的 `swr: 3600` 代表什么？"
      },
      "opts": [
        {
          "hu": "Stale-While-Revalidate: gyorsítótárból szolgál, és a háttérben frissít 3600 mp után",
          "en": "Stale-While-Revalidate: serves cached HTML and regenerates in the background",
          "zh": "后台重新验证：先返回缓存 HTML，超时后后台静默刷新"
        },
        {
          "hu": "3600 másodperces késleltetés",
          "en": "Adds a 3600s sleep",
          "zh": "延迟 3600 秒"
        },
        {
          "hu": "Letiltja a routert",
          "en": "Disables routing",
          "zh": "禁用路由"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ötvözi a statikus sebességet a friss tartalommal.",
        "en": "Combines static CDN speed with fresh dynamic updates.",
        "zh": "兼具静态 CDN 速度与动态内容的新鲜度。"
      }
    }
  },
  {
    "id": "l29",
    "num": 29,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Nitro Storage és Unstorage Cache",
      "en": "Nitro Storage & Unstorage Caching",
      "zh": "Nitro Storage 与 Unstorage 缓存"
    },
    "summary": {
      "hu": "Egységes kulcs-érték tárhely (memória, Redis, Cloudflare KV, fájlrendszer).",
      "en": "Read/write cached state via Nitro's universal `useStorage()` API.",
      "zh": "通过 Nitro 统一的 `useStorage()` API 读写跨平台键值存储。"
    },
    "code": "// server/api/cache-demo.get.ts\nexport default defineEventHandler(async () => {\n  const storage = useStorage(\"cache\");\n  const hit = await storage.getItem<string>(\"weather:latest\");\n  if (hit) return { source: \"cache\", data: hit };\n  await storage.setItem(\"weather:latest\", \"Park -2C\");\n  return { source: \"fresh\", data: \"Park -2C\" };\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "driver",
            "v": "unstorage/cache"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `useStorage()` lokálisan fájl/memória driverrel, élesben Redis/KV-val működik kódmódosítás nélkül.",
          "en": "`useStorage()` works locally in memory and in production on Redis/KV without code changes.",
          "zh": "`useStorage()` 本地使用内存/文件驱动，生产可无缝切换 Redis/KV。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "stored",
            "v": "\"weather:latest\""
          }
        ],
        "out": [
          "{\"source\":\"fresh\",\"data\":\"Park -2C\"}"
        ],
        "explain": {
          "hu": "Ideális LLM embedding cache-eléshez és rate-limit számlálókhoz.",
          "en": "Ideal for caching LLM embeddings and rate-limit counters.",
          "zh": "非常适合缓存 LLM 向量嵌入与限流计数器。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Embedding vektorok `useStorage('embeddings')` gyorsítótárazásával 90% API-költség spórolható meg.",
      "en": "Caching embeddings in `useStorage('embeddings')` cuts repeated API costs by up to 90%.",
      "zh": "将嵌入向量缓存至 `useStorage('embeddings')` 最高可节省 90% 重复 API 成本。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a Nitro `useStorage()` fő előnye?",
        "en": "What is the main advantage of Nitro's `useStorage()`?",
        "zh": "Nitro `useStorage()` 的主要优势是什么？"
      },
      "opts": [
        {
          "hu": "Driver-független kulcs-érték API, amely több felhő-tárhellyel is működik",
          "en": "A driver-agnostic key-value API portable across memory, Redis, and edge KV",
          "zh": "与驱动无关的键值 API，可在内存、Redis 和边缘 KV 间无缝迁移"
        },
        {
          "hu": "Csak SQLite-ot támogat",
          "en": "Supports only SQLite",
          "zh": "仅支持 SQLite"
        },
        {
          "hu": "Böngésző cookie-kat ír",
          "en": "Only writes cookies",
          "zh": "仅写浏览器 Cookie"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Lokális fejlesztés és felhős skálázás ugyanazzal az API-val.",
        "en": "Same code runs seamlessly locally and at global edge scale.",
        "zh": "同一份代码无缝适配本地开发与全球边缘部署。"
      }
    }
  },
  {
    "id": "l30",
    "num": 30,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Nuxt SEO, `useSeoMeta` és Dinamikus Címek",
      "en": "Nuxt SEO & Type-Safe useSeoMeta",
      "zh": "Nuxt SEO 与类型安全的 useSeoMeta"
    },
    "summary": {
      "hu": "Típustiszta meta-címkék elírások nélkül, SSR-barát módon.",
      "en": "Set SSR-ready title, description, and OpenGraph tags safely with `useSeoMeta`.",
      "zh": "使用 `useSeoMeta` 安全设置 SSR 友好的标题、描述与 OpenGraph 标签。"
    },
    "code": "<script setup lang=\"ts\">\nconst title = ref(\"Vue 3.5 & Nuxt 4 Academy\");\nuseSeoMeta({\n  title,\n  ogTitle: title,\n  description: \"Interactive trilingual Vue, Nuxt & Agentic AI course.\"\n});\n</script>",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "ogTitle",
            "v": "\"Vue 3.5 & Nuxt 4 Academy\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `useSeoMeta` reaktív ref-eket és gettereket is fogad.",
          "en": "`useSeoMeta` accepts reactive refs and getter functions directly.",
          "zh": "`useSeoMeta` 直接支持响应式 ref 与 getter。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "SSR <head>",
            "v": "rendered"
          }
        ],
        "out": [
          "Emitted <title> and OpenGraph meta tags"
        ],
        "explain": {
          "hu": "Kizárja a `name` vs `property` keveredését az OG tageknél.",
          "en": "Eliminates `name` vs `property` mistakes on OpenGraph tags.",
          "zh": "消除 OpenGraph 标签中常见的 `name` 与 `property` 混淆。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Automatikus dokumentáció-oldalaknál a `useSeoMeta` garantálja a tiszta kereső-indexelést.",
      "en": "`useSeoMeta` ensures agent-generated documentation pages ship clean SEO metadata.",
      "zh": "`useSeoMeta` 确保智能体生成的文档页面输出规范的 SEO 元数据。"
    },
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `useSeoMeta` a kézi `useHead` meta-tömbnél?",
        "en": "Why is `useSeoMeta` safer than manually building `useHead` meta arrays?",
        "zh": "为何 `useSeoMeta` 比手写 `useHead` 数组更安全？"
      },
      "opts": [
        {
          "hu": "Teljes TypeScript autokiegészítést ad és automatikusan helyes `name`/`property` attribútumot generál",
          "en": "It gives flat TypeScript autocomplete and emits correct `name`/`property` attributes",
          "zh": "提供扁平 TypeScript 自动补全并自动输出正确的 `name`/`property`"
        },
        {
          "hu": "Kikapcsolja a robotokat",
          "en": "Blocks search engines",
          "zh": "屏蔽搜索引擎"
        },
        {
          "hu": "Csak kliensen fut",
          "en": "Runs only on client",
          "zh": "仅在客户端运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kevesebb elírás és garantáltan érvényes OpenGraph fejlécek.",
        "en": "Fewer typos and guaranteed valid OpenGraph tags.",
        "zh": "减少拼写失误并确保 OpenGraph 标签合规。"
      }
    }
  },
  {
    "id": "l31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Vitest + `@nuxt/test-utils` Tesztelés",
      "en": "Testing with Vitest & @nuxt/test-utils",
      "zh": "使用 Vitest 与 @nuxt/test-utils 测试"
    },
    "summary": {
      "hu": "Komponensek és Nitro végpontok gyors, valósághű tesztelése.",
      "en": "Mount Nuxt components and test Nitro handlers fast with Vitest.",
      "zh": "用 Vitest 高速测试 Nuxt 组件与 Nitro 接口。"
    },
    "code": "import { mountSuspended } from \"@nuxt/test-utils/runtime\";\nimport { describe, expect, it } from \"vitest\";\nimport StatusBadge from \"~/components/StatusBadge.vue\";\n\ndescribe(\"StatusBadge\", () => {\n  it(\"renders label\", async () => {\n    const cmp = await mountSuspended(StatusBadge, { props: { label: \"Live\" } });\n    expect(cmp.text()).toContain(\"Live\");\n  });\n});",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "mounted",
            "v": "StatusBadge"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `mountSuspended` támogatja az async setup-ot és a Nuxt auto-importokat.",
          "en": "`mountSuspended` handles async setup and Nuxt auto-imports natively.",
          "zh": "`mountSuspended` 原生支持异步 setup 与 Nuxt 自动导入。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "assertion",
            "v": "PASS"
          }
        ],
        "out": [
          "PASS: StatusBadge renders label"
        ],
        "explain": {
          "hu": "`npx nuxi typecheck && npx vitest run` ellenőrzi a teljes projektet.",
          "en": "`npx nuxi typecheck && npx vitest run` validates types and tests together.",
          "zh": "`npx nuxi typecheck && npx vitest run` 联合校验类型与测试。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden ágens-módosítás után futtasd a `npx nuxi typecheck && npx vitest run` kaput!",
      "en": "Gate every coding-agent patch with `npx nuxi typecheck && npx vitest run`.",
      "zh": "每次编程智能体修改后都应执行 `npx nuxi typecheck && npx vitest run` 门禁。"
    },
    "quiz": {
      "q": {
        "hu": "Miért hasznos a `mountSuspended` a sima `mount` helyett Nuxt 4-ben?",
        "en": "Why use `mountSuspended` instead of plain `mount` in Nuxt 4 tests?",
        "zh": "在 Nuxt 4 测试中为何优先使用 `mountSuspended` 而非普通 `mount`？"
      },
      "opts": [
        {
          "hu": "Kezeli az `async setup` komponenseket (`await useFetch`) és a Nuxt runtime kontextust",
          "en": "It supports `async setup` (`await useFetch`) and full Nuxt runtime context",
          "zh": "它支持 `async setup`（如 `await useFetch`）与完整 Nuxt 运行时上下文"
        },
        {
          "hu": "Kikapcsolja a Vitest-et",
          "en": "Disables Vitest",
          "zh": "禁用 Vitest"
        },
        {
          "hu": "Csak CSS-t tesztel",
          "en": "Only tests CSS",
          "zh": "仅测试 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a valódi Nuxt oldalak is könnyedén unit-tesztelhetők.",
        "en": "It lets you unit-test real Nuxt pages effortlessly.",
        "zh": "让真实 Nuxt 页面的单元测试变得轻而易举。"
      }
    }
  },
  {
    "id": "l32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Hibakezelés: `createError`, `<NuxtErrorBoundary>` és `error.vue`",
      "en": "Error Handling: createError & NuxtErrorBoundary",
      "zh": "错误处理：createError 与 NuxtErrorBoundary"
    },
    "summary": {
      "hu": "Tiszta HTTP hibakódok Nitro-ban és lokális helyreállítás a felületen.",
      "en": "Throw typed Nitro HTTP errors and recover gracefully in the UI.",
      "zh": "在 Nitro 中抛出规范 HTTP 错误并在界面中局部优雅恢复。"
    },
    "code": "// server/api/item/[id].get.ts\nexport default defineEventHandler((event) => {\n  const id = getRouterParam(event, \"id\");\n  if (!id || id.length > 32) {\n    throw createError({ statusCode: 400, statusMessage: \"Invalid item id\" });\n  }\n  return { id, ok: true };\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "id",
            "v": "\"bad-id-too-long...\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `getRouterParam` kiolvassa a dinamikus útvonal-paramétert.",
          "en": "`getRouterParam` extracts dynamic path segments safely.",
          "zh": "`getRouterParam` 安全提取动态路由参数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "statusCode",
            "v": "400"
          }
        ],
        "out": [
          "HTTP 400 Invalid item id"
        ],
        "explain": {
          "hu": "A `createError` megakadályozza a stack-trace kiszivárgását produkcióban.",
          "en": "`createError` prevents leaking internal stack traces in production.",
          "zh": "`createError` 防止生产环境泄漏内部堆栈跟踪。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens végpontokban soha ne dobd vissza nyersen az adatbázis kivételét — csomagold `createError`-ba!",
      "en": "Wrap internal tool failures with `createError` so secrets never leak to callers.",
      "zh": "用 `createError` 包装内部工具异常，避免敏感信息泄漏给调用方。"
    },
    "quiz": {
      "q": {
        "hu": "Miért használd a Nuxt `createError({ statusCode, statusMessage })` függvényt nyers `throw new Error()` helyett?",
        "en": "Why prefer `createError({ statusCode, statusMessage })` over raw `throw new Error()`?",
        "zh": "为何推荐使用 `createError({ statusCode, statusMessage })` 而非裸 `throw new Error()`？"
      },
      "opts": [
        {
          "hu": "Pontos HTTP státuszkódot és biztonságos, kliensbarát hibaválaszt ad",
          "en": "It emits exact HTTP status codes and safe client-facing error payloads",
          "zh": "返回精确的 HTTP 状态码和安全的客户端错误载荷"
        },
        {
          "hu": "Elrejti az összes hibát",
          "en": "Silently swallows errors",
          "zh": "静默吞掉所有错误"
        },
        {
          "hu": "Csak kliensoldalon létezik",
          "en": "Client-only helper",
          "zh": "仅限客户端"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Strukturált JSON hiba érkezik API hívásoknál és szép hibaoldal SSR-nél.",
        "en": "Produces structured JSON for API callers and clean error pages for SSR.",
        "zh": "API 调用获得结构化 JSON，SSR 页面呈现优雅错误页。"
      }
    }
  },
  {
    "id": "l33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Aszinkron Komponensek és `Lazy` Előtag",
      "en": "Async Components & Nuxt Lazy Prefix",
      "zh": "异步组件与 Nuxt Lazy 前缀"
    },
    "summary": {
      "hu": "Automatikus code-splitting csupán a `Lazy` komponens-előtaggal.",
      "en": "Split heavy browser widgets on demand simply by prefixing `Lazy`.",
      "zh": "只需添加 `Lazy` 前缀即可按需拆分重型客户端组件。"
    },
    "code": "<script setup lang=\"ts\">\nconst showGraph = ref(false);\n</script>\n\n<template>\n  <button @click=\"showGraph = true\">Inspect Trace</button>\n  <LazyAgentTraceGraph v-if=\"showGraph\" />\n</template>",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "showGraph",
            "v": "false"
          },
          {
            "k": "chunkLoaded",
            "v": "false"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `LazyAgentTraceGraph` JS csomagja nem töltődik le az oldal megnyitásakor.",
          "en": "The `LazyAgentTraceGraph` bundle stays unloaded until needed.",
          "zh": "页面初次打开时不会下载 `LazyAgentTraceGraph` 代码包。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "showGraph",
            "v": "true"
          },
          {
            "k": "chunkLoaded",
            "v": "true"
          }
        ],
        "out": [
          "Dynamically loaded AgentTraceGraph chunk"
        ],
        "explain": {
          "hu": "Kattintáskor a Nuxt azonnal letölti és felcsatolja a komponenst.",
          "en": "Clicking downloads and mounts the chunk on demand.",
          "zh": "点击后 Nuxt 按需下载并挂载该组件。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Nehéz Markdown/Mermaid/Monaco paneleket mindig `Lazy` előtaggal illessz be a gyors LCP érdekében.",
      "en": "Prefix heavy Markdown, Mermaid, or code-editor views with `Lazy` to protect LCP.",
      "zh": "给重型 Markdown、Mermaid 或代码编辑器组件加上 `Lazy` 前缀以保护 LCP。"
    },
    "quiz": {
      "q": {
        "hu": "Mit csinál a `Lazy` előtag egy Nuxt auto-importált komponensnél (`<LazyChart />`)?",
        "en": "What does prefixing a Nuxt auto-imported component with `Lazy` do?",
        "zh": "给 Nuxt 自动导入的组件加上 `Lazy` 前缀有什么效果？"
      },
      "opts": [
        {
          "hu": "Dinamikusan, csak megjelenítéskor tölti le a komponens JS csomagját",
          "en": "Dynamically code-splits and loads the component chunk only when rendered",
          "zh": "自动代码拆分，仅在实际渲染时动态下载该组件代码"
        },
        {
          "hu": "Lassítja az animációt",
          "en": "Slows animations",
          "zh": "减慢动画速度"
        },
        {
          "hu": "Kikapcsolja a propokat",
          "en": "Disables props",
          "zh": "禁用 props"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zéró kézi `defineAsyncComponent` konfigurációval ad code-splittinget.",
        "en": "Gives automatic code-splitting with zero manual `defineAsyncComponent` boilerplate.",
        "zh": "无需手写 `defineAsyncComponent` 即可实现自动代码拆分。"
      }
    }
  },
  {
    "id": "l34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Hidráció-biztos `<ClientOnly>` és `useId()`",
      "en": "Hydration-Safe ClientOnly & Vue 3.5 useId()",
      "zh": "水合安全的 ClientOnly 与 Vue 3.5 useId()"
    },
    "summary": {
      "hu": "Egyedi, SSR-stabil űrlap-ID-k generálása `useId()`-val.",
      "en": "Generate deterministic SSR-safe form IDs with Vue 3.5 `useId()`.",
      "zh": "使用 Vue 3.5 `useId()` 生成确定性 SSR 安全表单 ID。"
    },
    "code": "<script setup lang=\"ts\">\nimport { useId } from \"vue\";\nconst fieldId = useId();\n</script>\n\n<template>\n  <label :for=\"fieldId\">API Endpoint</label>\n  <input :id=\"fieldId\" type=\"url\" />\n</template>",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "fieldId",
            "v": "\"v-0-1\""
          },
          {
            "k": "SSR===Client",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Vue 3.5 `useId()` szerveren és kliensen garantáltan azonos ID-t állít elő.",
          "en": "Vue 3.5 `useId()` emits identical IDs on both server and client.",
          "zh": "Vue 3.5 `useId()` 保证服务端与客户端生成完全一致的 ID。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "a11y",
            "v": "label bound to input"
          }
        ],
        "out": [
          "Accessible label+input hydrated with 0 warnings"
        ],
        "explain": {
          "hu": "Soha ne használj `Math.random()`-ot `:id`-hez SSR alkalmazásban!",
          "en": "Never use `Math.random()` for `:id` in SSR apps!",
          "zh": "切勿在 SSR 应用中使用 `Math.random()` 生成 `:id`！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Akadálymentes AI űrlapoknál a `useId()` megszünteti a hidrációs figyelmeztetéseket.",
      "en": "`useId()` keeps accessible AI forms free of hydration mismatch warnings.",
      "zh": "`useId()` 让无障碍 AI 表单彻底告别水合不匹配警告。"
    },
    "quiz": {
      "q": {
        "hu": "Miért vezette be a Vue 3.5 a `useId()` függvényt?",
        "en": "Why did Vue 3.5 introduce `useId()`?",
        "zh": "为什么 Vue 3.5 引入了 `useId()`？"
      },
      "opts": [
        {
          "hu": "Determinisztikus, SSR- és hidráció-biztos egyedi azonosítókhoz (pl. `<label for>`) ",
          "en": "To generate unique IDs that stay deterministic across SSR and client hydration",
          "zh": "用于生成在 SSR 与客户端水合间保持一致的唯一 ID"
        },
        {
          "hu": "Adatbázis UUID kulcsokhoz",
          "en": "For database primary keys",
          "zh": "用于数据库主键"
        },
        {
          "hu": "Jelszó hasheléshez",
          "en": "For password hashing",
          "zh": "用于密码哈希"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tökéletes akadálymentes `aria-describedby` és `<label>` kapcsolatokhoz.",
        "en": "Ideal for accessible `aria-describedby` and `<label>` bindings.",
        "zh": "非常适合无障碍 `aria-describedby` 与 `<label>` 关联。"
      }
    }
  },
  {
    "id": "l35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Akadálymentesség és Billentyűzet-fókusz Vue-ban",
      "en": "Accessibility & Keyboard Navigation in Vue",
      "zh": "Vue 中的无障碍与键盘导航"
    },
    "summary": {
      "hu": "Escape billentyű, fókusz-visszaadás és `aria-live` státuszsáv.",
      "en": "Handle Escape dismissal, ARIA live regions, and keyboard accessibility.",
      "zh": "实现 Escape 关闭、ARIA 实时播报与完整键盘无障碍交互。"
    },
    "code": "<template>\n  <div role=\"status\" aria-live=\"polite\" @keydown.esc=\"emit('close')\">\n    {{ announcement }}\n  </div>\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "modifier",
            "v": "@keydown.esc"
          },
          {
            "k": "aria-live",
            "v": "\"polite\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Vue billentyű-módosítója (`.esc`, `.enter`) tisztán olvasható kódot ad.",
          "en": "Vue's key modifiers (`.esc`, `.enter`) make keyboard handling declarative.",
          "zh": "Vue 按键修饰符（`.esc`、`.enter`）让键盘交互声明式且清晰。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "announcement",
            "v": "\"Agent finished\""
          }
        ],
        "out": [
          "Screen reader notified politely"
        ],
        "explain": {
          "hu": "Minden interaktív ikon-gomb kapjon `aria-label` attribútumot!",
          "en": "Always add `aria-label` to icon-only action buttons!",
          "zh": "所有纯图标按钮都必须加上 `aria-label` 属性！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Kérj a kódreview ágenstől WCAG AA ellenőrzést minden új Vue komponensre.",
      "en": "Include a WCAG AA check in your agent code-review checklist for every Vue SFC.",
      "zh": "将 WCAG AA 审查纳入每个 Vue SFC 的智能体代码审查清单。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik Vue sablon-módosító figyel kizárólag az Escape billentyűre?",
        "en": "Which Vue template modifier listens specifically for the Escape key?",
        "zh": "哪个 Vue 模板修饰符专门监听 Escape 键？"
      },
      "opts": [
        {
          "hu": "`@keydown.esc`",
          "en": "`@keydown.esc`",
          "zh": "`@keydown.esc`"
        },
        {
          "hu": "`@click.escape`",
          "en": "`@click.escape`",
          "zh": "`@click.escape`"
        },
        {
          "hu": "`v-esc`",
          "en": "`v-esc`",
          "zh": "`v-esc`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A beépített billentyű-módosítók sok `if (e.key === ...)` sort spórolnak meg.",
        "en": "Built-in key modifiers replace repetitive `if (e.key === ...)` checks.",
        "zh": "内置按键修饰符省去了重复的 `if (e.key === ...)` 判断。"
      }
    }
  },
  {
    "id": "l36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Nitro Biztonsági Fejlécek és Rate Limiting",
      "en": "Nitro Security Headers & Rate Limiting",
      "zh": "Nitro 安全响应头与请求限流"
    },
    "summary": {
      "hu": "Szerver-middleware alapú védelem AI API végpontok elé.",
      "en": "Protect AI endpoints with Nitro server middleware rate limits and security headers.",
      "zh": "通过 Nitro 服务端中间件为 AI 接口增加限流与安全响应头。"
    },
    "code": "// server/middleware/security.ts\nexport default defineEventHandler((event) => {\n  setResponseHeader(event, \"X-Frame-Options\", \"DENY\");\n  setResponseHeader(event, \"X-Content-Type-Options\", \"nosniff\");\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "scope",
            "v": "all Nitro requests"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `server/middleware/` fájlok minden bejövő kérés előtt automatikusan lefutnak.",
          "en": "Files in `server/middleware/` run automatically before every Nitro route.",
          "zh": "`server/middleware/` 中的文件会在每个 Nitro 路由前自动执行。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "headers",
            "v": "hardened"
          }
        ],
        "out": [
          "Security headers applied globally"
        ],
        "explain": {
          "hu": "Ne adj vissza body-t szerver middleware-ből, hacsak nem akarod megszakítani a kérést!",
          "en": "Do not return a value from server middleware unless intentionally short-circuiting!",
          "zh": "除非有意拦截请求，否则不要在服务端中间件中返回值！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens POST végpontoknál kombináld a Nitro middleware-t IP/user-alapú token-bucket rate limiterrel.",
      "en": "Combine Nitro middleware with per-user token-bucket rate limiting on AI POST routes.",
      "zh": "将 Nitro 中间件与按用户令牌桶限流结合以保护 AI POST 接口。"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy `server/middleware/` fájl értéket `return`-öl Nitro-ban?",
        "en": "What happens if a `server/middleware/` handler returns a non-undefined value?",
        "zh": "在 Nitro 中如果 `server/middleware/` 返回了非 undefined 值会怎样？"
      },
      "opts": [
        {
          "hu": "Azonnal lezárja a kérést és azt küldi vissza válaszként",
          "en": "It short-circuits and sends that return value as the response",
          "zh": "立即短路请求并将该值作为响应返回"
        },
        {
          "hu": "Figyelmen kívül marad",
          "en": "It is ignored",
          "zh": "被忽略"
        },
        {
          "hu": "Újraindítja a szervert",
          "en": "Restarts the server",
          "zh": "重启服务器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért fejléc-beállító middleware-ek nem adnak vissza értéket.",
        "en": "That is why header/logging middleware should not return a value.",
        "zh": "因此设置请求头或日志的中间件不应返回值。"
      }
    }
  },
  {
    "id": "l37",
    "num": 37,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Képek (`@nuxt/image`) és Betűtípusok (`@nuxt/fonts`)",
      "en": "Optimized Media with @nuxt/image & @nuxt/fonts",
      "zh": "使用 @nuxt/image 与 @nuxt/fonts 优化媒体"
    },
    "summary": {
      "hu": "Automatikus AVIF/WebP átméretezés és nulla-CLS tipográfia.",
      "en": "Serve responsive AVIF/WebP images and self-hosted fonts automatically.",
      "zh": "自动提供响应式 AVIF/WebP 图像与自托管字体。"
    },
    "code": "<template>\n  <NuxtImg\n    src=\"/assets/hero.jpg\"\n    width=\"1200\"\n    height=\"675\"\n    format=\"webp\"\n    alt=\"Vue & Nuxt Academy\"\n  />\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "format",
            "v": "\"webp\""
          },
          {
            "k": "sizes",
            "v": "1200x675"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `<NuxtImg>` automatikusan generálja a reszponzív `srcset` attribútumokat.",
          "en": "`<NuxtImg>` automatically builds responsive `srcset` URLs.",
          "zh": "`<NuxtImg>` 自动生成响应式 `srcset` 链接。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "CLS",
            "v": "0.00"
          }
        ],
        "out": [
          "Zero-CLS WebP image delivered"
        ],
        "explain": {
          "hu": "A `width` és `height` megadása kizárja az elrendezés-ugrást.",
          "en": "Explicit dimensions eliminate Cumulative Layout Shift.",
          "zh": "显式宽高彻底消除累积布局偏移。"
        }
      }
    ],
    "agenticNote": {
      "hu": "AI által generált borítóképeket futtasd át `<NuxtImg format=\"webp\">`-en a gyors mobil betöltésért.",
      "en": "Pipe AI-generated artwork through `<NuxtImg format=\"webp\">` for instant mobile loads.",
      "zh": "将 AI 生成的配图通过 `<NuxtImg format=\"webp\">` 优化，确保移动端秒开。"
    },
    "quiz": {
      "q": {
        "hu": "Milyen előnyt ad a `<NuxtImg>` a sima `<img>` taghez képest?",
        "en": "What advantage does `<NuxtImg>` provide over a plain `<img>` tag?",
        "zh": "`<NuxtImg>` 相比普通 `<img>` 有何优势？"
      },
      "opts": [
        {
          "hu": "Automatikus formátum-konverzió (WebP/AVIF), átméretezés és `srcset` generálás",
          "en": "Automatic format optimization (WebP/AVIF), resizing, and `srcset`",
          "zh": "自动格式转换（WebP/AVIF）、尺寸缩放与 `srcset` 生成"
        },
        {
          "hu": "Eltávolítja az `alt` attribútumot",
          "en": "Removes `alt` text",
          "zh": "移除 `alt` 属性"
        },
        {
          "hu": "Csak GIF-et támogat",
          "en": "Only supports GIF",
          "zh": "仅支持 GIF"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Drasztikusan csökkenti az LCP időt és a sávszélességet.",
        "en": "Dramatically cuts bandwidth and improves LCP.",
        "zh": "大幅降低带宽消耗并优化 LCP。"
      }
    }
  },
  {
    "id": "l38",
    "num": 38,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Nitro WebSockets és Server-Sent Events (SSE)",
      "en": "Nitro Server-Sent Events (SSE)",
      "zh": "Nitro 服务端推送事件 (SSE)"
    },
    "summary": {
      "hu": "Valós idejű egyirányú eseményfolyam `createEventStream`-mel.",
      "en": "Stream live updates from Nitro to Vue clients with `createEventStream`.",
      "zh": "使用 `createEventStream` 从 Nitro 向 Vue 客户端实时推送事件。"
    },
    "code": "// server/api/events.get.ts\nexport default defineEventHandler(async (event) => {\n  const stream = createEventStream(event);\n  await stream.push(JSON.stringify({ step: \"ready\", progress: 100 }));\n  return stream.send();\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "protocol",
            "v": "text/event-stream"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Nitro beépített `createEventStream` API-ja kezeli az SSE fejléceket és lezárást.",
          "en": "Nitro's built-in `createEventStream` manages SSE headers and teardown.",
          "zh": "Nitro 内置的 `createEventStream` 自动管理 SSE 头与连接关闭。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "pushed",
            "v": "{\"step\":\"ready\"}"
          }
        ],
        "out": [
          "SSE event delivered to EventSource client"
        ],
        "explain": {
          "hu": "A kliens `new EventSource('/api/events')` segítségével fogadja a lépéseket.",
          "en": "Browser clients consume steps cleanly via `EventSource`.",
          "zh": "浏览器端通过 `EventSource` 顺畅接收推送事件。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens lépés-követéshez (ReAct trace) az SSE egyszerűbb, tűzfal-barátabb és könnyebben újracsatlakozik, mint a WebSocket.",
      "en": "For streaming agent steps, SSE is simpler, proxy-friendly, and auto-reconnects natively.",
      "zh": "对于流式智能体步骤推送，SSE 比 WebSocket 更简单、穿透性更强且原生重连。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik Nitro segédfüggvény hoz létre szabványos Server-Sent Events folyamot?",
        "en": "Which Nitro helper creates a standard Server-Sent Events stream?",
        "zh": "哪个 Nitro 辅助函数可创建标准 SSE 事件流？"
      },
      "opts": [
        {
          "hu": "`createEventStream(event)`",
          "en": "`createEventStream(event)`",
          "zh": "`createEventStream(event)`"
        },
        {
          "hu": "`createSqlPool(event)`",
          "en": "`createSqlPool(event)`",
          "zh": "`createSqlPool(event)`"
        },
        {
          "hu": "`useHead(event)`",
          "en": "`useHead(event)`",
          "zh": "`useHead(event)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Beépített támogatás az `h3` / Nitro motorban külső csomag nélkül.",
        "en": "Built directly into `h3`/Nitro with zero extra dependencies.",
        "zh": "直接内置于 `h3`/Nitro 引擎，零额外依赖。"
      }
    }
  },
  {
    "id": "l39",
    "num": 39,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Strukturált Nitro Naplózás és Hooks",
      "en": "Structured Nitro Logging & Runtime Hooks",
      "zh": "Nitro 结构化日志与运行时钩子"
    },
    "summary": {
      "hu": "Kérés-késleltetés és hibák megfigyelése Nitro pluginokkal.",
      "en": "Observe request latencies and unhandled errors via Nitro server plugins.",
      "zh": "通过 Nitro 服务端插件监控请求延迟与未捕获错误。"
    },
    "code": "// server/plugins/telemetry.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"error\", (err, { event }) => {\n    console.error(JSON.stringify({ event: \"nitro.error\", path: event?.path, msg: err.message }));\n  });\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "plugin",
            "v": "defineNitroPlugin"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Nitro plugin egyszer inicializálódik szerverindításkor.",
          "en": "Nitro server plugins register once when the server boots.",
          "zh": "Nitro 服务端插件在服务器启动时注册一次。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "hook",
            "v": "\"error\""
          }
        ],
        "out": [
          "{\"event\":\"nitro.error\",\"path\":\"/api/agent\"}"
        ],
        "explain": {
          "hu": "Minden kezeletlen hiba strukturált JSON-ként naplózódik riasztáshoz.",
          "en": "Every unhandled error logs structured JSON for alerting.",
          "zh": "所有未捕获错误都以结构化 JSON 记录以便告警。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Kösd össze a Nitro `afterResponse` hookot OpenTelemetry spanekkel az ágens válaszidők méréséhez.",
      "en": "Bind Nitro's `afterResponse` hook to telemetry metrics to track agent latencies.",
      "zh": "将 Nitro 的 `afterResponse` 钩子接入遥测指标以追踪智能体延迟。"
    },
    "quiz": {
      "q": {
        "hu": "Hol regisztrálunk szerver-szintű Nitro életciklus-hookokat Nuxt 4-ben?",
        "en": "Where do you register server-wide Nitro lifecycle hooks in Nuxt 4?",
        "zh": "在 Nuxt 4 中应在哪里注册服务端 Nitro 生命周期钩子？"
      },
      "opts": [
        {
          "hu": "A `server/plugins/` mappában `defineNitroPlugin()` segítségével",
          "en": "Inside `server/plugins/` using `defineNitroPlugin()`",
          "zh": "在 `server/plugins/` 目录下使用 `defineNitroPlugin()`"
        },
        {
          "hu": "A `public/` mappában",
          "en": "Inside `public/`",
          "zh": "在 `public/` 目录下"
        },
        {
          "hu": "CSS fájlokban",
          "en": "Inside CSS files",
          "zh": "在 CSS 文件中"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Nitro automatikusan betölti a `server/plugins/` fájlokat.",
        "en": "Nitro auto-loads every plugin inside `server/plugins/`.",
        "zh": "Nitro 会自动加载 `server/plugins/` 下的所有插件。"
      }
    }
  },
  {
    "id": "l40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Edge Deploy: Cloudflare, Netlify és Node Preset",
      "en": "Edge Deployment Presets with Nitro",
      "zh": "Nitro 边缘部署预设（Cloudflare / Netlify / Node）"
    },
    "summary": {
      "hu": "Egyetlen kódbázis futtatása bármely modern szerverless vagy Edge platformon.",
      "en": "Target Cloudflare Workers, Netlify, Vercel, or Node with zero app rewrites.",
      "zh": "无需重写代码，一键打包部署至 Cloudflare、Netlify、Vercel 或 Node。"
    },
    "code": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: {\n    preset: process.env.NITRO_PRESET || \"netlify\",\n    compressPublicAssets: true\n  }\n});",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "preset",
            "v": "\"netlify\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Nitro build-időben a célplatform natív formátumára fordítja a szervert.",
          "en": "Nitro compiles your server to the target host's native adapter at build time.",
          "zh": "Nitro 在构建期将服务端编译为目标平台的原生适配器格式。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "gzip+brotli",
            "v": "enabled"
          }
        ],
        "out": [
          "Built compressed static + edge functions bundle"
        ],
        "explain": {
          "hu": "A `compressPublicAssets` előre tömöríti a JS/CSS fájlokat.",
          "en": "`compressPublicAssets` pre-compresses assets with gzip and brotli.",
          "zh": "`compressPublicAssets` 预先对静态资源进行 gzip 与 brotli 压缩。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ugyanaz a Nuxt MCP szerver tesztelhető lokálisan Node-on, majd egy env változóval élesíthető Netlify Edge-en.",
      "en": "Test your Nuxt MCP server locally on Node and deploy to Netlify Edge with one env var.",
      "zh": "同一套 Nuxt MCP 服务可在本地 Node 测试，改一个环境变量即可部署到边缘节点。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a Nitro `preset` opció szerepe build közben?",
        "en": "What does the Nitro `preset` option control during build?",
        "zh": "构建时 Nitro 的 `preset` 选项控制什么？"
      },
      "opts": [
        {
          "hu": "Meghatározza a cél hosting platform (pl. `netlify`, `cloudflare-pages`, `node-server`) kimeneti formátumát",
          "en": "Selects the output adapter for the target host (e.g., `netlify`, `cloudflare-pages`, `node-server`)",
          "zh": "选择目标托管平台（如 `netlify`、`cloudflare-pages`、`node-server`）的输出适配器"
        },
        {
          "hu": "Színpalettát választ",
          "en": "Picks a color palette",
          "zh": "选择配色方案"
        },
        {
          "hu": "Törli a teszteket",
          "en": "Deletes tests",
          "zh": "删除测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi a Nuxt 4-et valóban felhő-hordozhatóvá.",
        "en": "This makes Nuxt 4 genuinely cloud-portable.",
        "zh": "这让 Nuxt 4 真正具备跨云可移植性。"
      }
    }
  },
  {
    "id": "l41",
    "num": 41,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM Streaming Nitro Végpontból",
      "en": "Streaming LLM Responses from Nitro",
      "zh": "从 Nitro 路由流式输出 LLM 响应"
    },
    "summary": {
      "hu": "Web Standard `ReadableStream` visszaadása `server/api/agent.post.ts`-ből.",
      "en": "Stream live LLM chunks directly from a Nitro POST handler.",
      "zh": "在 Nitro POST 处理器中直接流式输出实时 LLM 文本块。"
    },
    "code": "// server/api/agent.post.ts\nimport { streamText } from \"ai\";\nimport { openai } from \"@ai-sdk/openai\";\n\nexport default defineEventHandler(async (event) => {\n  const { messages } = await readBody(event);\n  const result = streamText({ model: openai(\"gpt-4o-mini\"), messages });\n  return result.toDataStreamResponse();\n});",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "messages.length",
            "v": "2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Nitro kezeli a standard Web `Response` objektumot, így a streaming egy sor!",
          "en": "Nitro natively returns Web Standard `Response` streams.",
          "zh": "Nitro 原生支持返回 Web 标准 `Response` 流对象。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "stream",
            "v": "active"
          }
        ],
        "out": [
          "Streaming AI tokens to Vue client"
        ],
        "explain": {
          "hu": "A szerver kulcsa sosem hagyja el a Nitro futási környezetet.",
          "en": "Your provider API key stays strictly inside Nitro.",
          "zh": "模型服务商密钥严格停留在 Nitro 服务端。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Használd a `useRuntimeConfig()` kulcsát a provider inicializálásához, hogy környezetenként cserélhető maradjon.",
      "en": "Pass `useRuntimeConfig().openaiApiKey` so staging and production stay decoupled.",
      "zh": "传入 `useRuntimeConfig().openaiApiKey` 以实现环境解耦。"
    },
    "quiz": {
      "q": {
        "hu": "Miért működik közvetlenül a `return result.toDataStreamResponse()` Nitro-ban?",
        "en": "Why does `return result.toDataStreamResponse()` work directly in Nitro?",
        "zh": "为何 `return result.toDataStreamResponse()` 可在 Nitro 中直接返回？"
      },
      "opts": [
        {
          "hu": "Mert a Nitro natívan támogatja a Web Standard `Response` és `ReadableStream` objektumokat",
          "en": "Because Nitro natively supports Web Standard `Response` and `ReadableStream`",
          "zh": "因为 Nitro 原生支持 Web 标准 `Response` 与 `ReadableStream`"
        },
        {
          "hu": "Mert statikus HTML-t generál",
          "en": "Because it writes static HTML",
          "zh": "因为它生成静态 HTML"
        },
        {
          "hu": "Mert Vue sablonként fordítja",
          "en": "It compiles as a Vue template",
          "zh": "它按 Vue 模板编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez zökkenőmentes együttműködést ad a modern AI SDK-kkal.",
        "en": "This gives seamless interoperability with modern AI SDKs.",
        "zh": "这实现了与现代 AI SDK 的无缝互操作。"
      }
    }
  },
  {
    "id": "l42",
    "num": 42,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Vue Composable Élő Token Streamhez (`useAgentChat`)",
      "en": "Vue Composable for Live Token Streaming",
      "zh": "用于实时 Token 流的 Vue 组合函数"
    },
    "summary": {
      "hu": "Reaktív `messages` lista + `AbortController` megszakítás `<script setup>`-ban.",
      "en": "Consume chunked AI streams reactively with clean abort support in Vue.",
      "zh": "在 Vue 中响应式消费流式 AI 分块并支持随时中断。"
    },
    "code": "export function useAgentChat() {\n  const reply = ref(\"\");\n  const streaming = ref(false);\n  let ac: AbortController | null = null;\n  async function send(prompt: string) {\n    ac?.abort();\n    ac = new AbortController();\n    streaming.value = true;\n    reply.value = \"\";\n    const res = await fetch(\"/api/agent\", { method: \"POST\", body: JSON.stringify({ prompt }), signal: ac.signal });\n    const reader = res.body!.getReader();\n    const dec = new TextDecoder();\n    while (true) {\n      const { value, done } = await reader.read();\n      if (done) break;\n      reply.value += dec.decode(value, { stream: true });\n    }\n    streaming.value = false;\n  }\n  return { reply, streaming, send, stop: () => ac?.abort() };\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "ac",
            "v": "fresh AbortController"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Új kérdés indításakor az előző folyamatban lévő stream azonnal megszakad.",
          "en": "Starting a new prompt aborts any prior stream cleanly.",
          "zh": "发起新提问时自动中止上一次未完成的流。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "reply.value",
            "v": "+chunk"
          }
        ],
        "out": [
          "Live tokens rendered incrementally in Vue"
        ],
        "explain": {
          "hu": "A `TextDecoder({ stream: true })` helyesen kezeli a több-bájtos UTF-8 (magyar/kínai) karaktereket!",
          "en": "`TextDecoder` with `{ stream: true }` prevents splitting multi-byte HU/ZH UTF-8 characters!",
          "zh": "传入 `{ stream: true }` 可防止中文或匈牙利语多字节 UTF-8 字符在分块边界乱码！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Trilingvális (HU/EN/中文) AI alkalmazásokban a `{ stream: true }` elengedhetetlen a tiszta UTF-8 dekódoláshoz!",
      "en": "In trilingual HU/EN/中文 apps, `{ stream: true }` on `TextDecoder` is mandatory for clean UTF-8.",
      "zh": "在三语应用中，`TextDecoder` 必须设置 `{ stream: true }` 以避免 UTF-8 截断乱码。"
    },
    "quiz": {
      "q": {
        "hu": "Miért fontos a `{ stream: true }` opció a `TextDecoder.decode(value, { stream: true })` hívásban?",
        "en": "Why pass `{ stream: true }` to `TextDecoder.decode()` when reading SSE chunks?",
        "zh": "读取流式分块时为何要给 `TextDecoder.decode()` 传入 `{ stream: true }`？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a több-bájtos UTF-8 karakterek (pl. ékezetek, kínai írásjelek) szétesését csomaghatáron",
          "en": "Prevents multi-byte UTF-8 characters (accented letters, CJK) from corrupting across chunk boundaries",
          "zh": "防止跨分块边界的多字节 UTF-8 字符（如中文或重音字母）损坏"
        },
        {
          "hu": "Tömöríti a képeket",
          "en": "Compresses images",
          "zh": "压缩图片"
        },
        {
          "hu": "Titkosítja a szöveget",
          "en": "Encrypts text",
          "zh": "加密文本"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A dekóder puffereli a félbevágott UTF-8 bájtokat a következő csomagig.",
        "en": "The decoder buffers partial UTF-8 sequences until the next chunk arrives.",
        "zh": "解码器会缓冲不完整的 UTF-8 字节序列直到下一分块到达。"
      }
    }
  },
  {
    "id": "l43",
    "num": 43,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált Kimenet Zod Sémával Nitro-ban",
      "en": "Structured LLM Output with Zod in Nitro",
      "zh": "在 Nitro 中基于 Zod 生成结构化输出"
    },
    "summary": {
      "hu": "Validált Vue komponens-adatok kinyerése szöveges válasz helyett.",
      "en": "Generate schema-checked JSON objects for reactive Vue cards.",
      "zh": "生成经模式校验的 JSON 对象以驱动响应式 Vue 卡片。"
    },
    "code": "import { generateObject } from \"ai\";\nimport { z } from \"zod\";\n\nconst AuditSchema = z.object({\n  score: z.number().min(0).max(100),\n  risks: z.array(z.string())\n});\n\nconst { object } = await generateObject({ model, schema: AuditSchema, prompt });",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "schema",
            "v": "AuditSchema"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zod séma megadja a numerikus korlátokat és tömbtípusokat.",
          "en": "Zod defines exact numeric bounds and array shapes.",
          "zh": "Zod 精确约束数值范围与数组结构。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "score",
            "v": "94"
          },
          {
            "k": "risks.length",
            "v": "1"
          }
        ],
        "out": [
          "Validated Audit: score=94, 1 risk"
        ],
        "explain": {
          "hu": "A Vue sablon közvetlenül `v-for=\"r in audit.risks\"` módon jeleníti meg.",
          "en": "Vue templates render `audit.risks` directly with full type safety.",
          "zh": "Vue 模板可直接类型安全地遍历 `audit.risks`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Így nem kell törékeny Markdown-parszolást írni a frontend komponensekbe.",
      "en": "Eliminates brittle regex/Markdown extraction in Vue components.",
      "zh": "消除 Vue 组件中脆弱的正则或 Markdown 文本提取。"
    },
    "quiz": {
      "q": {
        "hu": "Miért hasznos a `generateObject` + Zod Vue/Nuxt AI alkalmazásokban?",
        "en": "Why use `generateObject` + Zod in Vue/Nuxt AI apps?",
        "zh": "为何在 Vue/Nuxt AI 应用中使用 `generateObject` + Zod？"
      },
      "opts": [
        {
          "hu": "Garantált, típustiszta JSON objektumot ad, amely közvetlenül köthető a Vue sablonhoz",
          "en": "Produces guaranteed typed JSON objects ready for reactive Vue templates",
          "zh": "输出强类型校验 JSON，可直接绑定到响应式 Vue 模板"
        },
        {
          "hu": "Megszünteti a HTTP kéréseket",
          "en": "Removes HTTP requests",
          "zh": "移除 HTTP 请求"
        },
        {
          "hu": "CSS-t generál helyettünk",
          "en": "Generates CSS automatically",
          "zh": "自动生成 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A futásidejű validáció védi az UI-t a hibás modell-válaszoktól.",
        "en": "Runtime validation shields Vue UI from malformed LLM responses.",
        "zh": "运行时校验保护 Vue 界面免受畸形模型输出破坏。"
      }
    }
  },
  {
    "id": "l44",
    "num": 44,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Dinamikus Vue Komponensek (`<component :is>`) Generative UI-hoz",
      "en": "Dynamic Vue Components for Generative UI",
      "zh": "用动态组件 `<component :is>` 构建生成式 UI"
    },
    "summary": {
      "hu": "Tool-eredmények leképezése engedélylistás Vue komponensekre.",
      "en": "Map typed tool results onto an allowlisted registry of Vue widgets.",
      "zh": "将类型化工具结果映射到白名单 Vue 组件注册表。"
    },
    "code": "<script setup lang=\"ts\">\nimport WeatherCard from \"./WeatherCard.vue\";\nimport DiffCard from \"./DiffCard.vue\";\n\nconst registry = { weather_report: WeatherCard, code_diff: DiffCard } as const;\nconst props = defineProps<{ tool: keyof typeof registry; payload: unknown }>();\n</script>\n\n<template>\n  <component :is=\"registry[props.tool]\" :data=\"props.payload\" />\n</template>",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "registry",
            "v": "weather_report | code_diff"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fix `registry` engedélylista biztosítja, hogy a modell csak jóváhagyott komponenseket jeleníthessen meg.",
          "en": "An explicit allowlist registry ensures models can only render approved components.",
          "zh": "显式白名单注册表确保模型只能渲染经审核的组件。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "rendered",
            "v": "<WeatherCard />"
          }
        ],
        "out": [
          "Mounted WeatherCard from tool invocation"
        ],
        "explain": {
          "hu": "A `<component :is>` natívan és zéró overhead-del váltja a vizuális kártyákat.",
          "en": "`<component :is>` switches interactive widgets natively.",
          "zh": "`<component :is>` 原生无开销地切换交互卡片组件。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ez a Vue-idiomatikus Generative UI minta: típusos tool-nevek -> engedélylistás komponens-regiszter.",
      "en": "Vue's `<component :is>` paired with an allowlisted registry is the cleanest Generative UI pattern.",
      "zh": "Vue 的 `<component :is>` 搭配白名单注册表是最简洁的生成式 UI 模式。"
    },
    "quiz": {
      "q": {
        "hu": "Miért engedélylistás `registry` objektumon keresztül használjuk a `<component :is>`-t AI kimenetnél?",
        "en": "Why resolve `<component :is>` through an allowlisted `registry` for AI output?",
        "zh": "面对 AI 输出时为何要通过白名单 `registry` 解析 `<component :is>`？"
      },
      "opts": [
        {
          "hu": "Csak ellenőrzött, biztonságos Vue komponensek jelenhetnek meg, ismeretlen tool nevek nem okoznak hibát",
          "en": "Only vetted, safe components can render; unknown tool names are safely rejected",
          "zh": "只允许经过审核的安全组件渲染，未知工具名会被安全拦截"
        },
        {
          "hu": "Mert Vue-ban nincs `if`",
          "en": "Because Vue lacks `v-if`",
          "zh": "因为 Vue 没有 `v-if`"
        },
        {
          "hu": "Mert lassabb",
          "en": "Because it is slower",
          "zh": "因为它更慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Összekapcsolja a rugalmasságot a zero-trust frontend biztonsággal.",
        "en": "Combines UI flexibility with zero-trust frontend safety.",
        "zh": "兼顾界面灵活性与零信任前端安全性。"
      }
    }
  },
  {
    "id": "l45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Capstone: Weather Report (`null` vs `0°C`)",
      "en": "Capstone: Weather Report (`null` vs `0°C`)",
      "zh": "综合实战：气象站报告（`null` 与 `0°C`）"
    },
    "summary": {
      "hu": "Reaktív Vue 3.5 `computed` elemzés, amely megkülönbözteti a `0°C`-ot és a `null` kiesést.",
      "en": "Build a reactive Vue 3.5 `computed` analyzer that never confuses `0°C` with `null`.",
      "zh": "使用 Vue 3.5 `computed` 构建绝不混淆 `0°C` 与 `null` 的气象分析器。"
    },
    "code": "<script setup lang=\"ts\">\nimport { computed, ref } from \"vue\";\ntype Station = { name: string; tempC: number | null };\n\nconst stations = ref<Station[]>([\n  { name: \"Hill\", tempC: -7 },\n  { name: \"Park\", tempC: -2 },\n  { name: \"Lake\", tempC: null }\n]);\n\nconst warmest = computed<Station | null>(() => {\n  let best: Station | null = null;\n  for (const s of stations.value) {\n    if (s.tempC === null) continue;\n    if (best === null || s.tempC > (best.tempC as number)) best = s;\n  }\n  return best;\n});\n</script>",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "stations",
            "v": "Hill(-7), Park(-2), Lake(null)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A reaktív tömb `number | null` típusa elkülöníti a valódi `0°C`-ot az offline szenzortól.",
          "en": "Reactive `number | null` separates real `0°C` from offline sensors.",
          "zh": "响应式 `number | null` 严格区分真实 `0°C` 与离线传感器。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "Lake.tempC",
            "v": "null"
          },
          {
            "k": "skipped",
            "v": "true"
          }
        ],
        "out": [
          "Skipped Lake (null), kept negative & 0°C values"
        ],
        "explain": {
          "hu": "A szigorú `s.tempC === null` feltétel megőrzi a `0°C`-os mérést is!",
          "en": "Strict `s.tempC === null` skips offline units while keeping `0°C`!",
          "zh": "严格 `s.tempC === null` 跳过离线站点并保留 `0°C`！"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "warmest.value",
            "v": "Park (-2°C)"
          }
        ],
        "out": [
          "Warmest active station: Park (-2°C)"
        ],
        "explain": {
          "hu": "Teljes áramszünetnél a `warmest.value` pontosan `null` lesz, nem 0!",
          "en": "During a full outage, `warmest.value` cleanly returns `null`.",
          "zh": "全站离线时 `warmest.value` 准确返回 `null` 而非 0。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden Vue `computed` szenzor-összesítőhöz írj Vitest tesztet fagyhullámra, `0°C`-ra és teljes `null` kimaradásra!",
      "en": "Write Vitest specs covering cold snap, exact `0°C`, and all-`null` outages for every reactive aggregator.",
      "zh": "为每个响应式聚合器编写覆盖寒潮、精确 `0°C` 与全 `null` 离线的 Vitest 用例。"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha `Hill = 0`, `Park = -4`, `Lake = null` a helyes Weather Reportban?",
        "en": "What does the correct Weather Report return for `Hill = 0`, `Park = -4`, `Lake = null`?",
        "zh": "当 `Hill = 0`、`Park = -4`、`Lake = null` 时，正确的气象报告返回什么？"
      },
      "opts": [
        {
          "hu": "`Hill (0°C)`",
          "en": "`Hill (0°C)`",
          "zh": "`Hill (0°C)`"
        },
        {
          "hu": "`Park (-4°C)`",
          "en": "`Park (-4°C)`",
          "zh": "`Park (-4°C)`"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `0°C` érvényes online mérés és melegebb a `−4°C`-nál!",
        "en": "`0°C` is a valid online reading and warmer than `−4°C`!",
        "zh": "`0°C` 是有效在线读数且高于 `−4°C`！"
      }
    }
  },
  {
    "id": "l46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Ágens Ciklus Nitro Végpontban",
      "en": "ReAct Agent Loop in Nitro",
      "zh": "Nitro 端点中的 ReAct 智能体循环"
    },
    "summary": {
      "hu": "Többlépéses tool-hívás `maxSteps` korláttal `server/api/agent.post.ts`-ben.",
      "en": "Execute bounded multi-step tool loops inside Nitro with `maxSteps`.",
      "zh": "在 Nitro 中执行带 `maxSteps` 上限的多步工具调用循环。"
    },
    "code": "export default defineEventHandler(async (event) => {\n  const { prompt } = await readValidatedBody(event, PromptSchema.parse);\n  const result = streamText({\n    model: openai(\"gpt-4o-mini\"),\n    maxSteps: 5,\n    prompt,\n    tools: { checkWeather: weatherTool }\n  });\n  return result.toDataStreamResponse();\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "validated",
            "v": "PromptSchema"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Először mindig validáljuk a bejövő promptot Nitro-ban.",
          "en": "Always validate incoming prompts before invoking tools.",
          "zh": "调用工具前务必先校验传入提示词。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "maxSteps",
            "v": "5"
          },
          {
            "k": "tool",
            "v": "checkWeather"
          }
        ],
        "out": [
          "ReAct loop bounded at 5 steps"
        ],
        "explain": {
          "hu": "A lépéskorlát védi a Nitro worker CPU és API keretét.",
          "en": "The step budget protects Nitro worker time and token spend.",
          "zh": "步数上限同时保护 Nitro 运行时与 token 预算。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Edge futási környezetben figyeld a platform timeout-ját is, és válassz gyors modelleket vagy háttér-feladatot.",
      "en": "Watch host timeout limits on Edge presets and enforce per-tool AbortSignal deadlines.",
      "zh": "在边缘部署中需关注平台超时限制，并为每个工具设置 AbortSignal 截止时间。"
    },
    "quiz": {
      "q": {
        "hu": "Miért korlátozzuk a ReAct lépések számát `maxSteps`-szel?",
        "en": "Why bound ReAct iterations with `maxSteps`?",
        "zh": "为何要用 `maxSteps` 限制 ReAct 迭代次数？"
      },
      "opts": [
        {
          "hu": "Elkerüli a végtelen ciklusokat, timeoutokat és túlzott token-költséget",
          "en": "Prevents infinite loops, request timeouts, and runaway token bills",
          "zh": "防止死循环、请求超时与 token 费用失控"
        },
        {
          "hu": "Eltávolítja a JSON-t",
          "en": "Removes JSON",
          "zh": "移除 JSON"
        },
        {
          "hu": "Kikapcsolja a Nitro-t",
          "en": "Disables Nitro",
          "zh": "禁用 Nitro"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A korlátolt iteráció minden autonóm ágens kötelező biztonsági öve.",
        "en": "Bounded loops are mandatory seatbelts for autonomous agents.",
        "zh": "有界循环是自治智能体必备的安全带。"
      }
    }
  },
  {
    "id": "l47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP Szerver Nitro-ban (`server/api/mcp.post.ts`)",
      "en": "MCP Server in Nitro (`server/api/mcp.post.ts`)",
      "zh": "Nitro MCP 服务器 (`server/api/mcp.post.ts`)"
    },
    "summary": {
      "hu": "JSON-RPC 2.0 Model Context Protocol eszközök kiszolgálása Nuxt 4-ből.",
      "en": "Expose JSON-RPC 2.0 MCP tools directly from a Nitro server route.",
      "zh": "直接通过 Nitro 服务端路由暴露 JSON-RPC 2.0 MCP 工具。"
    },
    "code": "// server/api/mcp.post.ts\nexport default defineEventHandler(async (event) => {\n  const { id, method, params } = await readBody(event);\n  if (method === \"tools/list\") {\n    return { jsonrpc: \"2.0\", id, result: { tools: [{ name: \"nuxt_routes\" }] } };\n  }\n  if (method === \"tools/call\" && params?.name === \"nuxt_routes\") {\n    return { jsonrpc: \"2.0\", id, result: { content: [{ type: \"text\", text: \"/, /docs, /api/agent\" }] } };\n  }\n  throw createError({ statusCode: 400, statusMessage: \"Unknown MCP method\" });\n});",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "method",
            "v": "\"tools/list\""
          }
        ],
        "out": [
          "Listed MCP tool: nuxt_routes"
        ],
        "explain": {
          "hu": "A kliens lekéri a rendelkezésre álló eszközök leírását.",
          "en": "MCP clients discover exposed Nuxt tools via `tools/list`.",
          "zh": "MCP 客户端通过 `tools/list` 发现可用的 Nuxt 工具。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "method",
            "v": "\"tools/call\""
          }
        ],
        "out": [
          "Result: \"/, /docs, /api/agent\""
        ],
        "explain": {
          "hu": "Bármely MCP-kompatibilis IDE vagy ágens hívhatja a Nitro végpontodat.",
          "en": "Any MCP-compatible IDE or agent can call your Nitro server.",
          "zh": "任何兼容 MCP 的 IDE 或智能体都可调用该 Nitro 服务。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Adj Bearer token vagy HMAC ellenőrzést a `server/api/mcp.post.ts` elejére, mielőtt nyilvánosan publikálod!",
      "en": "Add Bearer token or HMAC auth to `server/api/mcp.post.ts` before exposing publicly!",
      "zh": "公开发布 `server/api/mcp.post.ts` 前务必添加 Bearer 令牌或 HMAC 鉴权！"
    },
    "quiz": {
      "q": {
        "hu": "Melyik két JSON-RPC metódus az MCP tool-szerver alapja?",
        "en": "Which two JSON-RPC methods form the core of an MCP tool server?",
        "zh": "哪两个 JSON-RPC 方法构成了 MCP 工具服务器的核心？"
      },
      "opts": [
        {
          "hu": "`tools/list` és `tools/call`",
          "en": "`tools/list` and `tools/call`",
          "zh": "`tools/list` 与 `tools/call`"
        },
        {
          "hu": "`get/html` és `post/css`",
          "en": "`get/html` and `post/css`",
          "zh": "`get/html` 与 `post/css`"
        },
        {
          "hu": "`sql/select` és `sql/drop`",
          "en": "`sql/select` and `sql/drop`",
          "zh": "`sql/select` 与 `sql/drop`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `tools/list` hirdeti a sémákat, a `tools/call` futtatja az eszközt.",
        "en": "`tools/list` advertises schemas; `tools/call` executes a tool.",
        "zh": "`tools/list` 声明模式，`tools/call` 执行具体工具。"
      }
    }
  },
  {
    "id": "l48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-Ágenses Orchestráció és SSE Folyamatjelző",
      "en": "Multi-Agent Orchestration with Live SSE",
      "zh": "多智能体编排与实时 SSE 进度流"
    },
    "summary": {
      "hu": "Párhuzamos elemző ágensek és élő Nitro eseménystream Vue-ba.",
      "en": "Fan out specialist agents in parallel and stream progress into Vue.",
      "zh": "并行扇出专家智能体并通过 SSE 向 Vue 实时推送进度。"
    },
    "code": "const [ux, sec] = await Promise.all([\n  runSpecialist(\"vue-ux\", code),\n  runSpecialist(\"nitro-security\", code)\n]);\nawait stream.push(JSON.stringify({ ux, sec, merged: true }));",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "agents",
            "v": "vue-ux + nitro-security"
          }
        ],
        "out": [
          "2 specialist agents running in parallel"
        ],
        "explain": {
          "hu": "Két specializált ágens egyszerre vizsgálja a Vue SFC-t és a Nitro biztonságot.",
          "en": "Two specialists inspect Vue UX and Nitro security concurrently.",
          "zh": "两位专家同时审查 Vue 体验与 Nitro 安全。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "merged",
            "v": "true"
          }
        ],
        "out": [
          "Streamed merged report to Vue dashboard"
        ],
        "explain": {
          "hu": "A Vue dashboard élőben jeleníti meg mindkét ágens eredményét.",
          "en": "The Vue dashboard renders both findings as soon as they settle.",
          "zh": "Vue 仪表盘在各方完成后即刻展示汇总结果。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Használj `Promise.allSettled`-et, ha azt akarod, hogy az egyik ágens hibája se dobja el a másik eredményét!",
      "en": "Use `Promise.allSettled` when partial specialist results remain useful if one agent fails.",
      "zh": "若单个智能体失败时其余结果仍有价值，应使用 `Promise.allSettled`。"
    },
    "quiz": {
      "q": {
        "hu": "Mikor jobb a `Promise.allSettled` a `Promise.all`-nál több-ágenses futtatásnál?",
        "en": "When is `Promise.allSettled` better than `Promise.all` for multi-agent fan-out?",
        "zh": "多智能体并发时何时 `Promise.allSettled` 优于 `Promise.all`？"
      },
      "opts": [
        {
          "hu": "Ha egy al-ágens hibája esetén is meg akarjuk tartani a sikeres ágensek eredményét",
          "en": "When you want to keep successful agent results even if one sub-agent fails",
          "zh": "希望在某个子智能体失败时仍保留其余成功结果"
        },
        {
          "hu": "Ha szekvenciálisan akarunk futni",
          "en": "When running sequentially",
          "zh": "需要串行执行时"
        },
        {
          "hu": "Soha",
          "en": "Never",
          "zh": "从不"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A részleges siker rugalmasabb felhasználói élményt ad.",
        "en": "Graceful partial results create far more resilient agent UIs.",
        "zh": "保留部分成功结果能打造更具韧性的智能体界面。"
      }
    }
  },
  {
    "id": "l49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Compiler-in-the-Loop Öngyógyítás (`nuxi typecheck` + Vitest)",
      "en": "Compiler-in-the-Loop Self-Healing",
      "zh": "编译器闭环自愈（`nuxi typecheck` + Vitest）"
    },
    "summary": {
      "hu": "Vue sablon-típusok és Nitro végpontok automatikus ellenőrzése és javítása.",
      "en": "Verify Vue templates and Nitro routes via `nuxi typecheck && vitest run` in a repair loop.",
      "zh": "在修复循环中通过 `nuxi typecheck && vitest run` 自动验证 Vue 模板与 Nitro 路由。"
    },
    "code": "for (let i = 1; i <= 3; i++) {\n  const res = await execVerify(\"npx nuxi typecheck && npx vitest run\");\n  if (res.ok) return { status: \"green\", attempts: i };\n  await patchWithDiagnostics(res.stderr);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "attempt",
            "v": "1"
          },
          {
            "k": "cmd",
            "v": "nuxi typecheck && vitest run"
          }
        ],
        "out": [
          "vue-tsc flagged unknown prop in Card.vue"
        ],
        "explain": {
          "hu": "A `nuxi typecheck` (`vue-tsc`) a `<template>` blokkon belüli típusokat is ellenőrzi!",
          "en": "`nuxi typecheck` (`vue-tsc`) checks types right inside `<template>`!",
          "zh": "`nuxi typecheck`（`vue-tsc`）连 `<template>` 内部的类型也能精确校验！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "attempt",
            "v": "2"
          },
          {
            "k": "status",
            "v": "\"green\""
          }
        ],
        "out": [
          "PASS: Self-healed template prop mismatch"
        ],
        "explain": {
          "hu": "A sablon-diagnosztika azonnal helyes útra tereli a kódoló ágenst.",
          "en": "Template type diagnostics guide the agent straight to the fix.",
          "zh": "模板类型诊断直接引导智能体精准修复。"
        }
      }
    ],
    "agenticNote": {
      "hu": "A `vue-tsc` template-ellenőrzés a Vue/Nuxt legnagyobb fegyvere az ágens-hallucinációk ellen!",
      "en": "`vue-tsc` template typechecking is Vue/Nuxt's superpower against agent hallucinations!",
      "zh": "`vue-tsc` 模板类型检查是 Vue/Nuxt 防范智能体幻觉的利器！"
    },
    "quiz": {
      "q": {
        "hu": "Mit ellenőriz a `npx nuxi typecheck` a normál `.ts` fájlokon felül?",
        "en": "What does `npx nuxi typecheck` verify beyond plain `.ts` files?",
        "zh": "除了普通 `.ts` 文件，`npx nuxi typecheck` 还会检查什么？"
      },
      "opts": [
        {
          "hu": "A `.vue` fájlok `<template>` kifejezéseit, propjait és a Nuxt auto-import típusokat",
          "en": "`.vue` `<template>` expressions, component props, and Nuxt auto-import types",
          "zh": "`.vue` 文件中的 `<template>` 表达式、组件 props 与 Nuxt 自动导入类型"
        },
        {
          "hu": "Csak a README.md helyesírását",
          "en": "Only README.md spelling",
          "zh": "只检查 README 拼写"
        },
        {
          "hu": "Csak a képek méretét",
          "en": "Only image dimensions",
          "zh": "只检查图片尺寸"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így elkerülhetők a sablonbeli elírt prop- és eseménynevek.",
        "en": "Catches misspelled template props and event payloads before runtime.",
        "zh": "在运行前即可捕获模板中的 prop 与事件拼写错误。"
      }
    }
  },
  {
    "id": "l50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Lokális Vektor RAG Nitro Storage-dzsal",
      "en": "[PRO] Local Vector RAG with Nitro Storage",
      "zh": "[PRO] 基于 Nitro Storage 的本地向量 RAG"
    },
    "summary": {
      "hu": "Dokumentum-chunkok tárolása és gyors koszinusz-visszakeresés Nitro-ban.",
      "en": "Store document vectors in Nitro Storage and rank top matches locally.",
      "zh": "在 Nitro Storage 中存储文档向量并本地执行余弦相似度检索。"
    },
    "code": "export function topMatches(docs: Array<{ id: string; vec: number[] }>, q: number[], k = 3) {\n  return docs\n    .map((d) => ({ id: d.id, score: cosine(d.vec, q) }))\n    .sort((a, b) => b.score - a.score)\n    .slice(0, k);\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "docs",
            "v": "240 chunks"
          },
          {
            "k": "k",
            "v": "3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden chunkhoz kiszámítjuk a koszinusz-hasonlóságot a lekérdezés vektorával.",
          "en": "Score every chunk against the normalized query embedding.",
          "zh": "计算每个文档块与查询向量的余弦相似度。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "top[0]",
            "v": "nitro-caching.md (0.93)"
          }
        ],
        "out": [
          "Returned top 3 grounded citations"
        ],
        "explain": {
          "hu": "A top-K találatok forrás-ID-val együtt kerülnek a prompt kontextusba.",
          "en": "Top-K passages enter the LLM prompt along with source IDs.",
          "zh": "将 Top-K 片段连同来源 ID 一同注入 LLM 上下文。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Cache-eld a kiszámolt dokumentum-vektorokat Nitro `useStorage('rag')`-ban a villámgyors hidegindításért.",
      "en": "Persist precomputed vectors in Nitro `useStorage('rag')` for instant startup.",
      "zh": "将预计算向量持久化到 Nitro `useStorage('rag')` 以实现秒级启动。"
    },
    "quiz": {
      "q": {
        "hu": "Miért érdemes a dokumentum-embeddingeket előre kiszámolni és tárolni?",
        "en": "Why precompute and cache document embeddings rather than embedding on every user query?",
        "zh": "为何应预先计算并缓存文档嵌入向量，而非每次查询都重新生成？"
      },
      "opts": [
        {
          "hu": "Drasztikusan csökkenti a válaszidőt és az embedding API költséget",
          "en": "Dramatically reduces query latency and embedding API costs",
          "zh": "大幅降低检索延迟与嵌入 API 费用"
        },
        {
          "hu": "Mert a vektorok másodpercenként lejárnak",
          "en": "Because vectors expire every second",
          "zh": "因为向量每秒过期"
        },
        {
          "hu": "Mert Vue nem támogatja a tömböket",
          "en": "Because Vue lacks arrays",
          "zh": "因为 Vue 不支持数组"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Csak a bejövő felhasználói kérdést kell lekérdezéskor vektorizálni.",
        "en": "Only the incoming user query needs embedding at request time.",
        "zh": "查询时只需对用户输入本身生成一次向量即可。"
      }
    }
  },
  {
    "id": "l51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Sandboxed Tool Végrehajtás Nitro-ban",
      "en": "[PRO] Sandboxed Tool Execution in Nitro",
      "zh": "[PRO] Nitro 沙箱化工具执行"
    },
    "summary": {
      "hu": "Útvonal-korlátozás, parancs-engedélylista és időkorlát minden MCP eszközre.",
      "en": "Enforce strict path containment, command allowlists, and timeouts on every MCP tool.",
      "zh": "对所有 MCP 工具强制路径边界、命令白名单与超时控制。"
    },
    "code": "const ALLOWED_CMDS = new Set([\"typecheck\", \"test\"]);\n\nexport function validateToolCommand(cmd: string) {\n  if (!ALLOWED_CMDS.has(cmd)) {\n    throw createError({ statusCode: 403, statusMessage: \"Command not allowlisted\" });\n  }\n  return cmd;\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "allowlist",
            "v": "typecheck | test"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Feketelista (denylist) helyett mindig szigorú engedélylistát (allowlist) használj!",
          "en": "Always use a strict allowlist instead of a bypassable denylist!",
          "zh": "始终采用严格白名单而非易被绕过的黑名单！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "input",
            "v": "\"rm -rf /\""
          },
          {
            "k": "status",
            "v": "403 Forbidden"
          }
        ],
        "out": [
          "BLOCKED: Command not allowlisted"
        ],
        "explain": {
          "hu": "A tiltott eszköz-kérés 403-as hibával elakad, mielőtt bármilyen folyamat elindulna.",
          "en": "Disallowed tool invocations fail with 403 before spawning any process.",
          "zh": "未授权命令在启动子进程前即返回 403 拦截。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Soha ne engedj át tetszőleges shell parancsot LLM-ből — képezd le rögzített enum-akciókra!",
      "en": "Never pass raw shell strings from an LLM—map strictly to a fixed enum of safe actions!",
      "zh": "绝不把 LLM 生成的原始 Shell 字符串直接执行，应映射为固定安全枚举动作！"
    },
    "quiz": {
      "q": {
        "hu": "Miért jobb az allowlist (engedélylista) a denylist (tiltólista) helyett ágens tooloknál?",
        "en": "Why is an allowlist safer than a denylist for agent tools?",
        "zh": "为何智能体工具中白名单比黑名单更安全？"
      },
      "opts": [
        {
          "hu": "Minden ismeretlen vagy trükkös parancs alapértelmezetten tiltva van",
          "en": "Every unknown or obfuscated command is rejected by default",
          "zh": "所有未知或混淆命令默认全部拒绝"
        },
        {
          "hu": "Mert rövidebb a JSON",
          "en": "Because JSON is shorter",
          "zh": "因为 JSON 更短"
        },
        {
          "hu": "Mert nem kell jogosultság",
          "en": "Because auth is skipped",
          "zh": "无需鉴权"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A zero-trust biztonság alapja a „deny by default” elv.",
        "en": "Zero-trust security rests on deny-by-default rules.",
        "zh": "零信任安全的基石正是“默认拒绝”原则。"
      }
    }
  },
  {
    "id": "l52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Nuxt Layers: Több-Márkás Design Rendszer",
      "en": "[PRO] Nuxt Layers for Multi-Brand Apps",
      "zh": "[PRO] 使用 Nuxt Layers 构建多品牌架构"
    },
    "summary": {
      "hu": "Közös Vue komponensek, Nitro MCP végpontok és tokenek öröklése `extends`-szel.",
      "en": "Share Vue UI kits, composables, and Nitro APIs across apps with Nuxt Layers.",
      "zh": "通过 Nuxt Layers 在多个应用间共享组件库、组合函数与 Nitro 接口。"
    },
    "code": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  extends: [\"@ngd/academy-core-layer\"],\n  app: { head: { title: \"Vue & Nuxt Academy\" } }\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "layer",
            "v": "@ngd/academy-core-layer"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen `extends` sorral öröklődnek a komponensek, composable-ök és szerver végpontok.",
          "en": "One `extends` line inherits components, composables, and Nitro handlers.",
          "zh": "一行 `extends` 即可继承整套组件、组合函数与 Nitro 接口。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "override",
            "v": "brand title + palette"
          }
        ],
        "out": [
          "Merged core layer with brand overrides"
        ],
        "explain": {
          "hu": "Bármely fájl felülírható lokálisan a gyermek projektben anélkül, hogy fork-olnánk a magot.",
          "en": "Child apps override only what differs without forking the core.",
          "zh": "子应用仅需覆盖差异文件，无需分叉核心代码库。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Több termékből álló SaaS portfóliónál (pl. 23 akadémia) a Nuxt Layers töredékére csökkenti a karbantartást.",
      "en": "For multi-product portfolios, Nuxt Layers slash maintenance cost across every app.",
      "zh": "在多产品矩阵中，Nuxt Layers 可成倍降低维护成本。"
    },
    "quiz": {
      "q": {
        "hu": "Mire való a Nuxt `extends` (Layers) mechanizmus?",
        "en": "What does Nuxt's `extends` (Layers) feature enable?",
        "zh": "Nuxt 的 `extends`（Layers）机制能实现什么？"
      },
      "opts": [
        {
          "hu": "Teljes Nuxt alkalmazás-rétegek (komponensek, Nitro API, config) újrafelhasználására és felülírására",
          "en": "Inheriting and selectively overriding full Nuxt layers (UI, composables, Nitro routes)",
          "zh": "继承并按需覆盖完整的 Nuxt 应用层（组件、组合函数、Nitro 路由）"
        },
        {
          "hu": "Csak CSS osztályok másolására",
          "en": "Only copying CSS classes",
          "zh": "仅复制 CSS 类"
        },
        {
          "hu": "Adatbázis migrálásra",
          "en": "Database migrations only",
          "zh": "仅用于数据库迁移"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ideális fehér-címkés (white-label) és multi-academy platformokhoz.",
        "en": "Ideal for white-label SaaS and multi-academy platforms.",
        "zh": "非常适合白标 SaaS 与多学院平台。"
      }
    }
  },
  {
    "id": "l53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Stripe Checkout + Nitro Webhook Jogosultság",
      "en": "[PRO] Stripe Checkout & Nitro Webhooks",
      "zh": "[PRO] Stripe 结账与 Nitro Webhook 权益同步"
    },
    "summary": {
      "hu": "Nyers request body (`readRawBody`) HMAC ellenőrzése Nitro-ban.",
      "en": "Verify Stripe HMAC signatures safely using Nitro's `readRawBody`.",
      "zh": "在 Nitro 中使用 `readRawBody` 安全校验 Stripe HMAC 签名。"
    },
    "code": "// server/api/stripe-webhook.post.ts\nexport default defineEventHandler(async (event) => {\n  const raw = await readRawBody(event, \"utf8\");\n  const sig = getHeader(event, \"stripe-signature\") ?? \"\";\n  const stripeEvent = stripe.webhooks.constructEvent(raw!, sig, useRuntimeConfig().stripeWebhookSecret);\n  if (stripeEvent.type === \"checkout.session.completed\") {\n    await activateProPlan(stripeEvent.data.object.id);\n  }\n  return { received: true };\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "raw",
            "v": "exact UTF-8 payload"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Nitro `readRawBody` megőrzi a pontos bájtokat a kriptográfiai aláíráshoz.",
          "en": "Nitro's `readRawBody` preserves exact bytes for HMAC verification.",
          "zh": "Nitro 的 `readRawBody` 保留原始字节以通过 HMAC 验签。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "event",
            "v": "checkout.session.completed"
          }
        ],
        "out": [
          "Pro entitlement activated cleanly"
        ],
        "explain": {
          "hu": "A jogosultság-aktiválás kizárólag ellenőrzött szerver-webhook alapján történik.",
          "en": "Entitlements activate strictly from verified server webhooks.",
          "zh": "权益仅根据验签通过的服务端 Webhook 激活。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden fizetős Nuxt SaaS-ban tárold az esemény ID-t (`stripeEvent.id`) a duplikált kézbesítések kiszűrésére.",
      "en": "Store processed `stripeEvent.id` values to keep webhook activation strictly idempotent.",
      "zh": "持久化已处理的 `stripeEvent.id` 以保证 Webhook 激活严格幂等。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik Nitro segédfüggvény kell a Stripe webhook aláírás-ellenőrzéséhez?",
        "en": "Which Nitro helper must be used to verify a Stripe webhook signature?",
        "zh": "校验 Stripe Webhook 签名必须使用哪个 Nitro 辅助函数？"
      },
      "opts": [
        {
          "hu": "`readRawBody(event)`",
          "en": "`readRawBody(event)`",
          "zh": "`readRawBody(event)`"
        },
        {
          "hu": "`readBody(event)`",
          "en": "`readBody(event)`",
          "zh": "`readBody(event)`"
        },
        {
          "hu": "`useFetch(event)`",
          "en": "`useFetch(event)`",
          "zh": "`useFetch(event)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `readBody` újra-parszolná a JSON-t, ami elrontaná az aláírás hash-ét.",
        "en": "`readBody` parses JSON and loses the exact bytes needed for HMAC.",
        "zh": "`readBody` 会解析 JSON，破坏 HMAC 所需的原始字节流。"
      }
    }
  },
  {
    "id": "l54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Vue/Nuxt Repo Auditor",
      "en": "[PRO] Capstone: Autonomous Vue/Nuxt Repo Auditor",
      "zh": "[PRO] 终极实战：自治 Vue/Nuxt 代码库审计器"
    },
    "summary": {
      "hu": "Komplett Nitro MCP + `vue-tsc` + Vitest + SSE élő jelentéskészítő rendszer.",
      "en": "Combine Nitro MCP, `vue-tsc`, Vitest, and live SSE streaming into an Autonomous Repo Auditor.",
      "zh": "融合 Nitro MCP、`vue-tsc`、Vitest 与实时 SSE 构建自治代码库审计系统。"
    },
    "code": "export async function auditNuxtProject(root: string) {\n  const safeRoot = assertSafeWorkspace(root);\n  const sfcFindings = await reviewVueFiles(safeRoot);\n  const typeCheck = await runAllowed(\"typecheck\", safeRoot);\n  const tests = await runAllowed(\"test\", safeRoot);\n  return { safeRoot, sfcFindings, green: typeCheck.ok && tests.ok };\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "sandbox",
            "v": "verified"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A zero-trust sandbox ellenőrzi a célkönyvtárat a munkaterületen belül.",
          "en": "Zero-trust path checks lock the auditor inside the workspace.",
          "zh": "零信任路径校验将审计器锁定在工作区内部。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "vue-tsc",
            "v": "PASS"
          },
          {
            "k": "vitest",
            "v": "PASS"
          }
        ],
        "out": [
          "Deterministic typecheck + unit tests green"
        ],
        "explain": {
          "hu": "A strukturált LLM észrevételek mellett determinisztikus `vue-tsc` és Vitest bizonyíték készül.",
          "en": "AI reviews pair with deterministic `vue-tsc` and Vitest verification.",
          "zh": "将 AI 审查发现与确定性 `vue-tsc` 和 Vitest 验证相结合。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "green",
            "v": "true"
          }
        ],
        "out": [
          "Autonomous Nuxt Repo Audit complete!"
        ],
        "explain": {
          "hu": "A teljes jelentés valós időben jelenik meg a Vue 3.5 dashboardon.",
          "en": "The complete report streams live into the Vue 3.5 dashboard.",
          "zh": "完整报告实时流式呈现于 Vue 3.5 仪表盘。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Teljesítetted a Vue 3.5 + Nuxt 4 + Nitro + MCP + Zero-Trust pályát — készen állsz éles ágens-alkalmazásokra!",
      "en": "You completed Vue 3.5 + Nuxt 4 + Nitro + MCP + Zero-Trust—ready for production agentic engineering!",
      "zh": "你已通关 Vue 3.5 + Nuxt 4 + Nitro + MCP 与零信任架构，具备生产级智能体工程能力！"
    },
    "quiz": {
      "q": {
        "hu": "Melyik 3 réteg adja az Autonóm Vue/Nuxt Repo Auditor megbízhatóságát?",
        "en": "Which 3 layers make the Autonomous Vue/Nuxt Repo Auditor trustworthy?",
        "zh": "哪三层共同保障自治 Vue/Nuxt 代码库审计器的可靠性？"
      },
      "opts": [
        {
          "hu": "Zero-Trust sandbox + Zod strukturált audit + determinisztikus `nuxi typecheck && vitest`",
          "en": "Zero-Trust sandbox + Zod structured audit + deterministic `nuxi typecheck && vitest`",
          "zh": "零信任沙箱 + Zod 结构化审查 + 确定性 `nuxi typecheck && vitest`"
        },
        {
          "hu": "Csak szabad szöveges prompt",
          "en": "Free-text prompting alone",
          "zh": "仅自由文本提示"
        },
        {
          "hu": "Kliensoldali `eval`",
          "en": "Client-side `eval`",
          "zh": "客户端 `eval`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A géppel ellenőrzött típus- és teszt-kapuk kiszűrik a modell-tévedéseket.",
        "en": "Machine-verified type and test gates catch model mistakes reliably.",
        "zh": "机器验证的类型与测试门禁可可靠拦截模型错误。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
