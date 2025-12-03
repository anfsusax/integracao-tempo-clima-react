import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCepHistory } from '../useCepHistory';
import { CepData } from '../../types';

describe('useCepHistory', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('deve inicializar com histórico vazio', () => {
    const { result } = renderHook(() => useCepHistory());

    expect(result.current.history).toEqual([]);
  });

  it('deve carregar histórico do localStorage', () => {
    const mockHistory = [
      {
        id: '1',
        cep: '01310-100',
        cidade: 'São Paulo',
        uf: 'SP',
        timestamp: Date.now(),
      },
    ];

    localStorage.setItem('cep_history', JSON.stringify(mockHistory));

    const { result } = renderHook(() => useCepHistory());

    expect(result.current.history).toHaveLength(1);
    expect(result.current.history[0].cep).toBe('01310-100');
  });

  it('deve adicionar item ao histórico', () => {
    const { result } = renderHook(() => useCepHistory());

    const cepData: CepData = {
      cep: '01310-100',
      cidade: 'São Paulo',
      uf: 'SP',
      provider: 'brasilapi',
    };

    act(() => {
      result.current.addToHistory(cepData);
    });

    expect(result.current.history).toHaveLength(1);
    expect(result.current.history[0].cep).toBe('01310-100');
  });

  it('deve limitar histórico a 10 itens', () => {
    const { result } = renderHook(() => useCepHistory());

    act(() => {
      for (let i = 0; i < 12; i++) {
        result.current.addToHistory({
          cep: `${i.toString().padStart(8, '0')}`,
          cidade: 'São Paulo',
          uf: 'SP',
          provider: 'brasilapi',
        });
      }
    });

    expect(result.current.history).toHaveLength(10);
  });

  it('deve limpar histórico', () => {
    const { result } = renderHook(() => useCepHistory());

    act(() => {
      result.current.addToHistory({
        cep: '01310-100',
        cidade: 'São Paulo',
        uf: 'SP',
        provider: 'brasilapi',
      });
    });

    expect(result.current.history).toHaveLength(1);

    act(() => {
      result.current.clearHistory();
    });

    expect(result.current.history).toHaveLength(0);
    expect(localStorage.getItem('cep_history')).toBeNull();
  });
});

