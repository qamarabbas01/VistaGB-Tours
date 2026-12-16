import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import BookingForm from '@/components/BookingForm';
import { mockRegionOptions } from '@/test-utils';

describe('BookingForm calendar', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 8, 8, 12));
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
    global.fetch = originalFetch;
  });

  it('shows only the current month until the next arrow is used', () => {
    render(
      <BookingForm
        regionOptions={mockRegionOptions}
        formToken="test-token"
      />,
    );

    expect(screen.getByText('September 2026')).toBeInTheDocument();
    expect(screen.queryByText('October 2026')).not.toBeInTheDocument();
    expect(screen.queryByText('November 2026')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /previous month/i }),
    ).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: /next month/i }));

    expect(screen.getByText('October 2026')).toBeInTheDocument();
    expect(screen.queryByText('September 2026')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /previous month/i }),
    ).toBeEnabled();
  });

  it('fills start and end chips from a single month', () => {
    render(
      <BookingForm
        regionOptions={mockRegionOptions}
        formToken="test-token"
      />,
    );

    const day = (label: string) =>
      screen
        .getAllByRole('button')
        .find((button) => button.textContent === label)!;

    fireEvent.click(day('10'));
    fireEvent.click(day('16'));

    expect(screen.getByText('10 Sep 2026')).toBeInTheDocument();
    expect(screen.getByText('16 Sep 2026')).toBeInTheDocument();
    expect(screen.getAllByDisplayValue('7 days').length).toBeGreaterThan(0);
  });

  it('includes the signed form token in booking submissions', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({ ok: true }),
    });

    render(
      <BookingForm
        regionOptions={mockRegionOptions}
        formToken="test-token"
      />,
    );

    const day = (label: string) =>
      screen
        .getAllByRole('button')
        .find((button) => button.textContent === label)!;

    fireEvent.click(day('10'));
    fireEvent.click(day('16'));
    fireEvent.change(screen.getByLabelText(/travellers/i), {
      target: { value: '2' },
    });
    fireEvent.change(screen.getByLabelText(/^name$/i), {
      target: { value: 'Ada Lovelace' },
    });
    fireEvent.change(screen.getByLabelText(/^email$/i), {
      target: { value: 'ada@example.com' },
    });

    fireEvent.click(
      screen.getByRole('button', { name: /request this booking/i }),
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: expect.any(String),
      });
    });

    const payload = JSON.parse(
      (global.fetch as jest.Mock).mock.calls[0][1].body as string,
    );
    expect(payload).toMatchObject({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      travelFrom: '2026-09-10',
      travelTo: '2026-09-16',
      duration: '7 days',
      groupSize: '2',
      formToken: 'test-token',
    });
  });
});
