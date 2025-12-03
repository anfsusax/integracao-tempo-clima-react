export interface CepData {
  cep: string;
  logradouro?: string;
  complemento?: string;
  bairro?: string;
  cidade: string;
  uf: string;
  codigoIbge?: string;
  coordenadas?: {
    latitude: number;
    longitude: number;
  };
  provider: 'brasilapi' | 'viacep';
}

export interface WeatherData {
  current: {
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    time: string;
  };
  daily: Array<{
    date: string;
    temperatureMin: number;
    temperatureMax: number;
  }>;
  location: {
    city: string;
    uf: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
}

export interface HistoryItem {
  id: string;
  cep: string;
  cidade: string;
  uf: string;
  timestamp: number;
  cepData?: CepData;
}

export interface ApiError {
  message: string;
  code?: string;
}

