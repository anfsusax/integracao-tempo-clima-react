import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchCep, fetchCepFromBrasilApi, fetchCepFromViaCep } from '../cepService';

global.fetch = vi.fn();

describe('cepService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('fetchCepFromBrasilApi', () => {
    it('deve buscar CEP com sucesso na BrasilAPI', async () => {
      const mockResponse = {
        cep: '01310100',
        state: 'SP',
        city: 'São Paulo',
        neighborhood: 'Bela Vista',
        street: 'Avenida Paulista',
        service: 'brasilapi',
        location: {
          type: 'Point',
          coordinates: {
            longitude: -46.6516,
            latitude: -23.5614,
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchCepFromBrasilApi('01310100');

      expect(result.cep).toBe('01310-100');
      expect(result.cidade).toBe('São Paulo');
      expect(result.uf).toBe('SP');
      expect(result.provider).toBe('brasilapi');
      expect(result.coordenadas).toBeDefined();
    });

    it('deve lançar erro quando CEP não é encontrado', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      await expect(fetchCepFromBrasilApi('00000000')).rejects.toThrow();
    });
  });

  describe('fetchCepFromViaCep', () => {
    it('deve buscar CEP com sucesso na ViaCEP', async () => {
      const mockResponse = {
        cep: '01310100',
        logradouro: 'Avenida Paulista',
        complemento: '',
        bairro: 'Bela Vista',
        localidade: 'São Paulo',
        uf: 'SP',
        ibge: '3550308',
        erro: false,
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchCepFromViaCep('01310100');

      expect(result.cep).toBe('01310-100');
      expect(result.cidade).toBe('São Paulo');
      expect(result.uf).toBe('SP');
      expect(result.provider).toBe('viacep');
      expect(result.codigoIbge).toBe('3550308');
    });

    it('deve lançar erro quando CEP não é encontrado', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ erro: true }),
      });

      await expect(fetchCepFromViaCep('00000000')).rejects.toThrow();
    });
  });

  describe('fetchCep', () => {
    it('deve usar BrasilAPI como primária e ViaCEP como fallback', async () => {
      const mockViaCepResponse = {
        cep: '01310100',
        logradouro: 'Avenida Paulista',
        complemento: '',
        bairro: 'Bela Vista',
        localidade: 'São Paulo',
        uf: 'SP',
        ibge: '3550308',
        erro: false,
      };

      (global.fetch as any)
        .mockRejectedValueOnce(new Error('BrasilAPI falhou'))
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockViaCepResponse,
        });

      const result = await fetchCep('01310100');

      expect(result.provider).toBe('viacep');
      expect(global.fetch).toHaveBeenCalledTimes(2);
    });
  });
});

