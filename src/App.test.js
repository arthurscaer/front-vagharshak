import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

const mockedPosts = [
  {
    title: 'Eat Right For Your Exercise Regime',
    text: 'Structured gripped tape invisible moulded cups for support.',
    tags: 'Lifestyle',
    autor: 'Nick Bove',
    img: 'https://example.com/post.jpg',
    img_2x: 'https://example.com/post@2x.jpg',
    date: 'April 8, 2018',
    views: '3K',
  },
];

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockedPosts),
    })
  );
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders fetched posts and filters them from search', async () => {
  render(<App />);

  expect(await screen.findByText(/eat right for your exercise regime/i)).toBeInTheDocument();

  fireEvent.click(screen.getByLabelText(/open search/i));
  fireEvent.change(screen.getByLabelText(/search posts/i), {
    target: { value: 'rome' },
  });

  await waitFor(() => {
    expect(screen.getByText(/no posts match your search/i)).toBeInTheDocument();
  });
});
