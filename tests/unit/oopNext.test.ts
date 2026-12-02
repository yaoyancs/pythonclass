import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { NEXT_PAGES } from '../../src/data/parts/oop-next/flow';

describe('oop next demos', () => {
  it('matches Python when a step shows output', () => {
    for (const page of NEXT_PAGES) {
      for (const step of page.steps) {
        if (!step.output) continue;
        if (!step.code.includes('print(')) continue;
        const out = execFileSync('python3', ['-c', step.code], { encoding: 'utf8' }).trim();
        expect(out, page.id).toBe(step.output.trim());
      }
    }
  });
});
