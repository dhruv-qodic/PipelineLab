import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

describe('Counter Component', () => {
    it('should display initial count as zero', () => {
        render(<Counter />);

        expect(screen.getByText('Counter: 0')).toBeInTheDocument();
    });

    it('should increment count when button is clicked', async () => {
        const user = userEvent.setup();

        render(<Counter />);

        await user.click(screen.getByRole('button', { name: 'Increment' }));

        expect(screen.getByText('Counter: 1')).toBeInTheDocument();
    });

    it('should decrement count when button is clicked', async () => {
        const user = userEvent.setup();

        render(<Counter />);

        await user.click(screen.getByRole('button', { name: 'Decrement' }));

        expect(screen.getByText('Counter: -1')).toBeInTheDocument();
    });

    it('should reset count to zero', async () => {
        const user = userEvent.setup();

        render(<Counter />);

        await user.click(screen.getByRole('button', { name: 'Increment' }));
        await user.click(screen.getByRole('button', { name: 'Increment' }));
        await user.click(screen.getByRole('button', { name: 'Reset' }));

        expect(screen.getByText('Counter: 0')).toBeInTheDocument();
    });
});