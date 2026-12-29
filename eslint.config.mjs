import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  {
    // 검사할 파일
    files: ["src/**/*.{ts,tsx}"],
    // Tailwind 클래스를 검사하는 플러그인 켜기
    plugins: { "better-tailwindcss": betterTailwindcss },
    settings: {
      "better-tailwindcss": {
        // Tailwind를 불러오는 CSS 파일. 여기서 토큰과 유틸리티를 읽음
        entryPoint: "src/app/globals.css",
        // @layer components에 만든 클래스도 아는 이름으로 보기
        detectComponentClasses: true,
      },
    },
    rules: {
      // 조각을 이어 붙여 만든 이름 막기: `bg-${color}-500`
      "better-tailwindcss/no-concatenated-classes": "error",
      // Tailwind에 없는 이름 막기: bg-sky-501
      "better-tailwindcss/no-unknown-classes": "error",
      // 같은 속성을 두 번 정하는 것 막기: p-4 p-8
      "better-tailwindcss/no-conflicting-classes": "error",
      // 예전 이름 막기: flex-shrink-0 (지금은 shrink-0)
      "better-tailwindcss/no-deprecated-classes": "error",
    },
  },
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
