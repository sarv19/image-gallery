import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

test('renders the gallery with image cards and author names', () => {
  render(<App />);
  expect(screen.getAllByRole('img').length).toBeGreaterThan(0);
  expect(screen.getAllByText(/user[1-5]/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/♡/).length).toBeGreaterThan(0);
});

test('reveals a thumbnail once it has loaded', () => {
  render(<App />);
  const image = screen.getAllByRole('img')[0];
  expect(image).toHaveClass('hidden');
  fireEvent.load(image);
  expect(image).not.toHaveClass('hidden');
});
