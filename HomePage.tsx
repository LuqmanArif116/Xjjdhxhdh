import { useState, useEffect } from 'react';
import { Search, Sparkles, TrendingUp, Clock } from 'lucide-react';
import { Product } from '../types';
import { db } from '../utils/database';
import { useAuth } from '../utils/hooks';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { PurchaseModal } from '../components/PurchaseModal';
import { EmptyState } from '../components/EmptyState';
import { generateId } from '../utils/helpers';

interface HomePageProps {
  onBuy: (product: Product) => void;
}

export function HomePage({ onBuy }: HomePageProps) {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [purchasedProduct, setPurchasedProduct] = useState<Product | null>(null);

  useEffect(() => {
    loadProducts();
  }, [selectedPlatform, searchQuery]);

  const loadProducts = () => {
    let result;
    if (searchQuery) {
      result = db.searchProducts(searchQuery);
    } else {
      result = db.getProducts(selectedPlatform);
    }
    setProducts(result);
  };

  const handleBuy = (product: Product) => {
    setSelectedProduct(null);
    onBuy(product);
    setPurchasedProduct(product);
  };

  const featuredProducts = products.slice(0, 4);
  const latestProducts = products.slice(4);

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-violet-600/20 to-transparent pt-6 pb-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Dark Shop</h1>
            <p className="text-violet-400 text-sm">Official Marketplace</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Categories */}
        <CategoryFilter 
          selectedPlatform={selectedPlatform} 
          onPlatformChange={setSelectedPlatform} 
        />
      </div>

      {/* Content */}
      <div className="px-4">
        {products.length === 0 ? (
          <EmptyState 
            title="No Products Found"
            description="Be the first to sell an account on our marketplace!"
          />
        ) : (
          <>
            {/* Featured */}
            {featuredProducts.length > 0 && (
              <section className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-violet-400" />
                  <h2 className="text-lg font-semibold text-white">Featured</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featuredProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onBuy={handleBuy}
                      onView={setSelectedProduct}
                      onFavoriteChange={loadProducts}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Latest */}
            {latestProducts.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-lg font-semibold text-white">Latest</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {latestProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onBuy={handleBuy}
                      onView={setSelectedProduct}
                      onFavoriteChange={loadProducts}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuy={handleBuy}
        />
      )}

      {purchasedProduct && (
        <PurchaseModal
          product={purchasedProduct}
          onClose={() => setPurchasedProduct(null)}
        />
      )}
    </div>
  );
}