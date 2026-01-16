import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import type { Review } from '../types';

interface ProductReviewsProps {
  productId: number;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    if (productId) {
      const fetchReviews = async () => {
        try {
          const response = await axios.get(`${API_BASE_URL}/api/products/${productId}/reviews`);
          setReviews(response.data.data);
        } catch (error) {
          console.error('Error fetching reviews:', error);
        }
      };
      fetchReviews();
    }
  }, [productId]);

  return (
    <div className="py-12">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b pb-4">
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < review.rating ? 'text-yellow-400' : 'text-neutral-300'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <p className="ml-4 font-semibold">{review.User?.name || 'Anonymous'}</p>
              </div>
              <p className="text-neutral-600">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductReviews;
