import { describe, it, expect } from 'vitest';
import { formatDate, formatDateTime, formatRelativeTime } from '../dateFormat';

describe('dateFormat', () => {
  describe('formatDate', () => {
    it('deve formatar data corretamente', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toContain('15');
      expect(formatted).toContain('janeiro');
      expect(formatted).toContain('2024');
    });

    it('deve formatar string de data', () => {
      const formatted = formatDate('2024-01-15');
      expect(formatted).toContain('15');
    });
  });

  describe('formatDateTime', () => {
    it('deve formatar data e hora corretamente', () => {
      const date = new Date('2024-01-15T14:30:00');
      const formatted = formatDateTime(date);
      expect(formatted).toContain('15/01/2024');
      expect(formatted).toContain('14:30');
    });
  });

  describe('formatRelativeTime', () => {
    it('deve formatar tempo relativo', () => {
      const timestamp = Date.now() - 60000; // 1 minuto atrás
      const formatted = formatRelativeTime(timestamp);
      expect(formatted).toContain('minuto');
    });
  });
});

