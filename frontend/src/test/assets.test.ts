/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import * as data from '../data/portfolioData';

// Only the keys are used; the files themselves are never loaded.
const files = Object.keys(import.meta.glob('../../public/images/**/*'));

describe('portfolio content', () => {
  it('has a file in public/ for every local image it references', () => {
    const paths = JSON.stringify(data).match(/\/images\/[^"?]+/g) ?? [];
    const existing = new Set(files.map((file) => file.replace('../../public', '')));

    expect(paths.length).toBeGreaterThan(0);
    expect(paths.filter((path) => !existing.has(path))).toEqual([]);
  });
});
