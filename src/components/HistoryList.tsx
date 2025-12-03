import { HistoryItem } from '../types';
import { formatRelativeTime } from '../utils/dateFormat';

interface HistoryListProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

const HistoryList = ({ items, onSelect, onClear }: HistoryListProps) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Histórico de Consultas
        </h2>
        <button
          onClick={onClear}
          className="text-sm font-semibold text-primary-600 hover:text-primary-700 hover:underline transition-all"
        >
          Limpar histórico
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => {
          const colors = [
            'from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200',
            'from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200',
            'from-orange-100 to-red-100 hover:from-orange-200 hover:to-red-200',
            'from-green-100 to-emerald-100 hover:from-green-200 hover:to-emerald-200',
            'from-yellow-100 to-orange-100 hover:from-yellow-200 hover:to-orange-200',
          ];
          const colorClass = colors[index % colors.length];
          
          return (
            <li
              key={item.id}
              onClick={() => onSelect(item)}
              className={`p-4 bg-gradient-to-r ${colorClass} rounded-xl cursor-pointer transition-all duration-200 transform hover:scale-105 hover:shadow-md border border-gray-200`}
            >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900">{item.cep}</p>
                <p className="text-sm text-gray-600">
                  {item.cidade}, {item.uf}
                </p>
              </div>
              <p className="text-xs text-gray-500 whitespace-nowrap ml-4">
                {formatRelativeTime(item.timestamp)}
              </p>
            </div>
          </li>
          );
        })}
      </ul>
    </div>
  );
};

export default HistoryList;

