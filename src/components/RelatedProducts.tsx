import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface RelatedProductsProps {
  category: string;
  currentProductId: number;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ category, currentProductId }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (category) {
      const fetchRelatedProducts = async () => {
        try {
          const response = await axios.get(`${API_BASE_URL}/api/products?category=${category}&limit=5`);
          setProducts(response.data.data.filter((p: Product) => p.id !== currentProductId));
        } catch (error) {
          console.error('Error fetching related products:', error);
        }
      };
      fetchRelatedProducts();
    }
  }, [category, currentProductId]);

  if (products.length === 0) return null;

  return (
    <div className="py-12">
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
