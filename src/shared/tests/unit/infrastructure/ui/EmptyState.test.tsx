import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmptyState } from '../../../../infrastructure/ui/EmptyState';

describe('The EmptyState Component', () => {
  it('displays the required title', () => {
    render(<EmptyState title="No items found" />);

    expect(screen.getByText('No items found')).toBeInTheDocument();
  });

  it('displays description when provided', () => {
    render(<EmptyState title="No items found" description="Try adjusting your search criteria" />);

    expect(screen.getByText('Try adjusting your search criteria')).toBeInTheDocument();
  });

  it('does not display description when not provided', () => {
    render(<EmptyState title="No items found" />);

    expect(screen.queryByText(/Try adjusting/)).not.toBeInTheDocument();
  });

  it('displays action button when actionLabel is provided', () => {
    render(<EmptyState title="No items found" actionLabel="Create new" />);

    expect(screen.getByRole('button', { name: 'Create new' })).toBeInTheDocument();
  });

  it('does not display action button when actionLabel is not provided', () => {
    render(<EmptyState title="No items found" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('invokes callback when action button is clicked', async () => {
    const user = userEvent.setup();
    const onAction = jest.fn();

    render(<EmptyState title="No items found" actionLabel="Create new" onAction={onAction} />);

    const button = screen.getByRole('button', { name: 'Create new' });
    await user.click(button);

    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('does not crash when onAction is not provided but actionLabel is', () => {
    render(<EmptyState title="No items found" actionLabel="Create new" />);

    expect(screen.getByRole('button', { name: 'Create new' })).toBeInTheDocument();
  });
});
