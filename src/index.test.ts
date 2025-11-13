import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import plugin from '.';

async function run(input: string, output: string) {
  const result = await postcss([plugin()]).process(input);

  expect(result.css.trim()).toEqual(output.trim());
  expect(result.warnings()).toHaveLength(0);
}

describe(plugin, () => {
  describe('replaces leading with line-height', async () => {
    it('with one selector', async () => {
      await run(`a { leading: 1 }`, `a { line-height: 1 }`);
    });
  });
});
