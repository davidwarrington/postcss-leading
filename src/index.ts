import type { Plugin } from 'postcss';

const ALIAS = 'leading';
const REPLACEMENT = 'line-height';

export default function postcssLineHeight(): Plugin {
  return {
    postcssPlugin: 'postcss-focus-visible-within',

    Declaration(declaration) {
      console.log(declaration.prop);
      if (declaration.prop !== ALIAS) {
        return;
      }

      declaration.prop = REPLACEMENT;
    },
  };
}

postcssLineHeight.postcss = true;
