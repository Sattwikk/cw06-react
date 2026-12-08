import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders HelloWorld text', () => {
  render(<App />);
  expect(screen.getByText('Hello World!')).toBeInTheDocument();
});

test('counter increments by one per click', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: 'Increment' });
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  expect(screen.getByText('3')).toBeInTheDocument();
});

test('search is case-insensitive and literal', () => {
  render(<App />);
  const search = screen.getByLabelText('Search by name');

  fireEvent.change(search, { target: { value: '  APP ' } });
  expect(screen.getByText('Apple')).toBeInTheDocument();
  expect(screen.getByText('Pineapple')).toBeInTheDocument();
  expect(screen.queryByText('Banana')).not.toBeInTheDocument();

  // A regex special character must not crash the app
  fireEvent.change(search, { target: { value: '[' } });
  expect(screen.getByText(/No produce matches/)).toBeInTheDocument();
});
