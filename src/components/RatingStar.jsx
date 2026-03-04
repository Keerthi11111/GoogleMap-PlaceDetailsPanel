import { Star, StarHalf } from "lucide-react";

export default function RatingStars({ rating }) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: fullStars }).map((_, i) => (
                <Star
                    key={`full-${i}`}
                    size={16}
                    fill="currentColor"
                    className="text-yellow-500"
                />
            ))}

            {hasHalfStar && (
                <StarHalf
                    size={16}
                    fill="currentColor"
                    className="text-yellow-500"
                />
            )}

            {Array.from({ length: emptyStars }).map((_, i) => (
                <Star
                    key={`empty-${i}`}
                    size={16}
                    className="text-gray-300"
                />
            ))}
        </div>
    );
}