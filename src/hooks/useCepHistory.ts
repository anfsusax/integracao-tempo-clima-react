import { useState, useEffect } from 'react';
import { HistoryItem, CepData } from '../types';

const STORAGE_KEY = 'cep_history';
const MAX_HISTORY_ITEMS = 10;

export const useCepHistory = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (error) {
        console.error('Erro ao carregar histórico:', error);
      }
    }
  }, []);

  const addToHistory = (cepData: CepData) => {
    const newItem: HistoryItem = {
      id: `${Date.now()}-${Math.random()}`,
      cep: cepData.cep,
      cidade: cepData.cidade,
      uf: cepData.uf,
      timestamp: Date.now(),
      cepData,
    };

    setHistory((prev) => {
      const filtered = prev.filter((item) => item.cep !== cepData.cep);
      const updated = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    history,
    addToHistory,
    clearHistory,
  };
};

