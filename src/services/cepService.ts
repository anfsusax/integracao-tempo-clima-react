import { CepData } from '../types';

// Usar URLs diretas - as APIs públicas permitem CORS
const BRASIL_API_BASE = 'https://brasilapi.com.br/api/cep/v2';
const VIACEP_BASE = 'https://viacep.com.br/ws';

interface BrasilApiResponse {
  cep: string;
  state: string;
  city: string;
  neighborhood?: string;
  street?: string;
  service: string;
  location?: {
    type: string;
    coordinates: {
      longitude: number;
      latitude: number;
    };
  };
}

interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  erro?: boolean;
}

const formatCep = (cep: string): string => {
  const cleaned = cep.replace(/\D/g, '');
  if (cleaned.length !== 8) return cep;
  return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
};

const normalizeCepData = (
  data: BrasilApiResponse | ViaCepResponse,
  provider: 'brasilapi' | 'viacep'
): CepData => {
  if (provider === 'brasilapi') {
    const brasilData = data as BrasilApiResponse;
    return {
      cep: formatCep(brasilData.cep),
      logradouro: brasilData.street,
      bairro: brasilData.neighborhood,
      cidade: brasilData.city,
      uf: brasilData.state,
      coordenadas:
        brasilData.location?.coordinates &&
        brasilData.location.coordinates.latitude !== undefined &&
        brasilData.location.coordinates.longitude !== undefined
          ? (() => {
              const lat = Number(brasilData.location.coordinates.latitude);
              const lon = Number(brasilData.location.coordinates.longitude);
              // Validar se são números válidos
              if (!isNaN(lat) && !isNaN(lon) && isFinite(lat) && isFinite(lon)) {
                return {
                  latitude: lat,
                  longitude: lon,
                };
              }
              return undefined;
            })()
          : undefined,
      provider: 'brasilapi',
    };
  } else {
    const viaData = data as ViaCepResponse;
    return {
      cep: formatCep(viaData.cep),
      logradouro: viaData.logradouro,
      complemento: viaData.complemento,
      bairro: viaData.bairro,
      cidade: viaData.localidade,
      uf: viaData.uf,
      codigoIbge: viaData.ibge,
      provider: 'viacep',
    };
  }
};

const fetchWithTimeout = async (
  url: string,
  timeout = 5000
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

export const fetchCepFromBrasilApi = async (cep: string): Promise<CepData> => {
  const cleanedCep = cep.replace(/\D/g, '');
  
  if (!cleanedCep || cleanedCep.length !== 8) {
    throw new Error('CEP inválido');
  }

  const url = `${BRASIL_API_BASE}/${cleanedCep}`;

  try {
    const response = await fetchWithTimeout(url, 8000);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('CEP não encontrado na BrasilAPI');
      }
      throw new Error(`Erro na BrasilAPI: ${response.status}`);
    }

    const data: BrasilApiResponse = await response.json();
    
    // Validar se os dados retornados são válidos
    if (!data.cep || !data.city || !data.state) {
      throw new Error('Dados incompletos retornados pela BrasilAPI');
    }
    
    return normalizeCepData(data, 'brasilapi');
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Failed to fetch') || error.message.includes('aborted')) {
        throw new Error('Erro de conectividade ao acessar BrasilAPI');
      }
      // Re-lançar erros conhecidos
      throw error;
    }
    throw new Error('Erro desconhecido ao consultar BrasilAPI');
  }
};

export const fetchCepFromViaCep = async (cep: string): Promise<CepData> => {
  const cleanedCep = cep.replace(/\D/g, '');
  
  if (!cleanedCep || cleanedCep.length !== 8) {
    throw new Error('CEP inválido');
  }

  const url = `${VIACEP_BASE}/${cleanedCep}/json`;

  try {
    const response = await fetchWithTimeout(url, 8000);
    if (!response.ok) {
      throw new Error(`Erro ao consultar ViaCEP: ${response.status}`);
    }

    const data: ViaCepResponse = await response.json();
    
    // ViaCEP retorna { erro: true } quando não encontra
    if (data.erro || !data.cep || !data.localidade || !data.uf) {
      throw new Error('CEP não encontrado');
    }

    return normalizeCepData(data, 'viacep');
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Failed to fetch') || error.message.includes('aborted')) {
        throw new Error('Erro de conectividade ao acessar ViaCEP');
      }
      // Re-lançar erros conhecidos
      throw error;
    }
    throw new Error('Erro desconhecido ao consultar ViaCEP');
  }
};

export const fetchCep = async (cep: string): Promise<CepData> => {
  const cleanedCep = cep.replace(/\D/g, '');
  
  if (!cleanedCep || cleanedCep.length !== 8) {
    throw new Error('CEP inválido');
  }

  // Tentar BrasilAPI primeiro
  try {
    return await fetchCepFromBrasilApi(cleanedCep);
  } catch (brasilApiError) {
    // Se BrasilAPI falhar, tentar ViaCEP
    console.warn('BrasilAPI falhou, tentando ViaCEP:', brasilApiError);
    
    try {
      return await fetchCepFromViaCep(cleanedCep);
    } catch (viaCepError) {
      // Se ambas falharem, lançar erro mais descritivo
      const brasilMsg = brasilApiError instanceof Error ? brasilApiError.message : 'Erro desconhecido';
      const viaMsg = viaCepError instanceof Error ? viaCepError.message : 'Erro desconhecido';
      
      // Se ambas disserem que não encontraram, é porque o CEP realmente não existe
      if (
        brasilMsg.includes('não encontrado') &&
        viaMsg.includes('não encontrado')
      ) {
        throw new Error('CEP não encontrado em nenhuma das APIs. Verifique se o CEP está correto.');
      }
      
      // Caso contrário, lançar o último erro
      throw viaCepError;
    }
  }
};

