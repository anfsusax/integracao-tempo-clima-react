import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CepForm from '../CepForm';

describe('CepForm', () => {
  it('deve renderizar o formulário corretamente', () => {
    const onSubmit = vi.fn();
    render(<CepForm onSubmit={onSubmit} />);

    expect(screen.getByLabelText(/cep/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument();
  });

  it('deve formatar CEP automaticamente durante a digitação', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<CepForm onSubmit={onSubmit} />);

    const input = screen.getByLabelText(/cep/i);
    await user.type(input, '12345678');

    expect(input).toHaveValue('12345-678');
  });

  it('deve validar CEP e mostrar erro para CEP inválido', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<CepForm onSubmit={onSubmit} />);

    const input = screen.getByLabelText(/cep/i);
    const button = screen.getByRole('button', { name: /buscar/i });

    await user.type(input, '123');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText(/cep deve conter 8 dígitos/i)).toBeInTheDocument();
    });

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('deve chamar onSubmit com CEP limpo quando válido', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<CepForm onSubmit={onSubmit} />);

    const input = screen.getByLabelText(/cep/i);
    const button = screen.getByRole('button', { name: /buscar/i });

    await user.type(input, '12345678');
    await user.click(button);

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith('12345678');
    });
  });

  it('deve desabilitar botão durante carregamento', () => {
    const onSubmit = vi.fn();
    render(<CepForm onSubmit={onSubmit} isLoading={true} />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(screen.getByText(/buscando/i)).toBeInTheDocument();
  });
});

