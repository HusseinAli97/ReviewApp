import { useState } from "react";

const RatingStars = ({ rating = 0, setRating }) => {
    const [hover, setHover] = useState(0);
    const stars = Array.from({ length: 5 }, (_, i) => i + 1);
    const feedBack = ["Bad", "Not Bad", "Fair", "Good", "Awesome"];
    return (
        <>
            <div className="starsContainer">
                <p className="feedBack">
                    {rating > 0 ? feedBack[rating - 1] : "Rate"}
                </p>
                <div className="stars">
                    {stars.map((star) => (
                        <span
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                            key={star}
                            role="button"
                            tabIndex={0}
                            className={`star ${
                                star <= (hover || rating)
                                    ? "active"
                                    : ""
                            }`}>
                            ★
                        </span>
                    ))}
                </div>
            </div>
        </>
    );
};

export default RatingStars;
