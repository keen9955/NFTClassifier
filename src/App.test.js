// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NFTClassifier title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NFTClassifier/i);
    expect(titleElement).toBeInTheDocument();
});
