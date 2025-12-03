import { describe, it, expect } from 'vitest';
import { validateCep, formatCepInput, cleanCep } from '../cepValidation';

describe('cepValidation', () => {
  describe('validateCep', () => {
    it('deve validar CEP com 8 dígitos', () => {
      expect(validateCep('12345678')).toBe(true);
      expect(validateCep('12345-678')).toBe(true);
    });

    it('deve rejeitar CEP com menos de 8 dígitos', () => {
      expect(validateCep('1234567')).toBe(false);
      expect(validateCep('12345')).toBe(false);
      expect(validateCep('')).toBe(false);
    });

    it('deve rejeitar CEP com mais de 8 dígitos', () => {
      expect(validateCep('123456789')).toBe(false);
    });
  });

  describe('formatCepInput', () => {
    it('deve formatar CEP corretamente', () => {
      expect(formatCepInput('12345678')).toBe('12345-678');
      expect(formatCepInput('12345')).toBe('12345');
      expect(formatCepInput('123')).toBe('123');
    });

    it('deve remover caracteres não numéricos', () => {
      expect(formatCepInput('12345-678')).toBe('12345-678');
      expect(formatCepInput('abc12345def')).toBe('12345');
    });
  });

  describe('cleanCep', () => {
    it('deve remover todos os caracteres não numéricos', () => {
      expect(cleanCep('12345-678')).toBe('12345678');
      expect(cleanCep('12345 678')).toBe('12345678');
      expect(cleanCep('abc12345def')).toBe('12345');
    });
  });
});

