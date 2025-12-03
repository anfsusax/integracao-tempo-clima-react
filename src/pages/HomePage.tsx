import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import CepForm from '../components/CepForm';
import CepResult from '../components/CepResult';
import WeatherCard from '../components/WeatherCard';
import WeatherSelector from '../components/WeatherSelector';
import ErrorMessage from '../components/ErrorMessage';
import HistoryList from '../components/HistoryList';
import { fetchCep } from '../services/cepService';
import {
  fetchWeather,
  fetchWeatherByLocation,
} from '../services/weatherService';
import { useCepHistory } from '../hooks/useCepHistory';
import { CepData, HistoryItem } from '../types';

const HomePage = () => {
  const [cep, setCep] = useState<string>('');
  const [days, setDays] = useState<number>(7);
  const [selectedCepData, setSelectedCepData] = useState<CepData | null>(null);
  const { history, addToHistory, clearHistory } = useCepHistory();
  const addedToHistoryRef = useRef<string>('');

  const {
    data: cepData,
    isLoading: isLoadingCep,
    error: cepError,
    refetch: refetchCep,
  } = useQuery<CepData>({
    queryKey: ['cep', cep],
    queryFn: () => {
      if (!cep || cep.length !== 8) {
        throw new Error('CEP inválido');
      }
      return fetchCep(cep);
    },
    enabled: !!cep && cep.length === 8,
    retry: 1,
  });

  const displayCepData = selectedCepData || cepData;

  const shouldFetchWeather =
    displayCepData &&
    ((displayCepData.coordenadas &&
      displayCepData.coordenadas.latitude !== undefined &&
      displayCepData.coordenadas.longitude !== undefined) ||
      (displayCepData.cidade && displayCepData.uf));

  const {
    data: weatherData,
    isLoading: isLoadingWeather,
    error: weatherError,
    refetch: refetchWeather,
  } = useQuery({
    queryKey: [
      'weather',
      displayCepData?.coordenadas?.latitude,
      displayCepData?.coordenadas?.longitude,
      displayCepData?.cidade,
      displayCepData?.uf,
      days,
    ],
    queryFn: async () => {
      if (!displayCepData) throw new Error('Dados de CEP não disponíveis');

      // Verificar se há coordenadas válidas
      if (
        displayCepData.coordenadas &&
        displayCepData.coordenadas.latitude !== undefined &&
        displayCepData.coordenadas.longitude !== undefined &&
        !isNaN(displayCepData.coordenadas.latitude) &&
        !isNaN(displayCepData.coordenadas.longitude)
      ) {
        try {
          const weather = await fetchWeather(
            displayCepData.coordenadas.latitude,
            displayCepData.coordenadas.longitude,
            days
          );
          weather.location = {
            city: displayCepData.cidade,
            uf: displayCepData.uf,
            coordinates: {
              latitude: displayCepData.coordenadas.latitude,
              longitude: displayCepData.coordenadas.longitude,
            },
          };
          return weather;
        } catch (error) {
          // Se falhar com coordenadas, tentar geocodificação como fallback
          console.warn('Falha ao usar coordenadas, tentando geocodificação:', error);
          if (displayCepData.cidade && displayCepData.uf) {
            const weather = await fetchWeatherByLocation(
              displayCepData.cidade,
              displayCepData.uf,
              days
            );
            weather.location = {
              city: displayCepData.cidade,
              uf: displayCepData.uf,
              coordinates: weather.location.coordinates,
            };
            return weather;
          }
          throw error;
        }
      } else if (displayCepData.cidade && displayCepData.uf) {
        // Usar geocodificação quando não há coordenadas
        const weather = await fetchWeatherByLocation(
          displayCepData.cidade,
          displayCepData.uf,
          days
        );
        weather.location = {
          city: displayCepData.cidade,
          uf: displayCepData.uf,
          coordinates: weather.location.coordinates,
        };
        return weather;
      }
      throw new Error('Coordenadas ou localização não disponíveis para buscar o clima');
    },
    enabled: !!shouldFetchWeather,
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });

  const handleCepSubmit = (submittedCep: string) => {
    if (!submittedCep || submittedCep.length !== 8) {
      return;
    }
    setSelectedCepData(null);
    setCep(submittedCep);
  };

  const handleHistorySelect = (item: HistoryItem) => {
    if (item.cepData) {
      setSelectedCepData(item.cepData);
      setCep(item.cepData.cep.replace(/\D/g, ''));
    }
  };

  const handleClearResult = () => {
    setSelectedCepData(null);
    setCep('');
    addedToHistoryRef.current = '';
  };

  // Adicionar ao histórico apenas uma vez por CEP
  useEffect(() => {
    if (displayCepData && !selectedCepData && displayCepData.cep !== addedToHistoryRef.current) {
      addToHistory(displayCepData);
      addedToHistoryRef.current = displayCepData.cep;
    }
  }, [displayCepData, selectedCepData, addToHistory]);

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
      if (
        error.message.includes('não encontrado') ||
        error.message.includes('CEP não encontrado') ||
        error.message.includes('404')
      ) {
        return 'CEP não encontrado. Verifique se o CEP está correto e tente novamente.';
      }
      if (error.message.includes('CEP inválido')) {
        return 'CEP inválido. Digite um CEP com 8 dígitos.';
      }
      if (
        error.message.includes('Coordenadas ou localização não disponíveis') ||
        error.message.includes('Localização não encontrada') ||
        error.message.includes('Não foi possível encontrar coordenadas') ||
        error.message.includes('geocodificar')
      ) {
        // Manter a mensagem original se for mais específica
        if (error.message.includes('Não foi possível encontrar coordenadas')) {
          return error.message;
        }
        return 'Não foi possível obter as coordenadas para buscar o clima. Verifique se a cidade e UF estão corretos e tente novamente.';
      }
      if (error.message.includes('timeout') || error.message.includes('aborted')) {
        return 'Tempo de espera esgotado. Verifique sua conexão e tente novamente.';
      }
      if (
        error.message.includes('Failed to fetch') ||
        error.message.includes('conectividade') ||
        error.message.includes('CORS') ||
        error.message.includes('400') ||
        error.message.includes('Bad Request')
      ) {
        return 'Erro ao buscar informações. Verifique sua conexão com a internet ou tente novamente em alguns instantes.';
      }
      return error.message;
    }
    return 'Ocorreu um erro inesperado. Tente novamente.';
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <CepForm onSubmit={handleCepSubmit} isLoading={isLoadingCep} />
      </div>

      {cepError && (
        <ErrorMessage
          message={getErrorMessage(cepError)}
          onRetry={() => refetchCep()}
        />
      )}

      {displayCepData && (
        <>
          <CepResult data={displayCepData} onClear={handleClearResult} />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <WeatherSelector
              days={days}
              onChange={setDays}
              disabled={isLoadingWeather}
            />
            {weatherError && (
              <ErrorMessage
                message={getErrorMessage(weatherError)}
                onRetry={() => refetchWeather()}
              />
            )}
          </div>

          {isLoadingWeather && (
            <div className="card-gradient text-center py-12 border-2 border-primary-200">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
              <p className="mt-6 text-gray-700 font-semibold text-lg">Carregando previsão do tempo...</p>
            </div>
          )}

          {weatherData && <WeatherCard weather={weatherData} days={days} />}
        </>
      )}

      <HistoryList
        items={history}
        onSelect={handleHistorySelect}
        onClear={clearHistory}
      />
    </div>
  );
};

export default HomePage;

