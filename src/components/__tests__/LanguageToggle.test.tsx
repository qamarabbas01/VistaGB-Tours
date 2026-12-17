import { fireEvent, screen } from '@testing-library/react';
import LanguageToggle from '@/components/LanguageToggle';
import Navbar from '@/components/Navbar';
import { HomeHero } from '@/components/home/HomeHero';
import { renderWithPreferences } from '@/test-utils';

describe('LanguageToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.documentElement.removeAttribute('data-locale');
  });

  it('switches locale, updates document attributes, and persists the choice', () => {
    renderWithPreferences(<LanguageToggle />);

    fireEvent.click(screen.getByRole('button', { name: 'Switch to Urdu' }));

    expect(localStorage.getItem('vistagb-locale')).toBe('ur');
    expect(document.documentElement.lang).toBe('ur');
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement).toHaveAttribute('data-locale', 'ur');
    expect(
      screen.getByRole('button', { name: 'انگریزی منتخب کریں' }),
    ).toBeInTheDocument();
  });

  it('is available in the desktop navbar and mobile menu', () => {
    renderWithPreferences(<Navbar />);

    expect(screen.getAllByRole('button', { name: 'Switch to Urdu' })).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: 'Toggle menu' }));

    expect(screen.getAllByRole('button', { name: 'Switch to Urdu' })).toHaveLength(2);
  });

  it('updates homepage content when Urdu is selected', () => {
    renderWithPreferences(
      <>
        <LanguageToggle />
        <HomeHero />
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Switch to Urdu' }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'دریافت کریں گلگت بلتستان' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مقامات دریافت کریں' })).toHaveAttribute(
      'href',
      '/destinations',
    );
  });
});
