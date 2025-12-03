import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import HomePage from '../HomePage';
import * as cepService from '../../services/cepService';
import * as weatherService from '../../services/weatherService';

vi.mock('../../services/cepService');
vi.mock('../../services/weatherService');

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{children}</BrowserRouter>
    </QueryClientProvider>
  );
};

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('deve renderizar o formulário de CEP', () => {
    render(<HomePage />, { wrapper: createWrapper() });

    expect(screen.getByLabelText(/cep/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument();
  });

  it('deve exibir erro quando CEP não é encontrado', async () => {
    const user = userEvent.setup();
    vi.spyOn(cepService, 'fetchCep').mockRejectedValue(
      new Error('CEP não encontrado')
    );

    render(<HomePage />, { wrapper: createWrapper() });

    const input = screen.getByLabelText(/cep/i);
    const button = screen.getByRole('button', { name: /buscar/i });

    await user.type(input, '12345678');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText(/cep não encontrado/i)).toBeInTheDocument();
    });
  });
});

