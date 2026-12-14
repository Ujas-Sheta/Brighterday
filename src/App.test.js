import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the ESG assessment headline on the home page', () => {
  render(<App />);
  const headline = screen.getByRole('heading', {
    level: 1,
    name: /standardise and streamline ESG assessments/i,
  });
  expect(headline).toBeInTheDocument();
});
