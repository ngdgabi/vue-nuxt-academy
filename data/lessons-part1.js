window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "l01",
    "num": 1,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "Vue 3.5 SFC és `<script setup lang=\"ts\">`",
      "en": "Vue 3.5 SFC & `<script setup>`",
      "zh": "Vue 3.5 单文件组件与 `<script setup>`"
    },
    "summary": {
      "hu": "Egyfájlos komponensek minimális boilerplate kóddal és teljes TypeScript támogatással.",
      "en": "Author clean Single-File Components with zero boilerplate and full TypeScript inference.",
      "zh": "以零样板代码和完整 TypeScript 类型推断编写单文件组件。"
    },
    "code": "<script setup lang=\"ts\">\nconst framework = \"Vue 3.5\";\nconst ready = true;\n</script>\n\n<template>\n  <span :data-ready=\"ready\">{{ framework }} Online</span>\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "framework",
            "v": "\"Vue 3.5\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `<script setup>` felső szintű változói automatikusan elérhetők a `<template>`-ben.",
          "en": "Top-level bindings in `<script setup>` expose automatically to `<template>`.",
          "zh": "`<script setup>` 中的顶层变量会自动暴露给 `<template>`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "DOM",
            "v": "<span data-ready=\"true\">Vue 3.5 Online</span>"
          }
        ],
        "out": [
          "Rendered: \"Vue 3.5 Online\""
        ],
        "explain": {
          "hu": "A `:data-ready` kötés (v-bind) reaktívan frissíti a DOM attribútumot.",
          "en": "The `:data-ready` shorthand reactively binds the DOM attribute.",
          "zh": "`:data-ready` 简写绑定响应式 DOM 属性。"
        }
      }
    ],
    "agenticNote": {
      "hu": "A `<script setup lang=\"ts\">` egyetlen blokkban tartja a logikát és a típust, így a kódoló ágensek kevesebb hibával szerkesztik.",
      "en": "Keeping logic and types in `<script setup lang=\"ts\">` cuts coding-agent syntax errors dramatically.",
      "zh": "将逻辑与类型集中在 `<script setup lang=\"ts\">` 中可大幅减少编程智能体的语法错误。"
    },
    "quiz": {
      "q": {
        "hu": "Miért preferáljuk a `<script setup>` szintaxist Vue 3.5-ben?",
        "en": "Why is `<script setup>` preferred in Vue 3.5?",
        "zh": "为什么 Vue 3.5 推荐使用 `<script setup>`？"
      },
      "opts": [
        {
          "hu": "Kevesebb boilerplate, jobb futásidejű teljesítmény és jobb TypeScript következtetés",
          "en": "Less boilerplate, faster runtime codegen, and superior TypeScript inference",
          "zh": "更少样板代码、更优编译性能与更强 TypeScript 推断"
        },
        {
          "hu": "Mert kikapcsolja a reaktivitást",
          "en": "Because it disables reactivity",
          "zh": "因为它禁用了响应式"
        },
        {
          "hu": "Csak CSS fájlokban működik",
          "en": "It only works in CSS files",
          "zh": "它仅用于 CSS 文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Vue fordító optimalizált render függvényt generál a `<script setup>` blokkból.",
        "en": "The Vue compiler lowers `<script setup>` into an optimized render function.",
        "zh": "Vue 编译器会将 `<script setup>` 编译为高度优化的渲染函数。"
      }
    }
  },
  {
    "id": "l02",
    "num": 2,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "Típusos `defineProps` és Alapérték Destrukturálás",
      "en": "Typed defineProps & Reactive Destructure",
      "zh": "类型化 defineProps 与响应式解构"
    },
    "summary": {
      "hu": "Vue 3.5-ben a destrukturált props alapértékei megőrzik a reaktivitást!",
      "en": "Vue 3.5 reactive props destructure keeps default values clean and reactive.",
      "zh": "Vue 3.5 响应式 props 解构让默认值简洁且保持响应性。"
    },
    "code": "<script setup lang=\"ts\">\nconst { label, tone = \"emerald\" } = defineProps<{\n  label: string;\n  tone?: \"emerald\" | \"amber\";\n}>();\n</script>\n\n<template>\n  <button :class=\"tone\">{{ label }}</button>\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "label",
            "v": "\"Deploy\""
          },
          {
            "k": "tone",
            "v": "\"emerald\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Vue 3.5-ben a fordító automatikusan `props.tone`-ra fordítja a destrukturált változót.",
          "en": "Vue 3.5 compiles destructured props back into reactive property reads.",
          "zh": "Vue 3.5 编译器会自动将解构的 props 转为响应式属性读取。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "button.class",
            "v": "\"emerald\""
          }
        ],
        "out": [
          "Rendered: <button class=\"emerald\">Deploy</button>"
        ],
        "explain": {
          "hu": "Nincs szükség bonyolult `withDefaults()` makróra többé.",
          "en": "No `withDefaults()` wrapper boilerplate is needed anymore.",
          "zh": "不再需要繁琐的 `withDefaults()` 宏包裹。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Írd bele az `AGENTS.md`-be, hogy Vue 3.5 projektnél használjon natív destrukturálást `withDefaults` helyett.",
      "en": "Add a rule in `AGENTS.md` to use Vue 3.5 reactive props destructuring over legacy `withDefaults`.",
      "zh": "在 `AGENTS.md` 中约定 Vue 3.5 项目优先使用原生解构而非旧版 `withDefaults`。"
    },
    "quiz": {
      "q": {
        "hu": "Mi az újítás a Vue 3.5 `defineProps` destrukturálásában?",
        "en": "What is new about `defineProps` destructuring in Vue 3.5?",
        "zh": "Vue 3.5 中 `defineProps` 解构有什么新特性？"
      },
      "opts": [
        {
          "hu": "A destrukturált változók és JS alapértékeik reaktívak maradnak",
          "en": "Destructured variables and JS default values remain reactive",
          "zh": "解构后的变量与 JS 默认值均保持响应式"
        },
        {
          "hu": "Elvesztik a reaktivitást",
          "en": "They lose reactivity completely",
          "zh": "完全失去响应性"
        },
        {
          "hu": "Csak Options API-ban létezik",
          "en": "Only exists in Options API",
          "zh": "仅在 Options API 中存在"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A fordító átírja őket reaktív olvasásokká.",
        "en": "The SFC compiler transforms them into reactive reads under the hood.",
        "zh": "SFC 编译器在底层将其转换为响应式读取。"
      }
    }
  },
  {
    "id": "l03",
    "num": 3,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "Típusos `defineEmits` és Esemény-szerződések",
      "en": "Typed defineEmits & Event Contracts",
      "zh": "类型化 defineEmits 与事件契约"
    },
    "summary": {
      "hu": "Gyermek -> szülő kommunikáció szigorú payload típusokkal.",
      "en": "Emit strongly typed events from child components to parents.",
      "zh": "从子组件向父组件派发强类型事件。"
    },
    "code": "<script setup lang=\"ts\">\nconst emit = defineEmits<{\n  approve: [taskId: string];\n  cancel: [];\n}>();\n</script>\n\n<template>\n  <button @click=\"emit('approve', 'T-42')\">Approve</button>\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "events",
            "v": "approve(string) | cancel()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A tuple szintaxis pontosan előírja az egyes események paramétereit.",
          "en": "Tuple syntax strictly checks every emitted argument type.",
          "zh": "元组语法严格校验每个派发事件的参数类型。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "emitted",
            "v": "approve('T-42')"
          }
        ],
        "out": [
          "Event emitted: approve('T-42')"
        ],
        "explain": {
          "hu": "A szülő `@approve=\"onApprove\"` hallgatója típustisztán kapja a `taskId`-t.",
          "en": "Parent `@approve` handlers receive typed `taskId` automatically.",
          "zh": "父组件 `@approve` 处理器自动获得强类型 `taskId`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens jóváhagyó kártyáknál a típusos `emit('approve', id)` megelőzi a hibás eseményneveket.",
      "en": "Typed emits prevent silent event-name typos in agent approval cards.",
      "zh": "强类型事件派发可杜绝智能体审批卡片中的事件名拼写错误。"
    },
    "quiz": {
      "q": {
        "hu": "Hogyan küld eseményt egy `<script setup>` komponens a szülőjének?",
        "en": "How does a `<script setup>` component send an event to its parent?",
        "zh": "`<script setup>` 组件如何向父组件发送事件？"
      },
      "opts": [
        {
          "hu": "`defineEmits` által visszaadott `emit()` függvénnyel",
          "en": "Using the `emit()` function returned by `defineEmits`",
          "zh": "调用 `defineEmits` 返回的 `emit()` 函数"
        },
        {
          "hu": "Közvetlenül a prop mutálásával",
          "en": "By mutating props directly",
          "zh": "直接修改 props"
        },
        {
          "hu": "`window.alert` segítségével",
          "en": "Using `window.alert`",
          "zh": "使用 `window.alert`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A egyirányú adatfolyam (props down, events up) tisztán tartható `defineEmits`-szel.",
        "en": "One-way data flow (props down, events up) stays clean via `defineEmits`.",
        "zh": "通过 `defineEmits` 保持清晰的单向数据流（props 向下，事件向上）。"
      }
    }
  },
  {
    "id": "l04",
    "num": 4,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "`defineModel` Kétirányú Kötéshez",
      "en": "Two-Way Binding with defineModel",
      "zh": "使用 defineModel 实现双向绑定"
    },
    "summary": {
      "hu": "Egysoros `v-model` implementáció Vue 3.5-ben.",
      "en": "Implement clean `v-model` bindings in one line with `defineModel`.",
      "zh": "在 Vue 3.5 中用一行 `defineModel` 实现干净的 `v-model`。"
    },
    "code": "<script setup lang=\"ts\">\nconst query = defineModel<string>({ default: \"\" });\n</script>\n\n<template>\n  <input v-model=\"query\" placeholder=\"Search lessons...\" />\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "query.value",
            "v": "\"nitro\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `defineModel` automatikusan deklarálja a `modelValue` propot és az `update:modelValue` eseményt.",
          "en": "`defineModel` automatically declares the prop and update emit under the hood.",
          "zh": "`defineModel` 在底层自动声明 `modelValue` prop 与 `update:modelValue` 事件。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "synced",
            "v": "parent <-> child"
          }
        ],
        "out": [
          "v-model synchronized: 'nitro'"
        ],
        "explain": {
          "hu": "Több nevesített modell is használható (`defineModel('open')`).",
          "en": "Named models like `defineModel('open')` work identically.",
          "zh": "同样支持具名模型如 `defineModel('open')`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Prompt-szerkesztő és szűrő komponensek felére rövidülnek a `defineModel()` használatával.",
      "en": "`defineModel()` cuts prompt-editor and filter input boilerplate in half.",
      "zh": "`defineModel()` 可将提示词输入框与筛选组件的样板代码减半。"
    },
    "quiz": {
      "q": {
        "hu": "Mit vált ki a Vue 3.4+/3.5 `defineModel()` makró?",
        "en": "What boilerplate does Vue's `defineModel()` macro replace?",
        "zh": "Vue 的 `defineModel()` 宏替代了哪些样板代码？"
      },
      "opts": [
        {
          "hu": "A kézi `modelValue` prop + `update:modelValue` emit deklarációt",
          "en": "Manual `modelValue` prop + `update:modelValue` emit wiring",
          "zh": "手动声明 `modelValue` prop 和 `update:modelValue` 事件"
        },
        {
          "hu": "A routert",
          "en": "Vue Router",
          "zh": "Vue Router"
        },
        {
          "hu": "A CSS stílusokat",
          "en": "CSS stylesheets",
          "zh": "CSS 样式表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tisztább, kevesebb hibalehetőséggel járó kétirányú szinkronizációt ad.",
        "en": "It produces concise, bug-free two-way bindings.",
        "zh": "它提供更简洁且不易出错的双向绑定。"
      }
    }
  },
  {
    "id": "l05",
    "num": 5,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "`v-if`, `v-show` és `v-for` Stabil `:key`-jel",
      "en": "v-if, v-show & v-for with Stable :key",
      "zh": "v-if、v-show 与稳定 :key 的 v-for"
    },
    "summary": {
      "hu": "Mikor válassz DOM-eltávolítást (`v-if`) és mikor CSS elrejtést (`v-show`).",
      "en": "Choose between DOM teardown (`v-if`) and CSS toggling (`v-show`), plus keyed lists.",
      "zh": "合理选择 DOM 销毁（`v-if`）与 CSS 切换（`v-show`），并维护稳定 `:key`。"
    },
    "code": "<template>\n  <ul>\n    <li v-for=\"step in steps\" :key=\"step.id\">\n      <span v-if=\"step.done\">✓</span>\n      {{ step.title }}\n    </li>\n  </ul>\n</template>",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "steps.length",
            "v": "3"
          },
          {
            "k": "key",
            "v": "step.id"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A stabil `:key` segíti a Vue diff algoritmusát az elemek pontos újrahasznosításában.",
          "en": "A stable `:key` helps Vue's patcher reuse DOM nodes accurately.",
          "zh": "稳定的 `:key` 帮助 Vue 的 diff 算法准确复用 DOM 节点。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "step.done",
            "v": "true"
          }
        ],
        "out": [
          "Rendered ✓ alongside completed step"
        ],
        "explain": {
          "hu": "Soha ne tedd ugyanarra az elemre a `v-if`-et és a `v-for`-t — használj `<template v-for>` vagy `computed` szűrést!",
          "en": "Never put `v-if` and `v-for` on the same element—filter in a `computed` instead!",
          "zh": "切勿在同一元素上混用 `v-if` 与 `v-for`，应改用 `computed` 预先过滤！"
        }
      }
    ],
    "agenticNote": {
      "hu": "A Vue linter figyelmeztet a közös `v-if`/`v-for`-ra — add hozzá a `nuxi typecheck` + ESLint ágens-kapuhoz.",
      "en": "Enforce Vue ESLint rules so coding agents never mix `v-if` and `v-for` on one node.",
      "zh": "通过 Vue ESLint 规则确保编程智能体不会在同一节点混用 `v-if` 与 `v-for`。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a fő különbség `v-if` és `v-show` között?",
        "en": "What is the key difference between `v-if` and `v-show`?",
        "zh": "`v-if` 与 `v-show` 的核心区别是什么？"
      },
      "opts": [
        {
          "hu": "A `v-if` valóban létrehozza/törli a DOM-elemet, a `v-show` csak `display: none`-t állít",
          "en": "`v-if` mounts/unmounts DOM nodes; `v-show` toggles CSS `display: none`",
          "zh": "`v-if` 真实挂载/销毁 DOM，`v-show` 仅切换 `display: none`"
        },
        {
          "hu": "A `v-show` szerveren nem létezik",
          "en": "`v-show` doesn't exist in SSR",
          "zh": "`v-show` 不支持 SSR"
        },
        {
          "hu": "Teljesen azonosak",
          "en": "They are identical",
          "zh": "完全相同"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Gyakori váltáshoz `v-show`, ritka/nehéz komponenshez `v-if` ajánlott.",
        "en": "Use `v-show` for frequent toggles and `v-if` for rare or heavy branches.",
        "zh": "频繁切换用 `v-show`，条件较少变动或重型组件用 `v-if`。"
      }
    }
  },
  {
    "id": "l06",
    "num": 6,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "Slotok, Nevesített Slotok és Scoped Slots",
      "en": "Slots, Named Slots & Scoped Slots",
      "zh": "插槽、具名插槽与作用域插槽"
    },
    "summary": {
      "hu": "Újrafelhasználható táblázat- és kártya-komponensek adat-visszaadással.",
      "en": "Compose flexible layouts and pass child data back via scoped slots.",
      "zh": "通过具名与作用域插槽实现高复用布局并回传子组件数据。"
    },
    "code": "<template>\n  <section class=\"card\">\n    <header><slot name=\"header\" /></header>\n    <div v-for=\"item in items\" :key=\"item.id\">\n      <slot :item=\"item\" />\n    </div>\n  </section>\n</template>",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "slot",
            "v": "#header"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A nevesített slot elkülöníti a fejlécet a tartalomtól.",
          "en": "Named slots separate chrome regions cleanly.",
          "zh": "具名插槽将头部与主体区域清晰分离。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "scopedProp",
            "v": "item"
          }
        ],
        "out": [
          "Parent renders custom row via v-slot='{ item }'"
        ],
        "explain": {
          "hu": "A scoped slot lehetővé teszi, hogy a szülő döntsön a sor kinézetéről.",
          "en": "Scoped slots let the parent customize how each item renders.",
          "zh": "作用域插槽允许父组件自定义每一项的渲染方式。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens eredmény-listáknál scoped slottal cserélheted ki a kártya kinézetét anélkül, hogy az adatkezelő komponenst átírnád.",
      "en": "Scoped slots let you theme agent result lists without rewriting data-fetching components.",
      "zh": "作用域插槽可在不修改数据组件的前提下自由定制智能体结果卡片。"
    },
    "quiz": {
      "q": {
        "hu": "Mire jó egy Scoped Slot Vue-ban?",
        "en": "What does a Scoped Slot enable in Vue?",
        "zh": "Vue 中的作用域插槽有什么作用？"
      },
      "opts": [
        {
          "hu": "A gyermek komponens adatokat adhat át a szülő által definiált slot sablonnak",
          "en": "The child component passes data up into the parent's slot template",
          "zh": "子组件可向父组件定义的插槽模板回传数据"
        },
        {
          "hu": "CSS változók titkosítására",
          "en": "Encrypting CSS variables",
          "zh": "加密 CSS 变量"
        },
        {
          "hu": "HTTP kérések küldésére",
          "en": "Sending HTTP requests",
          "zh": "发送 HTTP 请求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a Vue egyik legerősebb kompozíciós eszköze.",
        "en": "It is one of Vue's strongest composition primitives.",
        "zh": "这是 Vue 最强大的组件组合原语之一。"
      }
    }
  },
  {
    "id": "l07",
    "num": 7,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "`useTemplateRef` Vue 3.5-ben",
      "en": "useTemplateRef in Vue 3.5",
      "zh": "Vue 3.5 的 useTemplateRef"
    },
    "summary": {
      "hu": "Dedikált, egyértelmű DOM-elem referencia `<script setup>`-ban.",
      "en": "Reference DOM nodes explicitly with Vue 3.5's `useTemplateRef`.",
      "zh": "在 Vue 3.5 中使用 `useTemplateRef` 显式引用 DOM 元素。"
    },
    "code": "<script setup lang=\"ts\">\nimport { onMounted, useTemplateRef } from \"vue\";\n\nconst inputEl = useTemplateRef<HTMLInputElement>(\"prompt-input\");\nonMounted(() => inputEl.value?.focus());\n</script>\n\n<template>\n  <input ref=\"prompt-input\" />\n</template>",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "refKey",
            "v": "\"prompt-input\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `useTemplateRef` szétválasztja a sablonbeli `ref` nevet és a JS változónevet.",
          "en": "`useTemplateRef` decouples the template `ref` string from variable names.",
          "zh": "`useTemplateRef` 解耦了模板 `ref` 字符串与变量命名。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "mounted",
            "v": "true"
          },
          {
            "k": "focused",
            "v": "prompt-input"
          }
        ],
        "out": [
          "DOM input focused on mount"
        ],
        "explain": {
          "hu": "Az `onMounted` garantálja, hogy a DOM-elem már létezik böngészőben.",
          "en": "`onMounted` guarantees the DOM node exists on the client.",
          "zh": "`onMounted` 确保 DOM 节点已在浏览器中挂载。"
        }
      }
    ],
    "agenticNote": {
      "hu": "SSR-kompatibilis Nuxt 4 komponensekben DOM-manipulációt mindig `onMounted` blokkba tegyél.",
      "en": "In Nuxt 4 SSR, keep direct DOM calls strictly inside `onMounted`.",
      "zh": "在 Nuxt 4 SSR 中，直接操作 DOM 必须放在 `onMounted` 内。"
    },
    "quiz": {
      "q": {
        "hu": "Miért hasznos a Vue 3.5 `useTemplateRef('name')` a régi `ref(null)` helyett?",
        "en": "Why is Vue 3.5's `useTemplateRef('name')` cleaner than legacy `ref(null)`?",
        "zh": "为何 Vue 3.5 的 `useTemplateRef('name')` 比旧版 `ref(null)` 更清晰？"
      },
      "opts": [
        {
          "hu": "Egyértelműen jelzi, hogy DOM/komponens ref-ről van szó, nem sima reaktív adatról",
          "en": "It explicitly distinguishes template refs from reactive state refs",
          "zh": "明确区分模板引用与普通响应式数据 ref"
        },
        {
          "hu": "Mert szerveroldalon is fókuszál",
          "en": "It focuses inputs on the server",
          "zh": "它能在服务端聚焦"
        },
        {
          "hu": "Mert nem kell `<template>`",
          "en": "It removes `<template>`",
          "zh": "无需 `<template>`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Csökkenti az elnevezési ütközéseket és javítja a TypeScript IDE támogatást.",
        "en": "It avoids naming collisions and improves IDE type inference.",
        "zh": "减少命名冲突并提升 IDE 类型推断。"
      }
    }
  },
  {
    "id": "l08",
    "num": 8,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "`<Teleport>` és `<Transition>` Modálokhoz",
      "en": "Teleport & Transition for Modals",
      "zh": "使用 Teleport 与 Transition 构建弹窗"
    },
    "summary": {
      "hu": "Modális ablakok renderelése közvetlenül `body`-ba, z-index csapdák nélkül.",
      "en": "Render modals cleanly at `body` level with smooth CSS transitions.",
      "zh": "将弹窗传送至 `body` 顶层并配合平滑 CSS 过渡。"
    },
    "code": "<template>\n  <Teleport to=\"body\">\n    <Transition name=\"fade\">\n      <div v-if=\"open\" class=\"modal-backdrop\" role=\"dialog\" aria-modal=\"true\">\n        <slot />\n      </div>\n    </Transition>\n  </Teleport>\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "target",
            "v": "document.body"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `<Teleport to=\"body\">` kiszabadítja a modált az `overflow: hidden` szülőkből.",
          "en": "`<Teleport to=\"body\">` escapes parent `overflow: hidden` stacking contexts.",
          "zh": "`<Teleport to=\"body\">` 摆脱父级 `overflow: hidden` 与层叠上下文限制。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "open",
            "v": "true"
          },
          {
            "k": "role",
            "v": "\"dialog\""
          }
        ],
        "out": [
          "Modal mounted cleanly under <body>"
        ],
        "explain": {
          "hu": "A logikai komponens-hierarchia (props, provide/inject) változatlan marad!",
          "en": "Logical component hierarchy (props, inject) remains intact!",
          "zh": "逻辑组件层级（props、provide/inject）依然完整保留！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Az ágens eszköz-engedélyező dialógusoknál a Teleport biztosítja, hogy a jóváhagyó ablak mindig legfelül legyen.",
      "en": "Use `<Teleport>` for agent approval modals so they never clip behind sidebars.",
      "zh": "用 `<Teleport>` 渲染智能体审批弹窗，防止被侧边栏裁剪。"
    },
    "quiz": {
      "q": {
        "hu": "Milyen CSS problémát old meg a `<Teleport to=\"body\">`?",
        "en": "What layout bug does `<Teleport to=\"body\">` solve?",
        "zh": "`<Teleport to=\"body\">` 解决了什么布局难题？"
      },
      "opts": [
        {
          "hu": "A szülő konténer `overflow: hidden` és `z-index` levágását modáloknál",
          "en": "Parent `overflow: hidden` and `z-index` clipping on modals/tooltips",
          "zh": "父容器 `overflow: hidden` 与 `z-index` 对弹窗的裁剪"
        },
        {
          "hu": "Az adatbázis lassúságát",
          "en": "Slow SQL queries",
          "zh": "SQL 查询慢"
        },
        {
          "hu": "A JSON parszolást",
          "en": "JSON parsing",
          "zh": "JSON 解析"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A DOM pozíció áthelyeződik, miközben a Vue komponensfa ép marad.",
        "en": "DOM placement moves to `body` while Vue's logical tree stays intact.",
        "zh": "DOM 位置移至 `body`，同时 Vue 逻辑树保持完整。"
      }
    }
  },
  {
    "id": "l09",
    "num": 9,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "`provide` és `inject` Típusos `InjectionKey`-vel",
      "en": "Typed provide & inject with InjectionKey",
      "zh": "使用 InjectionKey 实现类型安全的依赖注入"
    },
    "summary": {
      "hu": "Függőség-injektálás mély komponensfákban `Symbol` kulcsokkal.",
      "en": "Share scoped dependencies deeply using typed `InjectionKey` symbols.",
      "zh": "使用带类型的 `InjectionKey` 在深层组件树中安全注入依赖。"
    },
    "code": "import type { InjectionKey, Ref } from \"vue\";\nimport { inject, provide } from \"vue\";\n\nexport const ThemeKey: InjectionKey<Ref<\"dark\" | \"light\">> = Symbol(\"theme\");\n\n// Parent: provide(ThemeKey, themeRef)\n// Child:\nconst theme = inject(ThemeKey);",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "key",
            "v": "Symbol(\"theme\")"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `InjectionKey<T>` összeköti a `Symbol`-t a pontos TypeScript típussal.",
          "en": "`InjectionKey<T>` binds a unique symbol to an exact TypeScript type.",
          "zh": "`InjectionKey<T>` 将唯一 Symbol 与精确 TypeScript 类型绑定。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "theme",
            "v": "Ref<\"dark\" | \"light\"> | undefined"
          }
        ],
        "out": [
          "Injected typed theme ref"
        ],
        "explain": {
          "hu": "A `Symbol` garantálja, hogy pluginok és komponensek kulcsai soha ne ütközzenek.",
          "en": "Symbols prevent key collisions across plugins and libraries.",
          "zh": "Symbol 确保跨插件与组件库不会出现注入键冲突。"
        }
      }
    ],
    "agenticNote": {
      "hu": "MCP kliens-kapcsolatot vagy lokális AI mentor példányt érdemes `InjectionKey`-vel megosztani a komponensfában.",
      "en": "Provide your MCP client handle via a typed `InjectionKey` across nested views.",
      "zh": "通过类型化 `InjectionKey` 在组件树中共享 MCP 客户端句柄。"
    },
    "quiz": {
      "q": {
        "hu": "Miért használunk `InjectionKey<T>` + `Symbol()` párost `provide`/`inject`-nél?",
        "en": "Why use `InjectionKey<T>` + `Symbol()` for `provide`/`inject`?",
        "zh": "为何在 `provide`/`inject` 中配合使用 `InjectionKey<T>` 与 `Symbol()`？"
      },
      "opts": [
        {
          "hu": "Teljes TypeScript típusbiztonságot és kulcs-ütközés mentességet ad",
          "en": "It guarantees full TypeScript type safety and prevents key collisions",
          "zh": "提供完整 TypeScript 类型安全并避免键名冲突"
        },
        {
          "hu": "Mert stringek nem léteznek JS-ben",
          "en": "Because strings do not work in JS",
          "zh": "因为 JS 不支持字符串"
        },
        {
          "hu": "Mert gyorsítja a hálózatot",
          "en": "It speeds up HTTP",
          "zh": "加速网络请求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A fordító ellenőrzi, hogy a `provide` és az `inject` ugyanazt a típust használja.",
        "en": "The compiler ensures provider and consumer agree on exact types.",
        "zh": "编译器保障提供方与消费方类型完全一致。"
      }
    }
  },
  {
    "id": "l10",
    "num": 10,
    "track": "vue-core",
    "tier": "free",
    "title": {
      "hu": "Komponens Életciklus és `<KeepAlive>`",
      "en": "Lifecycle Hooks & KeepAlive Caching",
      "zh": "组件生命周期与 KeepAlive 缓存"
    },
    "summary": {
      "hu": "`onMounted`, `onUnmounted`, valamint `onActivated` gyors fülváltáshoz.",
      "en": "Manage mount/unmount cleanup and cache tab state with `<KeepAlive>`.",
      "zh": "管理挂载/卸载清理并用 `<KeepAlive>` 缓存标签页状态。"
    },
    "code": "<script setup lang=\"ts\">\nimport { onActivated, onDeactivated } from \"vue\";\n\nonActivated(() => console.log(\"Tab resumed\"));\nonDeactivated(() => console.log(\"Tab paused\"));\n</script>",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "lifecycle",
            "v": "onActivated"
          }
        ],
        "out": [
          "Tab resumed"
        ],
        "explain": {
          "hu": "`<KeepAlive>` belsejében a komponens nem pusztul el, hanem inaktiválódik.",
          "en": "Inside `<KeepAlive>`, inactive tabs stay cached in memory.",
          "zh": "在 `<KeepAlive>` 中，切走的标签页会保留在内存缓存中。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "lifecycle",
            "v": "onDeactivated"
          }
        ],
        "out": [
          "Tab paused"
        ],
        "explain": {
          "hu": "Az időzítőket vagy SSE folyamokat szüneteltesd `onDeactivated`-ban!",
          "en": "Pause timers or live SSE feeds inside `onDeactivated`!",
          "zh": "在 `onDeactivated` 中暂停定时器或实时 SSE 流！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Több-fülű ágens munkaállomáson a `<KeepAlive :max=\"5\">` megőrzi a szerkesztett promptokat memóriaszivárgás nélkül.",
      "en": "Use `<KeepAlive :max=\"5\">` in multi-tab agent workspaces to preserve draft prompts safely.",
      "zh": "在多标签页智能体工作台中使用 `<KeepAlive :max=\"5\">` 安全保留草稿。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik két hook fut le `<KeepAlive>`-vel gyorsítótárazott komponens fülváltásakor?",
        "en": "Which two hooks run when switching tabs wrapped in `<KeepAlive>`?",
        "zh": "切换被 `<KeepAlive>` 包裹的标签页时会触发哪两个钩子？"
      },
      "opts": [
        {
          "hu": "`onActivated` és `onDeactivated`",
          "en": "`onActivated` and `onDeactivated`",
          "zh": "`onActivated` 与 `onDeactivated`"
        },
        {
          "hu": "`onBeforeCreate` minden alkalommal",
          "en": "`onBeforeCreate` every time",
          "zh": "每次触发 `onBeforeCreate`"
        },
        {
          "hu": "Egyik sem",
          "en": "Neither",
          "zh": "都不触发"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezekkel takarékosan kezelhetők a háttér-kapcsolatok.",
        "en": "They let you pause and resume subscriptions cleanly.",
        "zh": "可用于优雅地暂停与恢复后台订阅。"
      }
    }
  },
  {
    "id": "l11",
    "num": 11,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`ref()` vs `reactive()` Mélyrehatóan",
      "en": "ref() vs reactive() Deep Dive",
      "zh": "深入对比 ref() 与 reactive()"
    },
    "summary": {
      "hu": "Miért ajánlja a Vue 3.5 a `ref()`-et alapértelmezett reaktív primitívként.",
      "en": "Understand why Vue 3.5 recommends `ref()` as the primary reactivity primitive.",
      "zh": "理解为何 Vue 3.5 推荐将 `ref()` 作为首选响应式原语。"
    },
    "code": "import { ref } from \"vue\";\n\nconst count = ref(0);\nconst user = ref<{ name: string } | null>(null);\ncount.value += 1;\nuser.value = { name: \"Ada\" };",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "count.value",
            "v": "0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ref()` primitívekkel és objektumokkal is egységesen működik.",
          "en": "`ref()` handles primitives, objects, and nullable values uniformly.",
          "zh": "`ref()` 统一支持基本类型、对象与可空值。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "count.value",
            "v": "1"
          },
          {
            "k": "user.value",
            "v": "{ name: \"Ada\" }"
          }
        ],
        "out": [
          "Ref reassigned without losing reactivity"
        ],
        "explain": {
          "hu": "A `reactive()`-val szemben a `ref.value` teljes cseréje megőrzi a reaktivitást!",
          "en": "Unlike `reactive()`, replacing `ref.value` entirely preserves reactivity!",
          "zh": "与 `reactive()` 不同，整体替换 `ref.value` 不会丢失响应性！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens API válaszok tárolásához mindig `ref<Result | null>(null)`-t használj, így az újraküldés sosem töri el a Proxy-t.",
      "en": "Store API/agent payloads in `ref<Result | null>(null)` so reassigning responses never breaks tracking.",
      "zh": "使用 `ref<Result | null>(null)` 存储接口/智能体载荷，重新赋值永不破坏追踪。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a fő hátránya a `reactive()` objektum teljes újradefiniálásának (`state = newObj`)?",
        "en": "What happens if you reassign a `reactive()` variable (`state = newObj`)?",
        "zh": "如果直接重新赋值 `reactive()` 变量（`state = newObj`）会发生什么？"
      },
      "opts": [
        {
          "hu": "Megszakad a reaktív kapcsolat az eredeti Proxy-val",
          "en": "It disconnects reactivity from the original Proxy",
          "zh": "与原 Proxy 的响应式连接会彻底断开"
        },
        {
          "hu": "Gyorsabb lesz a program",
          "en": "It speeds up rendering",
          "zh": "加快渲染速度"
        },
        {
          "hu": "Automatikusan menti localStorage-ba",
          "en": "It saves to localStorage",
          "zh": "自动存入 localStorage"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `ref()` elkerüli ezt a csapdát a `.value` cserélhetőségével.",
        "en": "`ref()` avoids this pitfall because `.value` is safely replaceable.",
        "zh": "`ref()` 允许安全替换 `.value`，完美规避此陷阱。"
      }
    }
  },
  {
    "id": "l12",
    "num": 12,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`computed()` Gyorsítótárazott Származtatás",
      "en": "Cached Derivations with computed()",
      "zh": "使用 computed() 缓存派生状态"
    },
    "summary": {
      "hu": "Csak a függőségek változásakor újraszámolt tiszta értékek.",
      "en": "Derive cached, lazy values that recompute only when dependencies change.",
      "zh": "惰性计算并缓存派生值，仅在依赖变化时重新求值。"
    },
    "code": "const prices = ref([12, 19, 49]);\nconst total = computed(() => prices.value.reduce((a, b) => a + b, 0));\nconst formatted = computed(() => `$${total.value.toFixed(2)}`);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "total.value",
            "v": "80"
          },
          {
            "k": "cached",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `computed` eltárolja az eredményt, amíg a `prices` nem módosul.",
          "en": "`computed` caches its value until `prices` mutates.",
          "zh": "`computed` 缓存结果，直到 `prices` 发生变化。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "formatted.value",
            "v": "\"$80.00\""
          }
        ],
        "out": [
          "Derived formatted total: $80.00"
        ],
        "explain": {
          "hu": "A `computed` függvényeknek mellékhatás-mentesnek kell lenniük!",
          "en": "`computed` getters must remain pure and side-effect-free!",
          "zh": "`computed` 的 getter 必须保持纯净无副作用！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Összesített token-költséget és ágens-állapotot mindig `computed()`-del számolj, ne kézi `watch` + `ref` szinkronnal.",
      "en": "Compute token totals and status summaries via `computed()`, not manual `watch` syncing.",
      "zh": "用 `computed()` 计算 token 成本与状态汇总，而非手写 `watch` 同步。"
    },
    "quiz": {
      "q": {
        "hu": "Mikor számolódik újra egy `computed()` tulajdonság?",
        "en": "When does a `computed()` property re-evaluate?",
        "zh": "`computed()` 属性何时重新求值？"
      },
      "opts": [
        {
          "hu": "Csak ha valamelyik reaktív függősége megváltozott ÉS kiolvassák",
          "en": "Only when a tracked reactive dependency changes AND it is read",
          "zh": "仅当被追踪的响应式依赖变化且被读取时"
        },
        {
          "hu": "Minden egérmozdulatnál",
          "en": "On every mouse move",
          "zh": "每次鼠标移动时"
        },
        {
          "hu": "Csak oldalfrissítéskor",
          "en": "Only on page reload",
          "zh": "仅刷新页面时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Lusta + gyorsítótárazott kiértékelés biztosítja a nagy teljesítményt.",
        "en": "Lazy cached evaluation keeps Vue apps remarkably fast.",
        "zh": "惰性缓存求值让 Vue 应用保持极高性能。"
      }
    }
  },
  {
    "id": "l13",
    "num": 13,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`watch` és `watchEffect` + `onWatcherCleanup`",
      "en": "watch, watchEffect & Vue 3.5 onWatcherCleanup",
      "zh": "watch、watchEffect 与 Vue 3.5 onWatcherCleanup"
    },
    "summary": {
      "hu": "Mellékhatások és aszinkron kérések megszakítása Vue 3.5 takarító API-val.",
      "en": "Cancel stale async fetches cleanly using Vue 3.5's `onWatcherCleanup`.",
      "zh": "使用 Vue 3.5 新增的 `onWatcherCleanup` 优雅取消过期异步请求。"
    },
    "code": "import { onWatcherCleanup, ref, watch } from \"vue\";\n\nconst query = ref(\"\");\nwatch(query, async (q) => {\n  const ac = new AbortController();\n  onWatcherCleanup(() => ac.abort());\n  await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ac.signal });\n});",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "query",
            "v": "\"nuxt\""
          },
          {
            "k": "ac",
            "v": "active"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Vue 3.5 `onWatcherCleanup` bármely segédfüggvényből regisztrálható a szinkron szakaszban.",
          "en": "`onWatcherCleanup` registers cleanup hooks cleanly inside watchers.",
          "zh": "`onWatcherCleanup` 可在监听器内干净地注册清理回调。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "nextQuery",
            "v": "\"nuxt 4\""
          },
          {
            "k": "prevAborted",
            "v": "true"
          }
        ],
        "out": [
          "Previous request aborted automatically"
        ],
        "explain": {
          "hu": "Ha a felhasználó tovább gépel, az előző HTTP kérés azonnal megszakad.",
          "en": "Typing a new character aborts the previous in-flight fetch.",
          "zh": "用户继续输入时，上一次未完成的请求立即中止。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Élő RAG keresőknél az `onWatcherCleanup(() => ac.abort())` megakadályozza, hogy lassú régi válasz felülírja az újat.",
      "en": "`onWatcherCleanup(() => ac.abort())` prevents slow RAG responses from overwriting newer queries.",
      "zh": "`onWatcherCleanup(() => ac.abort())` 防止慢速旧 RAG 响应覆盖最新查询。"
    },
    "quiz": {
      "q": {
        "hu": "Milyen problémát old meg az `onWatcherCleanup(() => ac.abort())`?",
        "en": "What bug does `onWatcherCleanup(() => ac.abort())` prevent?",
        "zh": "`onWatcherCleanup(() => ac.abort())` 解决了什么常见问题？"
      },
      "opts": [
        {
          "hu": "Versenyhelyzetet (race condition), amikor egy régi lassú válasz később érkezik meg az újnál",
          "en": "Race conditions where an older slow response resolves after a newer one",
          "zh": "旧的慢速请求晚于新请求返回造成的竞态覆盖"
        },
        {
          "hu": "CSS betűtípus hibát",
          "en": "CSS font loading issues",
          "zh": "CSS 字体加载错误"
        },
        {
          "hu": "TypeScript fordítási hibát",
          "en": "TypeScript compile errors",
          "zh": "TypeScript 编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden új `watch` futás előtt lefut a regisztrált cleanup.",
        "en": "Cleanup runs right before the next watcher execution or unmount.",
        "zh": "每次监听器再次执行前或卸载时都会先执行清理函数。"
      }
    }
  },
  {
    "id": "l14",
    "num": 14,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`shallowRef` Nagy Adathalmazokhoz",
      "en": "shallowRef for Large Datasets",
      "zh": "使用 shallowRef 优化大型数据集"
    },
    "summary": {
      "hu": "Mély Proxy-költség elkerülése hatalmas tömböknél és külső példányoknál.",
      "en": "Skip deep proxy traversal on huge arrays or third-party class instances.",
      "zh": "对大型数组或第三方实例跳过深层 Proxy 代理开销。"
    },
    "code": "import { shallowRef } from \"vue\";\n\nconst traces = shallowRef<Array<{ id: string; ms: number }>>([]);\nfunction appendBatch(next: Array<{ id: string; ms: number }>) {\n  traces.value = [...traces.value, ...next];\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "mode",
            "v": "shallowRef"
          },
          {
            "k": "proxyDepth",
            "v": "1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `shallowRef` csak a `.value` cseréjét figyeli, nem csomagolja be mind a 10 000 elemet.",
          "en": "`shallowRef` tracks `.value` replacement without proxying 10,000 nested items.",
          "zh": "`shallowRef` 仅追踪 `.value` 替换，不对上万个嵌套项逐一代理。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "traces.length",
            "v": "5000"
          }
        ],
        "out": [
          "Updated 5000 traces with near-zero proxy cost"
        ],
        "explain": {
          "hu": "Immutábilis cserével azonnali és villámgyors frissítést kapunk.",
          "en": "Replacing `.value` immutably triggers one fast update.",
          "zh": "通过不可变替换触发单次极速更新。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Vektor-embeddingek és több ezres ágens-logok tárolásához `shallowRef`-et használj `ref` helyett!",
      "en": "Hold vector embeddings and large agent logs in `shallowRef` for 10x lower memory overhead.",
      "zh": "使用 `shallowRef` 存储向量嵌入与海量智能体日志，大幅降低内存占用。"
    },
    "quiz": {
      "q": {
        "hu": "Mikor érdemes `shallowRef`-et választani a normál `ref` helyett?",
        "en": "When should you choose `shallowRef` over `ref`?",
        "zh": "何时应优先选择 `shallowRef` 而非普通 `ref`？"
      },
      "opts": [
        {
          "hu": "Hatalmas csak-olvasható listáknál, embedding vektoroknál vagy Chart/WebGL példányoknál",
          "en": "For large immutable lists, embedding vectors, or external Chart/WebGL instances",
          "zh": "用于大型不可变列表、向量嵌入或第三方 Chart/WebGL 实例"
        },
        {
          "hu": "Egy egyszerű számlálónál",
          "en": "For a simple integer counter",
          "zh": "简单数字计数器"
        },
        {
          "hu": "Soha",
          "en": "Never",
          "zh": "从不"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elkerüli a mély rekurzív Proxy-képzés CPU- és memória-költségét.",
        "en": "It avoids deep recursive Proxy allocation overhead.",
        "zh": "避免深层递归创建 Proxy 的 CPU 与内存开销。"
      }
    }
  },
  {
    "id": "l15",
    "num": 15,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "Kompozálható Logika (Composables: `useX`)",
      "en": "Reusable Composables (`useX`)",
      "zh": "可复用组合式函数 (Composables)"
    },
    "summary": {
      "hu": "Állapottal rendelkező logika kiemelése tiszta `useDebounce` / `usePolling` függvényekbe.",
      "en": "Extract stateful reactive logic into clean composable functions.",
      "zh": "将带状态的响应式逻辑抽离为干净的组合式函数。"
    },
    "code": "import { ref, onUnmounted } from \"vue\";\n\nexport function useIntervalCounter(ms = 1000) {\n  const ticks = ref(0);\n  const id = setInterval(() => { ticks.value += 1; }, ms);\n  onUnmounted(() => clearInterval(id));\n  return { ticks };\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "ticks.value",
            "v": "0"
          },
          {
            "k": "ms",
            "v": "1000"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A composable saját reaktív állapotot és életciklus-takarítást foglal össze.",
          "en": "A composable encapsulates reactive state and lifecycle cleanup together.",
          "zh": "组合式函数将响应式状态与生命周期清理封装在一起。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "cleanup",
            "v": "clearInterval(id)"
          }
        ],
        "out": [
          "Interval cleaned up automatically on unmount"
        ],
        "explain": {
          "hu": "Bármely komponens használhatja memóriaszivárgás nélkül.",
          "en": "Any component can reuse it without leaking timers.",
          "zh": "任何组件都可安全复用且不会泄漏定时器。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Csomagold a streamelő ágens-kliensedet `useAgentStream()` composable-be, így minden Nuxt oldal egy sorral hívhatja.",
      "en": "Wrap your streaming LLM client in `useAgentStream()` so every Nuxt page stays concise.",
      "zh": "将流式智能体客户端封装为 `useAgentStream()`，让所有 Nuxt 页面一行调用。"
    },
    "quiz": {
      "q": {
        "hu": "Miért jobb egy composable (`useX`) a régi Vue 2 mixineknél?",
        "en": "Why are Vue 3 composables superior to legacy Vue 2 mixins?",
        "zh": "为何 Vue 3 组合式函数远优于旧版 Vue 2 mixins？"
      },
      "opts": [
        {
          "hu": "Egyértelmű forrás, nincs névütközés és 100% TypeScript támogatás",
          "en": "Explicit provenance, zero name collisions, and full TypeScript support",
          "zh": "来源清晰、无命名冲突且具备完整 TypeScript 支持"
        },
        {
          "hu": "Mert globális változókat használ",
          "en": "Because they use global variables",
          "zh": "因为它们使用全局变量"
        },
        {
          "hu": "Mert nem támogatnak reaktivitást",
          "en": "Because they skip reactivity",
          "zh": "因为它们不支持响应式"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden visszaadott `ref` és metódus pontosan látható a hívás helyén.",
        "en": "Every returned ref and method is explicit at the call site.",
        "zh": "调用处可清晰看到每个返回的 ref 与方法。"
      }
    }
  },
  {
    "id": "l16",
    "num": 16,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "Pinia Store: Setup Store Stílus",
      "en": "Pinia Setup Stores",
      "zh": "Pinia Setup 风格状态仓库"
    },
    "summary": {
      "hu": "Típustiszta globális állapotkezelés Vue 3 & Nuxt 4 alkalmazásokban.",
      "en": "Manage shared application state cleanly with Pinia Setup Stores.",
      "zh": "使用 Pinia Setup Store 清晰管理跨页面共享状态。"
    },
    "code": "import { defineStore } from \"pinia\";\nimport { computed, ref } from \"vue\";\n\nexport const useSessionStore = defineStore(\"session\", () => {\n  const xp = ref(0);\n  const rank = computed(() => (xp.value >= 100 ? \"Architect\" : \"Builder\"));\n  function award(points: number) { xp.value += points; }\n  return { xp, rank, award };\n});",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "xp",
            "v": "0"
          },
          {
            "k": "rank",
            "v": "\"Builder\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Setup Store ugyanazokat a `ref` és `computed` primitíveket használja, mint a komponensek.",
          "en": "Setup Stores use the exact same `ref` and `computed` primitives as components.",
          "zh": "Setup Store 与组件使用完全相同的 `ref` 与 `computed` 原语。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "xp",
            "v": "125"
          },
          {
            "k": "rank",
            "v": "\"Architect\""
          }
        ],
        "out": [
          "Session upgraded to Architect (125 XP)"
        ],
        "explain": {
          "hu": "SSR-ben a Pinia automatikusan izolálja a store-t kérésenként, elkerülve a felhasználók keveredését!",
          "en": "In Nuxt SSR, Pinia isolates stores per request to prevent cross-user leaks!",
          "zh": "在 Nuxt SSR 中，Pinia 按请求隔离仓库，防止跨用户状态泄漏！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Soha ne tárolj felhasználói állapotot modul-szintű globális `ref`-ben SSR-ben — használj Piniát vagy `useState`-et!",
      "en": "Never put user state in module-level `ref` during SSR—always use Pinia or Nuxt `useState`!",
      "zh": "SSR 中绝不可把用户状态放在模块级全局 `ref`，务必使用 Pinia 或 Nuxt `useState`！"
    },
    "quiz": {
      "q": {
        "hu": "Miért veszélyes egy modul-szintű globális `const user = ref(null)` Nuxt SSR alkalmazásban?",
        "en": "Why is a module-level singleton `const user = ref(null)` dangerous in Nuxt SSR?",
        "zh": "为何在 Nuxt SSR 中使用模块级单例 `const user = ref(null)` 很危险？"
      },
      "opts": [
        {
          "hu": "Minden párhuzamos szerver-kérés ugyanazt a memóriát osztaná meg (cross-request adatszivárgás)",
          "en": "Concurrent server requests would share memory and leak data between users",
          "zh": "并发服务端请求会共享同一内存，导致跨用户数据泄漏"
        },
        {
          "hu": "Mert nem fordul le",
          "en": "Because it fails to compile",
          "zh": "因为无法编译"
        },
        {
          "hu": "Mert lassítja a CSS-t",
          "en": "Because it slows down CSS",
          "zh": "会拖慢 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Pinia és a Nuxt `useState` kérés-izolált állapotot biztosít.",
        "en": "Pinia and Nuxt `useState` provide strict per-request isolation.",
        "zh": "Pinia 与 Nuxt `useState` 提供严格的单次请求状态隔离。"
      }
    }
  },
  {
    "id": "l17",
    "num": 17,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`readonly()` és `toValue()` Védekező API-k",
      "en": "Defensive APIs with readonly() & toValue()",
      "zh": "用 readonly() 与 toValue() 构建防御式 API"
    },
    "summary": {
      "hu": "Állapot-módosítás korlátozása és rugalmas `MaybeRefOrGetter` composable paraméterek.",
      "en": "Protect internal state with `readonly()` and accept refs or getters with `toValue()`.",
      "zh": "用 `readonly()` 保护内部状态，并用 `toValue()` 兼容 ref 与 getter 入参。"
    },
    "code": "import { toValue, type MaybeRefOrGetter } from \"vue\";\n\nexport function formatUrl(base: MaybeRefOrGetter<string>, path: string) {\n  return `${toValue(base).replace(/\\/$/, \"\")}/${path}`;\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "base",
            "v": "ref(\"https://api.dev/\")"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `MaybeRefOrGetter<T>` elfogad nyers stringet, `ref`-et vagy `() => ...` gettert is.",
          "en": "`MaybeRefOrGetter<T>` accepts raw values, refs, or reactive getters.",
          "zh": "`MaybeRefOrGetter<T>` 同时兼容原始值、ref 与 getter 函数。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "result",
            "v": "\"https://api.dev/mcp\""
          }
        ],
        "out": [
          "Normalized URL: https://api.dev/mcp"
        ],
        "explain": {
          "hu": "A `toValue()` egységesen bontja ki a pillanatnyi értéket.",
          "en": "`toValue()` unwraps any reactive source uniformly.",
          "zh": "`toValue()` 统一解包任意响应式输入源。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens-könyvtáraknál a `MaybeRefOrGetter` + `toValue` minta teszi igazán ergonomikussá a Vue composable API-kat.",
      "en": "Using `MaybeRefOrGetter` + `toValue` makes Vue agent composables ergonomic and safe.",
      "zh": "采用 `MaybeRefOrGetter` + `toValue` 让 Vue 智能体组合函数既优雅又安全。"
    },
    "quiz": {
      "q": {
        "hu": "Mit csinál a Vue `toValue(source)` segédfüggvény?",
        "en": "What does Vue's `toValue(source)` helper do?",
        "zh": "Vue 的 `toValue(source)` 辅助函数有什么作用？"
      },
      "opts": [
        {
          "hu": "Kibontja a `ref`-et, meghívja a getter függvényt, vagy visszaadja a sima értéket",
          "en": "Unwraps a ref, invokes a getter function, or returns a plain value as-is",
          "zh": "解包 ref、调用 getter 函数或直接返回普通值"
        },
        {
          "hu": "JSON-ná alakít minden objektumot",
          "en": "Serializes everything to JSON",
          "zh": "将所有内容序列化为 JSON"
        },
        {
          "hu": "Törli a reaktivitást az egész appból",
          "en": "Deletes app reactivity",
          "zh": "清除应用响应式"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így egy composable bármilyen bemeneti formát elegánsan kezel.",
        "en": "It lets composables handle raw values, refs, and getters seamlessly.",
        "zh": "让组合函数无缝兼容原始值、ref 与 getter。"
      }
    }
  },
  {
    "id": "l18",
    "num": 18,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`effectScope()` Háttér-reaktivitás Kezeléséhez",
      "en": "Managing Detached Effects with effectScope()",
      "zh": "使用 effectScope() 管理独立副作用作用域"
    },
    "summary": {
      "hu": "Több `computed` és `watch` egyetlen `.stop()` hívással történő leállítása.",
      "en": "Group and dispose multiple watchers cleanly in one `.stop()` call.",
      "zh": "将多个监听器归组，通过单次 `.stop()` 彻底释放。"
    },
    "code": "import { effectScope, ref, watch } from \"vue\";\n\nconst scope = effectScope();\nscope.run(() => {\n  const active = ref(true);\n  watch(active, (v) => console.log(\"Active:\", v));\n});\nscope.stop();",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "scope",
            "v": "active"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `effectScope()` komponensen kívül is összegyűjti a reaktív hatásokat.",
          "en": "`effectScope()` captures reactive effects even outside components.",
          "zh": "`effectScope()` 可在组件外部集中收集响应式副作用。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "disposed",
            "v": "true"
          }
        ],
        "out": [
          "All scoped watchers disposed cleanly"
        ],
        "explain": {
          "hu": "A `scope.stop()` azonnal felszabadít minden benne lévő watchert.",
          "en": "`scope.stop()` tears down every watcher created inside the scope.",
          "zh": "`scope.stop()` 会立即清理该作用域内创建的所有监听器。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Hosszú ideig futó MCP WebSocket/SSE bridge-eknél az `effectScope` garantálja a szivárgásmentes leállást.",
      "en": "Wrap long-lived MCP bridge subscriptions in an `effectScope` for leak-free teardown.",
      "zh": "将长连接 MCP 桥接订阅放入 `effectScope` 中以确保无泄漏释放。"
    },
    "quiz": {
      "q": {
        "hu": "Mire szolgál a Vue `effectScope()` API?",
        "en": "What is Vue's `effectScope()` API designed for?",
        "zh": "Vue 的 `effectScope()` API 旨在解决什么问题？"
      },
      "opts": [
        {
          "hu": "Több reaktív `watch`/`computed` összefogására és egyetlen `.stop()`-pal való felszabadítására",
          "en": "Grouping reactive effects so they can all be disposed together via `.stop()`",
          "zh": "归组多个响应式副作用并通过单次 `.stop()` 统一释放"
        },
        {
          "hu": "CSS scoped stílusok fordítására",
          "en": "Compiling `<style scoped>` CSS",
          "zh": "编译作用域 CSS"
        },
        {
          "hu": "SQL tranzakciókhoz",
          "en": "SQL transactions",
          "zh": "SQL 事务"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Pinia is belsőleg `effectScope()`-ot használ minden store-hoz.",
        "en": "Pinia itself uses `effectScope()` internally for every store.",
        "zh": "Pinia 内部正是通过 `effectScope()` 管理每个仓库的。"
      }
    }
  },
  {
    "id": "l19",
    "num": 19,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "`nextTick()` és DOM Szinkronizáció",
      "en": "DOM Synchronization with nextTick()",
      "zh": "使用 nextTick() 同步 DOM 更新"
    },
    "summary": {
      "hu": "Várakozás a batch-elt DOM frissítés végére pl. chat automatikus görgetésnél.",
      "en": "Wait for Vue's batched DOM flush before measuring or scrolling elements.",
      "zh": "在测量元素尺寸或滚动到底部前等待 Vue 批量刷新 DOM。"
    },
    "code": "import { nextTick, ref } from \"vue\";\n\nconst messages = ref<string[]>([]);\nasync function appendAndScroll(msg: string, box: HTMLElement) {\n  messages.value.push(msg);\n  await nextTick();\n  box.scrollTop = box.scrollHeight;\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "messages.length",
            "v": "+1"
          },
          {
            "k": "DOM",
            "v": "pending flush"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Vue aszinkron módon, egy mikrofeladatban vonja össze a DOM frissítéseket.",
          "en": "Vue batches DOM updates asynchronously in the microtask queue.",
          "zh": "Vue 在微任务队列中异步批量提交 DOM 更新。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "DOM",
            "v": "flushed"
          },
          {
            "k": "scrollTop",
            "v": "bottom"
          }
        ],
        "out": [
          "Scrolled smoothly to latest streamed token"
        ],
        "explain": {
          "hu": "A `await nextTick()` után a `box.scrollHeight` már az új üzenet magasságát tartalmazza.",
          "en": "After `await nextTick()`, `box.scrollHeight` includes the newly rendered message.",
          "zh": "在 `await nextTick()` 之后，`box.scrollHeight` 已包含新渲染消息的高度。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Streamelő AI chat ablakoknál az `await nextTick()` biztosítja a sima automatikus legörgetést.",
      "en": "Use `await nextTick()` to keep streaming AI chat panes smoothly scrolled to the bottom.",
      "zh": "在流式 AI 聊天面板中使用 `await nextTick()` 确保平滑滚至最新消息。"
    },
    "quiz": {
      "q": {
        "hu": "Miért szükséges `await nextTick()`, mielőtt a frissen beszúrt DOM elem magasságát mérnéd?",
        "en": "Why await `nextTick()` before measuring a newly pushed list item in the DOM?",
        "zh": "为何在测量新插入列表项的 DOM 高度前需要 `await nextTick()`？"
      },
      "opts": [
        {
          "hu": "Mert a Vue aszinkron kötegben (microtask) frissíti a DOM-ot",
          "en": "Because Vue flushes DOM updates asynchronously in a microtask batch",
          "zh": "因为 Vue 在微任务批次中异步刷新 DOM"
        },
        {
          "hu": "Mert a `push()` nem működik tömbökön",
          "en": "Because `push()` fails on arrays",
          "zh": "因为 `push()` 无效"
        },
        {
          "hu": "Mert szerverre küldi a görgetést",
          "en": "Because scrolling runs on the server",
          "zh": "因为滚动在服务端执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A batching elkerüli a felesleges layout thrashing-et.",
        "en": "Batching avoids redundant layout recalculations.",
        "zh": "批量更新可避免多余的布局重排。"
      }
    }
  },
  {
    "id": "l20",
    "num": 20,
    "track": "reactivity",
    "tier": "free",
    "title": {
      "hu": "Egyéni Direktivák és `v-focus`",
      "en": "Custom Directives (`v-focus`)",
      "zh": "自定义指令 (`v-focus`)"
    },
    "summary": {
      "hu": "Alacsony szintű DOM viselkedések újrafelhasználható direktívaként.",
      "en": "Encapsulate low-level DOM behaviors into clean custom directives.",
      "zh": "将底层 DOM 行为封装为简洁的自定义指令。"
    },
    "code": "<script setup lang=\"ts\">\nconst vFocus = {\n  mounted: (el: HTMLElement) => el.focus()\n};\n</script>\n\n<template>\n  <input v-focus placeholder=\"Ready for command...\" />\n</template>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "directive",
            "v": "vFocus"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`<script setup>`-ban bármely `v` előtagú camelCase objektum automatikusan direktívaként használható.",
          "en": "Any `v`-prefixed camelCase object in `<script setup>` auto-registers as a directive.",
          "zh": "`<script setup>` 中任何 `v` 开头的驼峰对象都会自动注册为指令。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "mounted",
            "v": "el.focus()"
          }
        ],
        "out": [
          "Input focused via v-focus directive"
        ],
        "explain": {
          "hu": "Csak tiszta DOM-műveletekre (fókusz, tooltip pozicionálás, click-outside) használd!",
          "en": "Reserve custom directives strictly for low-level DOM manipulation!",
          "zh": "自定义指令应仅用于底层 DOM 操作（聚焦、点击外部关闭等）！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens parancssávokhoz (`Cmd+K`) a `v-focus` tiszta és deklaratív belépési pontot ad.",
      "en": "Use `v-focus` on command palettes (`Cmd+K`) for instant keyboard readiness.",
      "zh": "在 `Cmd+K` 智能体命令面板上使用 `v-focus` 带来即刻键盘体验。"
    },
    "quiz": {
      "q": {
        "hu": "Hogyan regisztrálható lokális egyéni direktíva `<script setup>`-ban?",
        "en": "How do you register a local custom directive in `<script setup>`?",
        "zh": "如何在 `<script setup>` 中注册局部自定义指令？"
      },
      "opts": [
        {
          "hu": "`v` előtagú camelCase változóval (pl. `const vFocus = { ... }`)",
          "en": "Declare a camelCase variable prefixed with `v` (e.g., `const vFocus = { ... }`)",
          "zh": "声明以 `v` 开头的驼峰变量（如 `const vFocus = { ... }`）"
        },
        {
          "hu": "`document.directive()` hívással",
          "en": "Call `document.directive()`",
          "zh": "调用 `document.directive()`"
        },
        {
          "hu": "CSS fájlban",
          "en": "Inside a CSS file",
          "zh": "在 CSS 文件中"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A sablonban kötőjeles formában (`v-focus`) használható.",
        "en": "It is then used in `<template>` as kebab-case `v-focus`.",
        "zh": "随后在模板中以短横线形式 `v-focus` 使用。"
      }
    }
  },
  {
    "id": "l21",
    "num": 21,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Nuxt 4 `app/` Mappastruktúra és Auto-Imports",
      "en": "Nuxt 4 `app/` Structure & Auto-Imports",
      "zh": "Nuxt 4 `app/` 目录结构与自动导入"
    },
    "summary": {
      "hu": "Tiszta szétválasztás a kliens (`app/`) és a Nitro szerver (`server/`) között.",
      "en": "Separate client code (`app/`) cleanly from Nitro server code (`server/`).",
      "zh": "清晰分离客户端代码（`app/`）与 Nitro 服务端代码（`server/`）。"
    },
    "code": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  future: { compatibilityVersion: 4 },\n  devtools: { enabled: true },\n  typescript: { strict: true, typeCheck: true }\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "compatibilityVersion",
            "v": "4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Nuxt 4 az alkalmazás-fájlokat (`pages/`, `components/`, `composables/`) az `app/` mappába rendezi.",
          "en": "Nuxt 4 organizes client files cleanly under `app/` while keeping `server/` separate.",
          "zh": "Nuxt 4 将客户端文件归入 `app/`，与 `server/` 清晰隔离。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "strict",
            "v": "true"
          },
          {
            "k": "typeCheck",
            "v": "true"
          }
        ],
        "out": [
          "Nuxt 4 strict TS mode ready"
        ],
        "explain": {
          "hu": "A `strict: true` maximális biztonságot ad fejlesztőknek és ágenseknek egyaránt.",
          "en": "`strict: true` protects both human engineers and coding agents.",
          "zh": "`strict: true` 同时守护人类开发者与编程智能体。"
        }
      }
    ],
    "agenticNote": {
      "hu": "A Nuxt 4 elkülönített `app/` és `server/` gyökere megakadályozza, hogy az ágensek véletlenül szerver kódot importáljanak böngészőbe.",
      "en": "Nuxt 4's `app/` vs `server/` split helps agents avoid accidental server-to-client imports.",
      "zh": "Nuxt 4 的 `app/` 与 `server/` 分离有助于防止智能体误将服务端代码导入客户端。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a Nuxt 4 `app/` könyvtárának fő előnye?",
        "en": "What is the primary benefit of Nuxt 4's `app/` directory?",
        "zh": "Nuxt 4 引入 `app/` 目录的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "Tisztán elválasztja a böngésző/SSR kódot a `server/` Nitro kódtól és gyorsítja az IDE típusellenőrzést",
          "en": "Cleanly isolates client/Vue code from `server/` Nitro handlers and speeds up TS projects",
          "zh": "清晰隔离前端代码与 `server/` Nitro 代码，并加速 TS 类型检查"
        },
        {
          "hu": "Eltörli a TypeScriptet",
          "en": "Removes TypeScript",
          "zh": "移除了 TypeScript"
        },
        {
          "hu": "Letiltja a Nitro szervert",
          "en": "Disables Nitro",
          "zh": "禁用了 Nitro"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Külön tsconfig kontextusok gyorsabbá és pontosabbá teszik a fejlesztést.",
        "en": "Dedicated tsconfig contexts make IDE checks faster and safer.",
        "zh": "独立的 tsconfig 上下文让 IDE 检查更快更准。"
      }
    }
  },
  {
    "id": "l22",
    "num": 22,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "`useFetch` és `useAsyncData` SSR Hidrációval",
      "en": "useFetch & useAsyncData without Double-Fetching",
      "zh": "useFetch 与 useAsyncData 无重复请求水合"
    },
    "summary": {
      "hu": "Adatbetöltés szerveren, majd zökkenőmentes átadás payload-on a kliensnek.",
      "en": "Fetch once on the server and hydrate client state without duplicate requests.",
      "zh": "在服务端请求一次并通过 payload 无缝水合客户端，避免重复请求。"
    },
    "code": "<script setup lang=\"ts\">\nconst { data: repos, status, error, refresh } = await useFetch<Array<{ id: string; name: string }>>(\n  \"/api/repos\",\n  { key: \"repos-list\" }\n);\n</script>",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "SSR",
            "v": "fetched /api/repos once"
          }
        ],
        "out": [
          "Hydration payload serialized into HTML"
        ],
        "explain": {
          "hu": "A `useFetch` az eredményt beleágyazza a Nuxt SSR payload-ba, így a böngésző nem kéri le újra!",
          "en": "`useFetch` transfers the SSR payload to the browser so no duplicate request fires!",
          "zh": "`useFetch` 将 SSR 数据序列化进 payload，浏览器端不会再次重复请求！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "status",
            "v": "\"success\""
          },
          {
            "k": "refresh",
            "v": "fn()"
          }
        ],
        "out": [
          "Client hydrated instantly with 0 redundant calls"
        ],
        "explain": {
          "hu": "A `refresh()` bármikor frissíti az adatot felhasználói műveletre.",
          "en": "Calling `refresh()` revalidates on demand.",
          "zh": "调用 `refresh()` 可按需重新拉取数据。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Soha ne használj nyers `$fetch`-et közvetlenül `<script setup>` gyökérben — az dupla hálózati kérést (SSR + kliens) okoz!",
      "en": "Never call raw `$fetch` at top level of `<script setup>`—it double-fetches on SSR and hydration!",
      "zh": "切勿在 `<script setup>` 顶层直接调用裸 `$fetch`，否则会在 SSR 和水合阶段重复请求！"
    },
    "quiz": {
      "q": {
        "hu": "Miért használunk `useFetch()`-et nyers `$fetch()` helyett oldalbetöltéskor Nuxt-ban?",
        "en": "Why use `useFetch()` instead of bare `$fetch()` during page setup in Nuxt?",
        "zh": "为何页面初始化时应使用 `useFetch()` 而非裸 `$fetch()`？"
      },
      "opts": [
        {
          "hu": "Mert elkerüli a dupla lekérdezést (SSR + hidráció) és reaktív `status`/`error` refeket ad",
          "en": "It avoids double-fetching across SSR/hydration and returns reactive `status`/`error` refs",
          "zh": "避免 SSR 与水合阶段重复请求，并提供响应式 `status`/`error`"
        },
        {
          "hu": "Mert a `$fetch` nem tud JSON-t olvasni",
          "en": "Because `$fetch` cannot parse JSON",
          "zh": "因为 `$fetch` 无法解析 JSON"
        },
        {
          "hu": "Mert csak POST-ot támogat",
          "en": "Only supports POST",
          "zh": "仅支持 POST"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Eseménykezelőben (`onClick`) viszont a `$fetch` a megfelelő választás!",
        "en": "Use `$fetch` inside user event handlers like button clicks.",
        "zh": "在按钮点击等事件回调中则应使用 `$fetch`。"
      }
    }
  },
  {
    "id": "l23",
    "num": 23,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Nitro Szerver Végpontok (`server/api/`)",
      "en": "Nitro Server Routes (`server/api/`)",
      "zh": "Nitro 服务端接口 (`server/api/`)"
    },
    "summary": {
      "hu": "Fájl-alapú HTTP végpontok metódus-utótaggal (`.get.ts`, `.post.ts`).",
      "en": "Build file-based Nitro API endpoints with HTTP method suffixes.",
      "zh": "使用 HTTP 方法后缀构建基于文件的 Nitro API 路由。"
    },
    "code": "// server/api/health.get.ts\nexport default defineEventHandler((event) => {\n  return {\n    ok: true,\n    engine: \"nitro-edge\",\n    path: event.path\n  };\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "method",
            "v": "GET"
          },
          {
            "k": "route",
            "v": "/api/health"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.get.ts` fájlnév automatikusan csak GET kérésekre korlátozza a végpontot.",
          "en": "The `.get.ts` suffix restricts the route strictly to GET requests.",
          "zh": "`.get.ts` 后缀自动将路由限定为仅响应 GET 请求。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "status",
            "v": "200"
          },
          {
            "k": "Content-Type",
            "v": "application/json"
          }
        ],
        "out": [
          "200 OK {\"ok\":true,\"engine\":\"nitro-edge\"}"
        ],
        "explain": {
          "hu": "A visszatérési objektumot Nitro automatikusan JSON-ná szerializálja és típusozza a `useFetch` számára!",
          "en": "Nitro auto-serializes objects and infers exact response types for `useFetch`!",
          "zh": "Nitro 自动序列化对象并为前端 `useFetch` 提供端到端类型推断！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Az end-to-end Nitro -> `useFetch` típuskövetkeztetés azonnali hibajelzést ad, ha egy ágens megváltoztatja az API válasz alakját.",
      "en": "End-to-end Nitro-to-`useFetch` type inference catches schema drift immediately via `nuxi typecheck`.",
      "zh": "Nitro 到 `useFetch` 的端到端类型推断可通过 `nuxi typecheck` 即时捕获字段漂移。"
    },
    "quiz": {
      "q": {
        "hu": "Mit jelez a `.post.ts` fájlnév-utótag a `server/api/agent.post.ts` fájlban?",
        "en": "What does the `.post.ts` suffix do in `server/api/agent.post.ts`?",
        "zh": "`server/api/agent.post.ts` 中的 `.post.ts` 后缀有何作用？"
      },
      "opts": [
        {
          "hu": "A végpont kizárólag HTTP `POST /api/agent` kérésekre válaszol",
          "en": "The endpoint handles only HTTP `POST /api/agent` requests",
          "zh": "该接口仅处理 HTTP `POST /api/agent` 请求"
        },
        {
          "hu": "A fájl csak build után fut",
          "en": "Runs only after build",
          "zh": "仅在构建后运行"
        },
        {
          "hu": "Statikus képet szolgál ki",
          "en": "Serves a static image",
          "zh": "提供静态图片"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A metódus-utótagok tisztán elkülönítik a CRUD és ágens műveleteket.",
        "en": "Method suffixes keep REST and agent handlers clean and self-documenting.",
        "zh": "方法后缀让接口职责清晰且自文档化。"
      }
    }
  },
  {
    "id": "l24",
    "num": 24,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "`readValidatedBody` + Zod Nitro Szerveren",
      "en": "readValidatedBody + Zod in Nitro",
      "zh": "在 Nitro 中使用 readValidatedBody 与 Zod"
    },
    "summary": {
      "hu": "Típusos, automatikus 400-as hibakezelés bejövő POST payloadokra.",
      "en": "Validate incoming Nitro request bodies cleanly with Zod schemas.",
      "zh": "在 Nitro 中用 Zod 校验传入 POST 请求体并自动返回 400 错误。"
    },
    "code": "import { z } from \"zod\";\n\nconst PromptSchema = z.object({ prompt: z.string().min(1).max(4000) });\n\nexport default defineEventHandler(async (event) => {\n  const { prompt } = await readValidatedBody(event, PromptSchema.parse);\n  return { length: prompt.length, accepted: true };\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "schema",
            "v": "PromptSchema"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A maximális hossz (`max(4000)`) véd a túlméretezett prompt-támadásoktól.",
          "en": "Capping prompt length (`max(4000)`) guards against payload abuse.",
          "zh": "限制提示词最大长度可防御超大载荷攻击。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "prompt",
            "v": "\"Check Vue 3.5\""
          },
          {
            "k": "valid",
            "v": "true"
          }
        ],
        "out": [
          "200 OK {\"length\":13,\"accepted\":true}"
        ],
        "explain": {
          "hu": "Érvénytelen bemenetnél a Nitro automatikusan strukturált 400-as hibát ad vissza.",
          "en": "Invalid payloads automatically return a structured HTTP 400 error.",
          "zh": "非法载荷会自动返回结构化 HTTP 400 错误。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden `server/api/*.post.ts` végpont első sora legyen `readValidatedBody`!",
      "en": "Make `readValidatedBody` the very first line of every `server/api/*.post.ts` handler!",
      "zh": "将 `readValidatedBody` 作为每个 `server/api/*.post.ts` 的第一行！"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha a `readValidatedBody(event, schema.parse)` hibás JSON-t kap?",
        "en": "What happens when `readValidatedBody(event, schema.parse)` receives invalid input?",
        "zh": "当 `readValidatedBody(event, schema.parse)` 收到非法输入时会怎样？"
      },
      "opts": [
        {
          "hu": "A Nitro automatikusan HTTP 400 Validation Error választ küld",
          "en": "Nitro automatically returns an HTTP 400 Validation Error",
          "zh": "Nitro 自动返回 HTTP 400 校验错误"
        },
        {
          "hu": "Összeomlik a teljes szerver",
          "en": "The entire server crashes",
          "zh": "整个服务器崩溃"
        },
        {
          "hu": "Csendben elfogadja",
          "en": "Silently accepts it",
          "zh": "静默接受"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így egyetlen sorral biztosítható a bemeneti higiénia.",
        "en": "One line guarantees consistent API input hygiene.",
        "zh": "一行代码即可保证统一的接口输入安全。"
      }
    }
  },
  {
    "id": "l25",
    "num": 25,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "`useRuntimeConfig()` és Titkok Izolálása",
      "en": "useRuntimeConfig() & Secret Isolation",
      "zh": "useRuntimeConfig() 与密钥隔离"
    },
    "summary": {
      "hu": "Szerver-titkok vs `public` konfiguráció `nuxt.config.ts`-ben.",
      "en": "Separate server-only secrets from public runtime values in `nuxt.config.ts`.",
      "zh": "在 `nuxt.config.ts` 中清晰分离服务端密钥与公共运行时配置。"
    },
    "code": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    openaiApiKey: \"\", // server-only (NUXT_OPENAI_API_KEY)\n    public: { appName: \"Vue & Nuxt Academy\" }\n  }\n});",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "openaiApiKey",
            "v": "server-only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A felső szintű kulcsok kizárólag a Nitro szerveren érhetők el.",
          "en": "Top-level keys exist strictly inside Nitro server handlers.",
          "zh": "顶层键仅在 Nitro 服务端处理器中可见。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "public.appName",
            "v": "\"Vue & Nuxt Academy\""
          }
        ],
        "out": [
          "Public config hydrated safely; secret hidden"
        ],
        "explain": {
          "hu": "A `NUXT_OPENAI_API_KEY` env változó futásidőben felülírja az értéket újrafordítás nélkül!",
          "en": "Environment variable `NUXT_OPENAI_API_KEY` overrides at runtime without rebuilding!",
          "zh": "环境变量 `NUXT_OPENAI_API_KEY` 可在运行时直接覆盖，无需重新构建！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Docker / Netlify / Cloudflare deploynál ugyanazt a buildet futtathatod staging és prod kulcsokkal a `runtimeConfig` révén.",
      "en": "Runtime overrides let one immutable build run safely across staging and production.",
      "zh": "运行时覆盖让同一份构建产物可安全部署到测试与生产环境。"
    },
    "quiz": {
      "q": {
        "hu": "Hol érhető el a `runtimeConfig.openaiApiKey` (nem `public` alatt)?",
        "en": "Where is `runtimeConfig.openaiApiKey` (outside `public`) accessible?",
        "zh": "不在 `public` 下的 `runtimeConfig.openaiApiKey` 可在哪里访问？"
      },
      "opts": [
        {
          "hu": "Kizárólag szerveroldalon (Nitro / SSR)",
          "en": "Strictly on the server side (Nitro / SSR)",
          "zh": "仅在服务端（Nitro / SSR）"
        },
        {
          "hu": "A böngésző `window.__NUXT__` objektumában",
          "en": "In browser `window.__NUXT__`",
          "zh": "在浏览器 `window.__NUXT__` 中"
        },
        {
          "hu": "Minden kliens komponensben",
          "en": "In every client component",
          "zh": "所有客户端组件中"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Nuxt automatikusan kiszűri a privát kulcsokat a kliens payloadból.",
        "en": "Nuxt automatically strips private keys from the client payload.",
        "zh": "Nuxt 会自动从客户端 payload 中剔除所有私有键。"
      }
    }
  },
  {
    "id": "l26",
    "num": 26,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Nuxt `useState` vs `ref` SSR Biztonságban",
      "en": "SSR-Safe Shared State with useState",
      "zh": "SSR 安全的共享状态 useState"
    },
    "summary": {
      "hu": "Kérés-izolált állapotmegosztás komponensek között hidrációval.",
      "en": "Share per-request state across components with automatic SSR hydration.",
      "zh": "在组件间共享按请求隔离的状态并自动完成 SSR 水合。"
    },
    "code": "export const useActiveTrack = () =>\n  useState<string>(\"active-track\", () => \"vue-core\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "key",
            "v": "\"active-track\""
          },
          {
            "k": "init",
            "v": "\"vue-core\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az egyedi kulcs (`\"active-track\"`) azonosítja az állapotot szerver és kliens között.",
          "en": "The unique key links server-initialized state to client hydration.",
          "zh": "唯一键将服务端初始化的状态与客户端水合关联起来。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "isolatedPerRequest",
            "v": "true"
          }
        ],
        "out": [
          "SSR-safe shared state hydrated cleanly"
        ],
        "explain": {
          "hu": "Nincs cross-request szennyeződés, még nagy párhuzamosság mellett sem.",
          "en": "Zero cross-request state leakage even under heavy concurrency.",
          "zh": "高并发下也绝无跨请求状态污染。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Kis megosztott UI állapotokhoz (pl. aktív tanóra, nyelv) a `useState` tökéletes, nagyobb domainhez válassz Piniát.",
      "en": "Use `useState` for small shared UI state and Pinia for richer domain stores.",
      "zh": "小型共享界面状态用 `useState`，复杂业务域则使用 Pinia。"
    },
    "quiz": {
      "q": {
        "hu": "Mit garantál a Nuxt `useState('key', init)` a sima modul-szintű `ref()`-hez képest?",
        "en": "What does Nuxt `useState('key', init)` guarantee over a module-level `ref()`?",
        "zh": "相比模块级 `ref()`，Nuxt `useState('key', init)` 保证了什么？"
      },
      "opts": [
        {
          "hu": "Kérésenkénti SSR izolációt és automatikus kliens-hidrációt",
          "en": "Per-request SSR isolation and automatic client hydration",
          "zh": "按请求隔离 SSR 状态并自动水合客户端"
        },
        {
          "hu": "Ingyenes adatbázist",
          "en": "A free database",
          "zh": "免费数据库"
        },
        {
          "hu": "Kikapcsolja a szerver-renderelést",
          "en": "Disables SSR",
          "zh": "禁用 SSR"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A szerver által kiszámolt érték azonnal megjelenik a kliensen villogás nélkül.",
        "en": "Server-computed values hydrate seamlessly without flicker.",
        "zh": "服务端计算值无缝水合到客户端且无闪烁。"
      }
    }
  },
  {
    "id": "l27",
    "num": 27,
    "track": "nuxt-nitro",
    "tier": "free",
    "title": {
      "hu": "Nuxt Route Middleware és Auth Őrök",
      "en": "Nuxt Route Middleware & Auth Guards",
      "zh": "Nuxt 路由中间件与鉴权守卫"
    },
    "summary": {
      "hu": "Navigáció ellenőrzése kliensen és szerveren `defineNuxtRouteMiddleware`-rel.",
      "en": "Guard protected pages across SSR and client navigation.",
      "zh": "在 SSR 与客户端导航中统一保护受限页面。"
    },
    "code": "// app/middleware/pro.ts\nexport default defineNuxtRouteMiddleware(() => {\n  const { isPro } = useBilling();\n  if (!isPro.value) return navigateTo(\"/pricing\");\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "isPro",
            "v": "false"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A route middleware a céloldal betöltése előtt fut le.",
          "en": "Route middleware executes before entering the target route.",
          "zh": "路由中间件在进入目标页面之前执行。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "redirect",
            "v": "/pricing"
          }
        ],
        "out": [
          "Navigated safely to /pricing"
        ],
        "explain": {
          "hu": "Oldalakon `definePageMeta({ middleware: 'pro' })` sorral aktiválható.",
          "en": "Attach per-page via `definePageMeta({ middleware: 'pro' })`.",
          "zh": "在页面中通过 `definePageMeta({ middleware: 'pro' })` 启用。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ne feledd: a route middleware UX védelem — a Nitro `server/api/` végpontokat szerver middleware-rel is védd!",
      "en": "Route middleware protects UX; always also protect Nitro `server/api/` routes on the server!",
      "zh": "路由中间件负责界面引导，Nitro `server/api/` 接口同样必须在服务端鉴权！"
    },
    "quiz": {
      "q": {
        "hu": "Hogyan rendelsz hozzá nevesített middleware-t egy Nuxt oldalhoz?",
        "en": "How do you attach a named middleware to a Nuxt page?",
        "zh": "如何在 Nuxt 页面上绑定具名中间件？"
      },
      "opts": [
        {
          "hu": "`definePageMeta({ middleware: 'pro' })`",
          "en": "`definePageMeta({ middleware: 'pro' })`",
          "zh": "`definePageMeta({ middleware: 'pro' })`"
        },
        {
          "hu": "`<style middleware='pro'>`",
          "en": "`<style middleware='pro'>`",
          "zh": "`<style middleware='pro'>`"
        },
        {
          "hu": "`window.middleware = 'pro'`",
          "en": "`window.middleware = 'pro'`",
          "zh": "`window.middleware = 'pro'`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `definePageMeta` fordítási idejű makróként csatolja az oldal metaadatait.",
        "en": "`definePageMeta` is a compiler macro attaching page route metadata.",
        "zh": "`definePageMeta` 是附加页面路由元数据的编译期宏。"
      }
    }
  }
];
