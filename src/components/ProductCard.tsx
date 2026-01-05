import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import useCartStore from '../store/cart.store';
import { addOrUpdateServerCartItem } from '../utils/cart.api';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <Link to={`/products/${product.id}`} className="card group flex flex-col">
      <div className="overflow-hidden rounded-lg">
        <img
          src={product.imageUrl || '/placeholder.jpg'}
          alt={product.name}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex-1 flex flex-col p-4">
        <h3 className="font-semibold mb-2 flex-1">{product.name}</h3>
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-sm ${i < Math.floor(product.averageRating || 0) ? 'text-yellow-400' : 'text-neutral-300'}`}>
                ★
              </span>
            ))}
          </div>
          <span className="ml-2 text-sm text-neutral-500">({product.reviewCount})</span>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <p className="text-lg font-bold text-primary-600">₹{product.price}</p>
          <button
            onClick={async (e) => {
              e.preventDefault();
              addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl });
              try {
                const token = sessionStorage.getItem('token');
                if (token) {
                  await addOrUpdateServerCartItem(product.id, 1);
                }
              } catch (err) {
                // non-fatal: keep local cart
                console.warn('Server cart update failed', err);
              }
            }}
            className="btn-primary text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
