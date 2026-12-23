## Unreleased

### Fixes
- **blade:** Write new classes to the manifest when a Blade file changes in dev, and write to `manifestRoot` rather than the working directory ([#58](https://github.com/jrmybtlr/useclassy/issues/58)).

### Improvements
- **ci:** Add Context7 refresh workflow that auto-submits on first run, then refreshes on every `main` push.
- **docs:** Add `context7.json` and Context7 submission notes so MCP agents can index UseClassy.
- **site:** Enrich AI SEO surfaces — richer `llms.txt`, public `/skill.md`, `.well-known/llms.txt`, `sitemap.xml`, and clearer npm discovery metadata.
- **cli:** Install agent skill, Cursor rules, and `AGENTS.md` by default on `init`; opt out with `--no-skills`.
- **agents:** Add an always-apply Cursor project rule and broaden the skill description trigger phrases so agents pick up UseClassy more reliably.

## v4.0.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v3.2.0...v4.0.0)

### 🚀 Enhancements

- Support conditional JSX expressions on className variants ([#44](https://github.com/jrmybtlr/useclassy/pull/44))

### 🏡 Chore

- Sync 3.3.0 polish for feature-complete gaps ([#48](https://github.com/jrmybtlr/useclassy/pull/48))

### ❤️ Contributors

- Jeremy Butler <jeremy.butler@laravel.com>

## v3.3.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v3.2.0...v3.3.0)

### 🚀 Enhancements

- **react:** Support conditional JSX expressions on `className:` / `class:` modifiers (e.g. `className:hover={on ? 'bg-blue-500' : 'bg-gray-200'}`).
- **react:** Ship JSX attribute typing via `vite-plugin-useclassy/react` (`ClassyProps` + `HTMLAttributes` / `SVGAttributes` augmentation).
- **peer:** Mark `react` as an optional peer dependency so Vue, Svelte, and Blade installs are not warned.

### 📖 Documentation

- Sync README processing rules with `SUPPORTED_FILES` (include `.svelte`, `.ts`, `.js`).
- Document React JSX type setup and update agent skill / authoring templates for React conditionals.
- Replace `SECURITY.md` placeholders with current supported versions and contact info.

### 🏡 Chore

- Align package version and changelog with published `3.2.0` history and unreleased main commits.

## v3.2.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v3.1.3...v3.2.0)

### 🚀 Enhancements

- **svelte:** Add `language: 'svelte'` with dedicated class regexes that transform quoted UseClassy modifiers and preserve native `class:name={cond}` directives.
- **cli:** Add `npx vite-plugin-useclassy init --with-skills` (and `--with-claude`) to install portable agent skills, Cursor rules, and an `AGENTS.md` section.
- **core:** More robust class-attribute merging (HTML comments, CDATA, Vite query/hash stripping).
- **ssr:** Flush the Tailwind class manifest on SSR `renderStart` / `generateBundle` and skip overwrites from Vite server environments.

### 🩹 Fixes

- Clear Dependabot alerts via pnpm CI and patched transitive dependencies.
- Move `wrangler` to `devDependencies` so consumers are not charged Cloudflare tooling weight.

### 📖 Documentation

- Expand README for Svelte usage, agent skill install paths, and Tailwind manifest integration.

## v3.1.3

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v3.0.1...v3.1.3)

### 🩹 Fixes

- Write Tailwind class manifest before CSS scan ([0f0ad54](https://github.com/jrmybtlr/useclassy/commit/0f0ad54))
- Address PR review on manifest HMR and tests ([43c940d](https://github.com/jrmybtlr/useclassy/commit/43c940d))
- Improve Tailwind CSS module invalidation logic ([44a03ea](https://github.com/jrmybtlr/useclassy/commit/44a03ea))

### 🏡 Chore

- Upgrade vite-plugin-dts to unblock library build ([6666af7](https://github.com/jrmybtlr/useclassy/commit/6666af7))
- **release:** V3.0.1 ([8dbd13f](https://github.com/jrmybtlr/useclassy/commit/8dbd13f))

### ❤️ Contributors

- Jeremy Butler <jeremy.butler@laravel.com>
- Cursor Agent ([@cursoragent](http://github.com/cursoragent))

## v3.1.1

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v3.1.0...v3.1.1)

### 🩹 Fixes

- All src gaps, redundancies, and performance issues ([e6dab2f](https://github.com/jrmybtlr/useclassy/commit/e6dab2f))
- Pass projectRoot to writeDirect in scanBladeFiles ([131026b](https://github.com/jrmybtlr/useclassy/commit/131026b))
- Write Tailwind class manifest before CSS scan ([0f0ad54](https://github.com/jrmybtlr/useclassy/commit/0f0ad54))
- Address PR review on manifest HMR and tests ([43c940d](https://github.com/jrmybtlr/useclassy/commit/43c940d))
- Improve Tailwind CSS module invalidation logic ([44a03ea](https://github.com/jrmybtlr/useclassy/commit/44a03ea))

### 📖 Documentation

- Address code review feedback with clarifying comments ([c079249](https://github.com/jrmybtlr/useclassy/commit/c079249))

### 🏡 Chore

- Upgrade vite-plugin-dts to unblock library build ([6666af7](https://github.com/jrmybtlr/useclassy/commit/6666af7))

### ❤️ Contributors

- Jeremy Butler <jeremy.butler@laravel.com>
- Cursor Agent ([@cursoragent](http://github.com/cursoragent))

## v3.0.0

### ⚠️ Breaking changes

- **peer:** `react` is now `^18.0.0 || ^19.0.0`. React 16 and 17 are no longer supported for `vite-plugin-useclassy/react` (`classy` / `useClassy`).

### 🚀 Enhancements

- **peer:** `vite` is now `^5.0.0 || ^6.0.0 || ^7.0.0 || ^8.0.0`. Vite 8 is officially supported.
- **cli:** Add `npx vite-plugin-useclassy init` to patch Vite, Tailwind (v3/v4), and editor settings (`--language vue|react|blade`, `--dry-run`).
- **tailwind:** Export `vite-plugin-useclassy/tailwind` helpers for manifest paths and Tailwind content/source configuration.
- **blade:** Refactor Blade file handling for more reliable class extraction and processing.
- **demo:** Refresh Vue demo site and add segmented control example.

### 🩹 Fixes

- **core:** Add negative lookbehind to class regexes so Vue `:class` bindings and `class` / `className` substrings inside larger words (e.g. `someclass:hover`, `myClassName:hover`) are not transformed.
- **core:** Apply the same lookbehind protection to dynamic regexes in `mergeClassAttributes`, preventing corruption when a static `class` attribute follows `:class`.

### 📖 Docs

- Expand README with quick-setup (`init`), React version requirements, and Tailwind integration notes.

## v2.6.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v2.5.0...v2.6.0)

### 🏡 Chore

- **release:** V2.5.0 ([eedc7af](https://github.com/jrmybtlr/useclassy/commit/eedc7af))

### ❤️ Contributors

- Jeremy Butler <jeremy@jeremymbutler.com>

## v2.5.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v2.4.0...v2.5.0)

### 🏡 Chore

- **release:** V2.4.0 ([01f92ee](https://github.com/jrmybtlr/useclassy/commit/01f92ee))
- **release:** V2.5.0 ([dc0030d](https://github.com/jrmybtlr/useclassy/commit/dc0030d))
- **release:** V2.6.0 ([56643d9](https://github.com/jrmybtlr/useclassy/commit/56643d9))
- **release:** V2.7.0 ([af88b11](https://github.com/jrmybtlr/useclassy/commit/af88b11))
- **release:** V2.8.0 ([f84056f](https://github.com/jrmybtlr/useclassy/commit/f84056f))
- **release:** V2.4.0 ([53cc08b](https://github.com/jrmybtlr/useclassy/commit/53cc08b))

### ❤️ Contributors

- Jeremy Butler <jeremy@jeremymbutler.com>

## v2.4.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v2.3.0...v2.4.0)

### 🏡 Chore

- **release:** V2.4.0 ([01f92ee](https://github.com/jrmybtlr/useclassy/commit/01f92ee))
- **release:** V2.5.0 ([dc0030d](https://github.com/jrmybtlr/useclassy/commit/dc0030d))
- **release:** V2.6.0 ([56643d9](https://github.com/jrmybtlr/useclassy/commit/56643d9))
- **release:** V2.7.0 ([af88b11](https://github.com/jrmybtlr/useclassy/commit/af88b11))
- **release:** V2.8.0 ([f84056f](https://github.com/jrmybtlr/useclassy/commit/f84056f))

### ❤️ Contributors

- Jeremy Butler <jeremy@jeremymbutler.com>

## v2.3.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v2.2.0...v2.3.0)

### 🤖 CI

- Add nuxthub workflow ([f313491](https://github.com/jrmybtlr/useclassy/commit/f313491))

## v2.2.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v2.1.0...v2.2.0)

### 🚀 Enhancements

- Add ESLint configuration and update dependencies for improved code quality ([7ae14c8](https://github.com/jrmybtlr/useclassy/commit/7ae14c8))

### 🩹 Fixes

- Improve type definitions and enhance class name handling in useClassy and classy functions ([f6c2bf2](https://github.com/jrmybtlr/useclassy/commit/f6c2bf2))

### 💅 Refactors

- Simplify class extraction logic in extractClasses function ([f2f8578](https://github.com/jrmybtlr/useclassy/commit/f2f8578))

### ❤️ Contributors

- Jeremy Butler <jeremy@jeremymbutler.com>

## v2.1.0

[compare changes](https://github.com/jrmybtlr/useclassy/compare/v2.0.0...v2.1.0)

### 🩹 Fixes

- Update build command and change version to 0.1.0 ([32b92d7](https://github.com/jrmybtlr/useclassy/commit/32b92d7))
- Change overflow style from scroll to hidden in Code.vue ([afb46e8](https://github.com/jrmybtlr/useclassy/commit/afb46e8))
- Update useClassy function to use PluginOption type and enhance class extraction logic ([19207e2](https://github.com/jrmybtlr/useclassy/commit/19207e2))
- Enhance class extraction logic in extractClasses function for better handling of static and modifier-derived classes ([14dde9d](https://github.com/jrmybtlr/useclassy/commit/14dde9d))
- Update Tailwind integration instructions for clarity and accuracy ([bfdf762](https://github.com/jrmybtlr/useclassy/commit/bfdf762))

### 🏡 Chore

- Remove npm-publish workflow and update tsconfig include paths ([0308828](https://github.com/jrmybtlr/useclassy/commit/0308828))
- **release:** V2.1.0 ([7fd33b8](https://github.com/jrmybtlr/useclassy/commit/7fd33b8))
- **release:** V2.1.0 ([df0c787](https://github.com/jrmybtlr/useclassy/commit/df0c787))

### ❤️ Contributors

- Jeremy Butler <jeremy@jeremymbutler.com>

## v2.0.0

### 🚀 Enhancements

- Enhance class handling in React components with support for className and modifiers ([6a0d19a](https://github.com/jrmybtlr/useclassy/commit/6a0d19a))
- Update class handling and output file format in React and Vue demos ([81fc9ba](https://github.com/jrmybtlr/useclassy/commit/81fc9ba))
- Update output file format to .html and enhance README documentation ([352e746](https://github.com/jrmybtlr/useclassy/commit/352e746))

### 🩹 Fixes

- Update middleware function parameter from res to req ([f2033fa](https://github.com/jrmybtlr/useclassy/commit/f2033fa))
- Update UseClassy plugin configuration to always apply and adjust text color in React demo ([faad96a](https://github.com/jrmybtlr/useclassy/commit/faad96a))
- Rename package to reflect plugin usage in Vite ([e5cf232](https://github.com/jrmybtlr/useclassy/commit/e5cf232))

### 💅 Refactors

- Update class handling and improve path aliases in configuration ([2e25172](https://github.com/jrmybtlr/useclassy/commit/2e25172))
- Clean up class bindings in Vue and React components ([78dd8d8](https://github.com/jrmybtlr/useclassy/commit/78dd8d8))

### 📖 Documentation

- Add development principles, file processing logic, and UseClassy plugin guide ([6ca272c](https://github.com/jrmybtlr/useclassy/commit/6ca272c))
- Update README to clarify processing rules and contribution guidelines ([6221e70](https://github.com/jrmybtlr/useclassy/commit/6221e70))

### 🤖 CI

- Add nuxthub workflow ([321aba7](https://github.com/jrmybtlr/useclassy/commit/321aba7))
- Add nuxthub workflow ([599e65a](https://github.com/jrmybtlr/useclassy/commit/599e65a))

### ❤️ Contributors

- Jeremy Butler <jeremy@jeremymbutler.com>
