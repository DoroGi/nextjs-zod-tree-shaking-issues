## What is this?

This is a repo meant to easily reproduce a tree-shaking bug that happens when using Zod together with NextJS.

I created this repo running: `npx create-next-app@latest my-app --yes` as suggested by NextJS "getting started".

Then, in a second commit, I installed Zod and created a simple client component called Zodder.
This component simply imports Zod using `import * as z from zod/mini` and parses a string.

## How to reproduce the issue

```
npm i
npm run build
npx next experimental-analyze
```

Then navigate to http://localhost:4000.

You will see that the bundle contains all Zod locales, which are unused and very heavy; they should be tree-shaken away.

## A few ways to make it work

To try this methods, remember to run each time the line below, so you update the .next and you can check whether the locales are present in the bundle or not:

```
npm run build && npx next experimental-analyze
```

1. Importing `zod` instead of `zod/mini` in the zodder component seems to work. Locales are not present anymore.
2. Going into `node_modules/zod/package.json` and editing the `./mini` `exports` configuration to this seems to work:

```
"./mini": {
  "@zod/source": "./src/mini/index.ts",
  "types": "./mini/index.d.cts",
  "import": "./v4/mini/external.js",   <-- only line changed
  "require": "./mini/index.cjs"
},
```

I did this because `./mini` in the package.json links to `zod/mini/index.js`, which just imports `zod/v4/mini/index.js`, which just imports `zod/v4/mini/externals.js`.

3. Removing the line `export { z };` in `zod/v4/mini/index.js` seems to work.
   Notice that the import line when using the standard `import * as z from 'zod'` (which is just `zod/index.js` -> `./v4/classic/external.js`) has a similar line in `zod/index.js`, but it's not causing any issue apparently.

## Related issues

This seems to have been talked a lot in the zod issues. Everybody seems to have found their solution, the only remaining ones are the issues related to NextJS

https://github.com/colinhacks/zod/issues/4433
https://github.com/colinhacks/zod/issues/4572
https://github.com/colinhacks/zod/issues/4637
https://github.com/colinhacks/zod/issues/4798
https://github.com/colinhacks/zod/issues/5206
https://github.com/colinhacks/zod/issues/5561
