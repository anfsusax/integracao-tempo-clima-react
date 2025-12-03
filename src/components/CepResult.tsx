import { CepData } from '../types';

interface CepResultProps {
  data: CepData;
  onClear?: () => void;
}

const CepResult = ({ data, onClear }: CepResultProps) => {
  return (
    <div className="card-gradient space-y-4 border-2 border-primary-200">
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Endereço Encontrado
        </h2>
        {onClear && (
          <button
            onClick={onClear}
            className="text-gray-500 hover:text-gray-700 text-sm"
            aria-label="Limpar resultado"
          >
            ✕
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-primary-50 to-accent-50 p-4 rounded-xl border border-primary-200">
          <p className="text-sm font-bold text-primary-700 mb-1">CEP</p>
          <p className="text-xl font-extrabold text-gray-900">{data.cep}</p>
        </div>

        {data.logradouro && (
          <div className="bg-gradient-to-br from-secondary-50 to-blue-50 p-4 rounded-xl border border-secondary-200">
            <p className="text-sm font-bold text-secondary-700 mb-1">Logradouro</p>
            <p className="text-lg font-semibold text-gray-900">{data.logradouro}</p>
          </div>
        )}

        {data.complemento && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
            <p className="text-sm font-bold text-purple-700 mb-1">Complemento</p>
            <p className="text-lg font-semibold text-gray-900">{data.complemento}</p>
          </div>
        )}

        {data.bairro && (
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
            <p className="text-sm font-bold text-green-700 mb-1">Bairro</p>
            <p className="text-lg font-semibold text-gray-900">{data.bairro}</p>
          </div>
        )}

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-xl border border-orange-200">
          <p className="text-sm font-bold text-orange-700 mb-1">Cidade</p>
          <p className="text-lg font-semibold text-gray-900">{data.cidade}</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-xl border border-red-200">
          <p className="text-sm font-bold text-red-700 mb-1">UF</p>
          <p className="text-lg font-semibold text-gray-900">{data.uf}</p>
        </div>

        {data.codigoIbge && (
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-4 rounded-xl border border-indigo-200">
            <p className="text-sm font-bold text-indigo-700 mb-1">Código IBGE</p>
            <p className="text-lg font-semibold text-gray-900">{data.codigoIbge}</p>
          </div>
        )}

        {data.coordenadas &&
          data.coordenadas.latitude !== undefined &&
          data.coordenadas.longitude !== undefined &&
          typeof data.coordenadas.latitude === 'number' &&
          typeof data.coordenadas.longitude === 'number' &&
          !isNaN(data.coordenadas.latitude) &&
          !isNaN(data.coordenadas.longitude) && (
            <div className="bg-gradient-to-br from-cyan-50 to-teal-50 p-4 rounded-xl border border-cyan-200">
              <p className="text-sm font-bold text-cyan-700 mb-1">Coordenadas</p>
              <p className="text-lg font-semibold text-gray-900">
                {Number(data.coordenadas.latitude).toFixed(4)},{' '}
                {Number(data.coordenadas.longitude).toFixed(4)}
              </p>
            </div>
          )}

        <div className="bg-gradient-to-br from-violet-50 to-purple-50 p-4 rounded-xl border border-violet-200">
          <p className="text-sm font-bold text-violet-700 mb-1">Provedor</p>
          <p className="text-lg font-extrabold capitalize bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            {data.provider === 'brasilapi' ? 'BrasilAPI' : 'ViaCEP'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CepResult;

