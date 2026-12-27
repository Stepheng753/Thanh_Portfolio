import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('App', () => {
  it('renders every page section', () => {
    const { container } = render(<App />);

    for (const id of ['about', 'testimonials', 'certifications', 'life-outside', 'contact']) {
      expect(container.querySelector(`section#${id}`), id).not.toBeNull();
    }
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('only links to anchors that exist on the page', () => {
    const { container } = render(<App />);
    const anchors = [...container.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href')!.slice(1))
      .filter(Boolean);

    expect(anchors.length).toBeGreaterThan(0);
    for (const id of anchors) {
      expect(container.querySelector(`[id="${id}"]`), `#${id}`).not.toBeNull();
    }
  });
});
