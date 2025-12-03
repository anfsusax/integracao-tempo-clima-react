import { WeatherData } from '../types';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API = 'https://api.open-meteo.com/v1/forecast';

interface GeocodingResponse {
  results?: Array<{
    latitude: number;
    longitude: number;
    name: string;
    admin1?: string;
  }>;
}

interface ForecastResponse {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
  };
  daily: {
    time: string[];
    temperature_2m_min: number[];
    temperature_2m_max: number[];
  };
}

const fetchWithTimeout = async (
  url: string,
  timeout = 10000
): Promise<Response> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};

export const geocodeLocation = async (
  city: string,
  uf: string
): Promise<{ latitude: number; longitude: number }> => {
  if (!city || !uf) {
    throw new Error('Cidade e UF são obrigatórios para geocodificação');
  }

  // Normalizar cidade (remover espaços extras, capitalizar)
  const normalizedCity = city.trim();
  const normalizedUf = uf.trim().toUpperCase();

  // Tentar diferentes formatos de query para melhorar a busca
  const queries = [
    `${normalizedCity}, ${normalizedUf}, Brazil`,
    `${normalizedCity}, ${normalizedUf}`,
    `${normalizedCity}, Brazil`,
    normalizedCity,
  ];

  for (const query of queries) {
    try {
      const url = `${GEOCODING_API}?name=${encodeURIComponent(query)}&count=5&language=pt&format=json`;
      
      const response = await fetchWithTimeout(url, 15000);
      if (!response.ok) {
        continue; // Tentar próximo formato
      }

      const data: GeocodingResponse = await response.json();
      
      if (data.results && data.results.length > 0) {
        // Procurar resultado que corresponda à cidade e UF
        let result = data.results.find(r => {
          const nameMatch = r.name.toLowerCase().includes(normalizedCity.toLowerCase());
          const ufMatch = r.admin1?.toLowerCase().includes(normalizedUf.toLowerCase());
          return nameMatch && ufMatch;
        });
        
        // Se não encontrar correspondência exata, procurar apenas por cidade
        if (!result) {
          result = data.results.find(r => 
            r.name.toLowerCase().includes(normalizedCity.toLowerCase())
          );
        }
        
        // Se ainda não encontrar, usar o primeiro resultado do Brasil
        if (!result) {
          result = data.results.find(r => 
            r.name.toLowerCase().includes('brazil') ||
            r.admin1?.toLowerCase().includes('brazil')
          ) || data.results[0];
        }

        if (
          result.latitude !== undefined &&
          result.longitude !== undefined &&
          !isNaN(result.latitude) &&
          !isNaN(result.longitude)
        ) {
          return {
            latitude: result.latitude,
            longitude: result.longitude,
          };
        }
      }
    } catch (error) {
      // Continuar para próxima tentativa
      continue;
    }
  }

  throw new Error(
    `Não foi possível encontrar coordenadas para ${normalizedCity}, ${normalizedUf}. Verifique se a cidade e UF estão corretos e tente novamente.`
  );
};

export const fetchWeather = async (
  latitude: number,
  longitude: number,
  days: number = 7
): Promise<WeatherData> => {
  // Validar coordenadas
  if (
    latitude === undefined ||
    longitude === undefined ||
    isNaN(latitude) ||
    isNaN(longitude)
  ) {
    throw new Error('Coordenadas inválidas para buscar o clima');
  }

  const url = `${FORECAST_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=America/Sao_Paulo&forecast_days=${days}`;

  try {
    const response = await fetchWithTimeout(url);
    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Error(
        `Erro ao consultar previsão do tempo: ${response.status} ${errorText || response.statusText}`
      );
    }

    const data: ForecastResponse = await response.json();

    const daily = data.daily.time.map((date, index) => ({
      date,
      temperatureMin: data.daily.temperature_2m_min[index],
      temperatureMax: data.daily.temperature_2m_max[index],
    }));

    return {
      current: {
        temperature: data.current.temperature_2m,
        apparentTemperature: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        time: data.current.time,
      },
      daily,
      location: {
        city: '',
        uf: '',
        coordinates: {
          latitude,
          longitude,
        },
      },
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes('Failed to fetch')) {
      throw new Error('Erro de conectividade ao buscar previsão do tempo');
    }
    throw error;
  }
};

export const fetchWeatherByLocation = async (
  city: string,
  uf: string,
  days: number = 7
): Promise<WeatherData> => {
  try {
    const coordinates = await geocodeLocation(city, uf);
    const weather = await fetchWeather(coordinates.latitude, coordinates.longitude, days);
    weather.location = {
      city,
      uf,
      coordinates,
    };
    return weather;
  } catch (error) {
    if (error instanceof Error) {
      // Re-lançar com mensagem mais clara
      throw new Error(error.message);
    }
    throw new Error('Erro ao buscar clima por localização. Tente novamente.');
  }
};

