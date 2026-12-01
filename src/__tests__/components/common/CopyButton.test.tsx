import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';

import CopyButton from '../../../components/common/CopyButton';

// Mock the useCopyToClipboard hook
vi.mock('usehooks-ts', () => ({
  useCopyToClipboard: () => [null, vi.fn()],
}));

describe('CopyButton Component', () => {
  const mockDataSrc = vi.fn(() => 'test-data-to-copy');
  const mockTitle = 'Copy test data';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders copy button with title', () => {
    render(<CopyButton dataSrc={mockDataSrc} title={mockTitle} />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('title', mockTitle);
  });

  it('displays copy icon initially', () => {
    render(<CopyButton dataSrc={mockDataSrc} title={mockTitle} />);

    const copyIcon = screen.getByRole('button').querySelector('svg');
    expect(copyIcon).not.toHaveClass('opacity-0');
  });

  it('calls dataSrc function and shows success state when clicked', async () => {
    render(<CopyButton dataSrc={mockDataSrc} title={mockTitle} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(mockDataSrc).toHaveBeenCalledTimes(1);

    // Check that the success icon becomes visible
    await waitFor(() => {
      const checkIcon = button.querySelector('svg[color="green"]');
      expect(checkIcon).not.toHaveClass('opacity-0');
    });
  });

  it('resets to initial state after timeout', async () => {
    vi.useFakeTimers();

    render(<CopyButton dataSrc={mockDataSrc} title={mockTitle} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    // Fast-forward time by 1500ms and run all timers
    act(() => {
      vi.runAllTimers();
    });

    const copyIcon = button.querySelector('svg:not([color="green"])');
    expect(copyIcon).not.toHaveClass('opacity-0');

    vi.useRealTimers();
  });

  it('applies correct CSS classes', () => {
    render(<CopyButton dataSrc={mockDataSrc} title={mockTitle} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('copy-button', 'relative', 'w-auto');
  });
});
