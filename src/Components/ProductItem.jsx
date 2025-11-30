import { useState } from "react";
import Button from "./Button";
import RatingStars from "./RatingStars";
const ProductItem = ({ product, handleModal }) => {
    let initialRating = product.reviews.length
        ? product.reviews[product.reviews.length - 1].rating
        : 0;
    const [rating, setRating] = useState(initialRating);

    return (
        <>
            <div className="productItem">
                <h2>{product.name}</h2>
                <div className="productItemControls">
                    <RatingStars
                        rating={rating}
                        setRating={setRating}
                        isHome={true}
                    />
                </div>

                <div className="review">
                    {product.reviews.length > 0 ? (
                        <ul className="reviewsList">
                            {product.reviews.map((review) => {
                                return (
                                    <li key={review.reviewId}>
                                        {review.comment}
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p>No Reviews Yet</p>
                    )}
                </div>
                <div className="buttonsItem">
                    <Button onClick={()=>{handleModal(true, product, rating);}}>add Review</Button>
                </div>
            </div>
        </>
    );
};

export default ProductItem;
