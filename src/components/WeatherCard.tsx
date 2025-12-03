import { WeatherData } from '../types';
import { formatDate } from '../utils/dateFormat';

interface WeatherCardProps {
  weather: WeatherData;
  days: number;
}

const WeatherCard = ({ weather, days }: WeatherCardProps) => {
  return (
    <div className="card space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Previsão do Tempo
        </h2>
        <p className="text-sm text-gray-600">
          {weather.location.city}, {weather.location.uf}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Coordenadas: {weather.location.coordinates.latitude.toFixed(4)},{' '}
          {weather.location.coordinates.longitude.toFixed(4)}
        </p>
      </div>

      <div className="bg-gradient-to-br from-primary-500 via-accent-500 to-secondary-500 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-95 font-medium">Temperatura Atual</p>
            <p className="text-5xl font-extrabold mt-2 drop-shadow-lg">
              {Math.round(weather.current.temperature)}°C
            </p>
            <p className="text-sm mt-3 opacity-95 font-medium">
              Sensação: {Math.round(weather.current.apparentTemperature)}°C
            </p>
          </div>
          <div className="text-right bg-white/20 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-sm opacity-95 font-medium">Umidade</p>
            <p className="text-3xl font-extrabold mt-1 drop-shadow-lg">
              {weather.current.humidity}%
            </p>
          </div>
        </div>
        <p className="text-xs mt-6 opacity-90 font-medium">
          Atualizado em: {new Date(weather.current.time).toLocaleString('pt-BR')}
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Previsão para os próximos {days} dias
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {weather.daily.map((day, index) => {
            const gradients = [
              'from-blue-400 to-cyan-400',
              'from-purple-400 to-pink-400',
              'from-orange-400 to-red-400',
              'from-green-400 to-emerald-400',
              'from-yellow-400 to-orange-400',
              'from-indigo-400 to-purple-400',
              'from-pink-400 to-rose-400',
            ];
            const gradient = gradients[index % gradients.length];
            
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${gradient} rounded-xl p-5 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 transform`}
              >
                <p className="text-sm font-bold mb-3 opacity-95">
                  {formatDate(day.date)}
                </p>
                <div className="flex items-center justify-between bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                  <div>
                    <p className="text-xs opacity-90 font-medium">Mínima</p>
                    <p className="text-xl font-extrabold mt-1 drop-shadow-md">
                      {Math.round(day.temperatureMin)}°C
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-90 font-medium">Máxima</p>
                    <p className="text-xl font-extrabold mt-1 drop-shadow-md">
                      {Math.round(day.temperatureMax)}°C
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

