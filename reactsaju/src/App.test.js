import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio about section', () => {
  render(<App />);
  expect(screen.getByText(/About Me/i)).toBeInTheDocument();
  expect(screen.getByText(/Saju Sarker/i)).toBeInTheDocument();
});
