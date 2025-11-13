# PostCSS Leading

Allows `leading` as an alias for `line-height`.

```css
a {
  leading: 1;
}

/* becomes */

a {
  line-height: 1;
}
```

## Usage

Add PostCSS Leading to your project

```bash
npm install --save-dev postcss postcss-leading
```

Use it as a PostCSS plugin

```js
// postcss.config.js

import leading from 'postcss-leading';

export default {
  plugins: [leading],
};
```
