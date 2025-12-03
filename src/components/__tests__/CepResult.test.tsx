import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CepResult from '../CepResult';
import { CepData } from '../../types';

describe('CepResult', () => {
  const mockCepData: CepData = {
    cep: '01310-100',
    logradouro: 'Avenida Paulista',
    bairro: 'Bela Vista',
    cidade: 'São Paulo',
    uf: 'SP',
    codigoIbge: '3550308',
    coordenadas: {
      latitude: -23.5614,
      longitude: -46.6516,
    },
    provider: 'brasilapi',
  };

  it('deve renderizar dados do CEP corretamente', () => {
    render(<CepResult data={mockCepData} />);

    expect(screen.getByText('01310-100')).toBeInTheDocument();
    expect(screen.getByText('Avenida Paulista')).toBeInTheDocument();
    expect(screen.getByText('São Paulo')).toBeInTheDocument();
    expect(screen.getByText('SP')).toBeInTheDocument();
  });

  it('deve exibir coordenadas quando disponíveis', () => {
    render(<CepResult data={mockCepData} />);

    expect(screen.getByText(/-23\.5614/)).toBeInTheDocument();
    expect(screen.getByText(/-46\.6516/)).toBeInTheDocument();
  });

  it('deve exibir provedor utilizado', () => {
    render(<CepResult data={mockCepData} />);

    expect(screen.getByText('BrasilAPI')).toBeInTheDocument();
  });

  it('deve chamar onClear quando botão de limpar é clicado', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(<CepResult data={mockCepData} onClear={onClear} />);

    const clearButton = screen.getByLabelText(/limpar resultado/i);
    await user.click(clearButton);

    expect(onClear).toHaveBeenCalledTimes(1);
  });
});

