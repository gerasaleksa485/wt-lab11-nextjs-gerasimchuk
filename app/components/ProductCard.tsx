type ProductCardProps = {
  name: string;
  price: number;
  category: string;
  description: string;
  isAvailable: boolean;
};

export default function ProductCard({ name, price, category, description, isAvailable }: ProductCardProps) {
  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-xl font-bold text-gray-800">{name}</h2>
          <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-2 py-1 rounded-full uppercase tracking-wider">
            {category}
          </span>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 h-10 line-clamp-2">
          {description}
        </p>
        
        <div className="mt-auto">
          <p className="text-2xl font-extrabold text-gray-900 mb-1">
            {price} <span className="text-sm font-medium text-gray-500">BYN</span>
          </p>
          
          <p className={`text-sm font-medium mb-4 ${isAvailable ? 'text-green-600' : 'text-red-500'}`}>
            {isAvailable ? "✓ В наличии" : "✗ Нет в наличии"}
          </p>
        </div>
      </div>
      
      <div className="p-6 bg-gray-50 border-t border-gray-100">
        <button 
          disabled={!isAvailable}
          className={`w-full py-2.5 rounded-lg font-semibold transition-colors ${
            isAvailable 
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isAvailable ? "Добавить в корзину" : "Нет в наличии"}
        </button>
      </div>
    </article>
  );
}