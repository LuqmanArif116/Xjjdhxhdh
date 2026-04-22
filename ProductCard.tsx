import { Heart } from 'lucide-react';
import { Product } from '../types';
import { platformColors, platformIcons, formatPrice } from '../utils/helpers';
import { useAuth } from '../utils/hooks';
import { db } from '../utils/database';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onBuy: (product: Product) => void;
  onView: (product: Product) => void;
  onFavoriteChange?: () => void;
}

export function ProductCard({ product, onBuy, onView, onFavoriteChange }: ProductCardProps) {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(user ? db.isFavorite(user.id, product.id) : false);

  const colors = platformColors[product.platform];

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    
    if (isFavorite) {
      db.removeFavorite(user.id, product.id);
    } else {
      db.addFavorite(user.id, product.id);
    }
    setIsFavorite(!isFavorite);
    onFavoriteChange?.();
  };

  return (
    <div 
      onClick={() => onView(product)}
      className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden hover:border-violet-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 cursor-pointer group"
    >
      <div className={`h-2 ${colors.bg}`}></div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{platformIcons[product.platform]}</span>
            <span className={`font-semibold ${colors.text}`}>{product.platform}</span>
          </div>
          {user && (
            <button 
              onClick={handleFavorite}
              className="p-1.5 rounded-full hover:bg-slate-700 transition-colors"
            >
              <Heart 
                className={`w-5 h-5 transition-colors ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400'
                }`} 
              />
            </button>
          )}
        </div>
        
        <p className="text-slate-300 text-sm mb-4 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-white">{formatPrice(product.price)}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBuy(product);
            }}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95"
          >
            Buy Now
          </button>
        </div>
        
        <div className="mt-3 pt-3 border-t border-slate-700/50">
          <p className="text-xs text-slate-500">
            Sold by <span className="text-slate-400">{product.sellerName}</span>
          </p>
        </div>
      </div>
    </div>
  );
}