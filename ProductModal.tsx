import { X, Heart, Shield, Clock, User } from 'lucide-react';
import { Product } from '../types';
import { platformColors, platformIcons, formatPrice, formatDate } from '../utils/helpers';
import { useAuth } from '../utils/hooks';
import { db } from '../utils/database';
import { useState } from 'react';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onBuy: (product: Product) => void;
}

export function ProductModal({ product, onClose, onBuy }: ProductModalProps) {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(user ? db.isFavorite(user.id, product.id) : false);

  const colors = platformColors[product.platform];

  const handleFavorite = () => {
    if (!user) return;
    
    if (isFavorite) {
      db.removeFavorite(user.id, product.id);
    } else {
      db.addFavorite(user.id, product.id);
    }
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div 
        className="bg-slate-900 rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-slate-800"
        onClick={e => e.stopPropagation()}
      >
        <div className={`h-1.5 w-16 bg-slate-700 rounded-full mx-auto mt-3 sm:hidden`}></div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center text-2xl shadow-lg ${colors.glow}`}>
                {platformIcons[product.platform]}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{product.platform}</h2>
                <span className={`text-sm ${colors.text}`}>Account</span>
              </div>
            </div>
            <div className="flex gap-2">
              {user && (
                <button 
                  onClick={handleFavorite}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                </button>
              )}
              <button 
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
            <p className="text-slate-300">{product.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <Shield className="w-5 h-5 text-green-400 mx-auto mb-1" />
              <span className="text-xs text-slate-400">Verified</span>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <Clock className="w-5 h-5 text-blue-400 mx-auto mb-1" />
              <span className="text-xs text-slate-400">{formatDate(product.createdAt)}</span>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <User className="w-5 h-5 text-violet-400 mx-auto mb-1" />
              <span className="text-xs text-slate-400">{product.sellerName}</span>
            </div>
          </div>

          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-sm text-slate-400">Price</span>
              <p className="text-3xl font-bold text-white">{formatPrice(product.price)}</p>
            </div>
          </div>

          <button
            onClick={() => onBuy(product)}
            className="w-full py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/30 active:scale-[0.98]"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}