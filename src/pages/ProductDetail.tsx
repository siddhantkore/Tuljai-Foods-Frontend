import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import type { Product } from '../types';
import useCartStore from '../store/cart.store';
import RelatedProducts from '../components/RelatedProducts';
import ProductReviews from '../components/ProductReviews';
import Slider from 'react-slick';
import { addOrUpdateServerCartItem } from '../utils/cart.api';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const addToCart = useCartStore((state) => state.addToCart);
  import.meta.env; // keep Vite happy
  import('../utils/cart.api');

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/products/${id}`);
      setProduct(response.data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !product) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="mb-4 btn-secondary">← Back to Products</button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div>
          {product.media && product.media.length > 0 ? (
            <Slider {...sliderSettings}>
              {product.media.map((mediaItem) => (
                <div key={mediaItem.id}>
                  {mediaItem.type === 'video' ? (
                    <video controls className="w-full h-auto rounded-lg shadow-lg">
                      <source src={mediaItem.url} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img
                      src={mediaItem.url}
                      alt={product.name}
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  )}
                </div>
              ))}
            </Slider>
          ) : (
            <img
              src={'/placeholder.jpg'}
              alt={product.name}
              className="w-full rounded-lg shadow-lg"
            />
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-neutral-600 mb-4">{product.description}</p>
          <p className="text-sm text-neutral-500 mb-2">Category: {product.category?.replace('_', ' ') || 'Uncategorized'}</p>

          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-lg ${i < Math.floor(product.averageRating || 0) ? 'text-yellow-400' : 'text-neutral-300'}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="ml-2 text-neutral-600">
              {product.averageRating} ({product.reviewCount} reviews)
            </span>
          </div>

          <p className="text-3xl font-bold text-primary-600 mb-4">₹{product.price}</p>
          <p className="text-sm text-neutral-500 mb-6">Stock: {product.stock} | Sold: {product.soldQuantity}</p>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="btn-secondary px-3 py-1"
              >
                -
              </button>
              <span className="text-xl font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="btn-secondary px-3 py-1"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button onClick={async () => {
              addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.media && product.media.length > 0 ? product.media[0].url : undefined });
              try {
                const token = sessionStorage.getItem('token');
                if (token) {
                  await addOrUpdateServerCartItem(product.id, quantity);
                }
              } catch (err) {
                console.warn('Server cart update failed', err);
              }
            }} className="btn-primary flex-1 py-3">
              Add to Cart
            </button>
            <button className="btn-secondary flex-1 py-3">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <ProductReviews productId={product.id} />
      <RelatedProducts category={product.category} currentProductId={product.id} />
    </div>
  );
};

export default ProductDetail;