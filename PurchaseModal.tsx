import { X, Check, Copy, Shield } from 'lucide-react';
import { Product } from '../types';
import { platformColors, platformIcons, formatPrice } from '../utils/helpers';
import { useState } from 'react';

interface PurchaseModalProps {
  product: Product;
  onClose: () => void;
}

export function PurchaseModal({ product, onClose }: PurchaseModalProps) {
  const [copied, setCopied] = useState(false);
  const colors = platformColors[product.platform];

  const handleCopy = () => {
    navigator.clipboard.writeText(product.accountDetails);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div 
        className="bg-slate-900 rounded-t-3xl sm:rounded-3xl w-full max-w-lg border border-slate-800"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-1.5 w-16 bg-slate-700 rounded-full mx-auto mt-3 sm:hidden"></div>
        
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">Purchase Complete!</h2>
            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-green-400 font-semibold">Payment Successful</p>
                <p className="text-sm text-slate-400">{formatPrice(product.price)} charged</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center text-xl shadow-lg ${colors.glow}`}>
              {platformIcons[product.platform]}
            </div>
            <div>
              <p className="text-white font-semibold">{product.platform} Account</p>
              <p className="text-sm text-slate-400">Account details below</p>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Account Details</span>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="bg-slate-900 rounded-lg p-3 font-mono text-sm text-slate-300 break-all">
              {product.accountDetails}
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-amber-400 mt-0.5" />
              <div>
                <p className="text-amber-400 font-medium text-sm">Important</p>
                <p className="text-xs text-slate-400 mt-1">
                  Save these credentials securely. Change the password immediately after login.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}