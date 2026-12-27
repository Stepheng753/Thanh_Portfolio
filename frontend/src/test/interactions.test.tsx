import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Contact } from '../components/Contact';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { LifeOutside } from '../components/LifeOutside';
import { Navbar } from '../components/Navbar';
import { FAMILY_PHOTOS } from '../data/portfolioData';

afterEach(() => vi.restoreAllMocks());

describe('Navbar', () => {
  it('opens the mobile menu and closes it after picking a link', async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    expect(screen.getAllByRole('link', { name: 'About' })).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const links = screen.getAllByRole('link', { name: 'About' });
    expect(links).toHaveLength(2);

    await user.click(links[1]);
    expect(screen.getAllByRole('link', { name: 'About' })).toHaveLength(1);
  });
});

describe('Contact', () => {
  it('copies the email address to the clipboard', async () => {
    const user = userEvent.setup();
    render(<Contact emailAddress="someone@example.com" />);

    await user.click(screen.getByRole('button', { name: 'Copy' }));

    expect(await navigator.clipboard.readText()).toBe('someone@example.com');
    expect(screen.getByText('Copied!')).toBeInTheDocument();
  });
});

describe('Family gallery', () => {
  const husband = FAMILY_PHOTOS.find((p) => p.category === 'husband')!;
  const bigFamily = FAMILY_PHOTOS.find((p) => p.category === 'big_family')!;

  it('filters photos by group', async () => {
    const user = userEvent.setup();
    render(<LifeOutside familyPhotos={[husband, bigFamily]} />);
    expect(screen.getByAltText(husband.title)).toBeInTheDocument();
    expect(screen.getByAltText(bigFamily.title)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Me & Husband' }));

    expect(screen.getByAltText(husband.title)).toBeInTheDocument();
    expect(screen.queryByAltText(bigFamily.title)).not.toBeInTheDocument();
  });

  it('opens a photo in the lightbox and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<LifeOutside familyPhotos={[husband]} />);

    await user.click(screen.getByAltText(husband.title));
    expect(screen.getByRole('dialog')).toHaveTextContent(husband.caption);

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('ErrorBoundary', () => {
  it('shows a fallback when a child throws', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = (): never => {
      throw new Error('boom');
    };

    render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>
    );

    expect(screen.getByRole('button', { name: 'Refresh Page' })).toBeInTheDocument();
  });
});
