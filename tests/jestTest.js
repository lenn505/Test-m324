import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

test('renders smoke test', () => {
    render(<div>Hello Test</div>);
    expect(screen.getByText('Hello Test')).toBeInTheDocument();
});
