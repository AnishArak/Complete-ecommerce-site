import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Star, ThumbsUp } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

interface ReviewsSectionProps {
  carId: number;
}

// Sample reviews data
const sampleReviews: { [key: number]: Review[] } = {
  1: [
    {
      id: 1,
      author: 'John Smith',
      rating: 5,
      date: '2024-10-15',
      comment: 'Absolutely love this Camry! Great fuel economy and very comfortable for long drives.',
      helpful: 12,
    },
    {
      id: 2,
      author: 'Sarah Johnson',
      rating: 4,
      date: '2024-09-22',
      comment: 'Solid car overall. The interior is nice but could use more tech features.',
      helpful: 8,
    },
  ],
  2: [
    {
      id: 3,
      author: 'Mike Chen',
      rating: 5,
      date: '2024-11-01',
      comment: 'Best electric car on the market! The acceleration is insane and autopilot works great.',
      helpful: 24,
    },
  ],
};

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ carId }) => {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews[carId] || []);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [showForm, setShowForm] = useState(false);

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const handleSubmitReview = () => {
    if (!newComment.trim()) return;

    const newReview: Review = {
      id: Date.now(),
      author: 'You',
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      comment: newComment,
      helpful: 0,
    };

    setReviews([newReview, ...reviews]);
    setNewComment('');
    setNewRating(5);
    setShowForm(false);
  };

  const StarRating = ({ rating, interactive = false, onChange }: any) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer' : ''}`}
            onClick={() => interactive && onChange && onChange(star)}
          />
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Customer Reviews</CardTitle>
            {reviews.length > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <StarRating rating={averageRating} />
                <span className="text-sm text-gray-600">
                  {averageRating.toFixed(1)} out of 5 ({reviews.length} reviews)
                </span>
              </div>
            )}
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Write a Review'}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Review Form */}
        {showForm && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <Label>Your Rating</Label>
              <StarRating
                rating={newRating}
                interactive
                onChange={setNewRating}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-comment">Your Review</Label>
              <Textarea
                id="review-comment"
                placeholder="Share your experience with this car..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={4}
              />
            </div>
            <Button onClick={handleSubmitReview}>Submit Review</Button>
          </div>
        )}

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No reviews yet. Be the first to review this car!
          </p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-6 last:border-b-0">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback>
                      {review.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p>{review.author}</p>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-gray-700 mb-3">{review.comment}</p>
                    <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
                      <ThumbsUp className="w-4 h-4" />
                      Helpful ({review.helpful})
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
