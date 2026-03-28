import React from 'react';
import { Star } from 'lucide-react';

const reviewsData = [
  { id: 1, name: "Sanya M.", text: "The Butter Chicken here is out of this world! Reminds me of the classic Delhi taste.", rating: 5 },
  { id: 2, name: "Rohan D.", text: "Perfect spot in Connaught Place for a date night. The Aloo Tikki is highly recommended.", rating: 5 },
  { id: 3, name: "Priya K.", text: "Authentic flavors with a modern twist. The Masala Chai was so refreshing.", rating: 4 },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 px-6 max-w-6xl mx-auto border-t border-white/5 overflow-hidden">
      <div className="text-center mb-16 fade-in-up">
        <h2 className="text-4xl font-display font-bold text-white mb-4">What Our Guests <span className="text-primary">Say</span></h2>
        <p className="text-gray-400">Don't just take our word for it.</p>
      </div>

      <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scroll">
        {reviewsData.map((review) => (
          <div key={review.id} className="min-w-[300px] md:min-w-[350px] glass-card p-8 snap-center flex-1">
            <div className="flex items-center gap-1 mb-4 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "transparent"} strokeWidth={i < review.rating ? 0 : 2} />
              ))}
            </div>
            <p className="text-gray-300 italic mb-6">"{review.text}"</p>
            <div className="flex items-center gap-4 border-t border-white/10 pt-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                {review.name.charAt(0)}
              </div>
              <h4 className="font-display font-bold text-white">{review.name}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
