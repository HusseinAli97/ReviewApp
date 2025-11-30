import { useState } from "react";
import Button from "./Button";

const Modal = ({
    isModalOpened,
    setIsModalOpened,
    productModal,
    onSubmitReview,
    productRating,
}) => {
    const [comment, setComment] = useState("");
    if (!isModalOpened) return null;

    const handleModalSubmit = () => {
        let id = Date.now().toString(32);
        if (!productModal) return null;
        if (productRating === 0) {
            alert("Please Rate Us ");
            return;
        } else {
            const newReview = {
                reviewId: id,
                comment: comment.trim(),
                rating: productRating,
            };

            onSubmitReview(newReview, productModal.id);
            setComment("");
            setIsModalOpened(false);
        }
    };
    return (
        <div
            onClick={() => {
                setIsModalOpened(false);
            }}
            className="modal-overlay">
            <div
                onClick={(e) => {
                    e.stopPropagation();
                }}
                className="modal">
                <Button
                    onClick={() => {
                        setIsModalOpened(false);
                    }}
                    className="close-btn">
                    x
                </Button>
                <div className="starModal">
                    <div className="rate">
                        <h1 className="modalTitle">
                            {productModal
                                ? productModal?.name
                                : "Product"}
                        </h1>
                        <p style={{ fontWeight: "bold" }}>
                            You have Rate Us With{" "}
                        </p>
                        <h2>{productRating}</h2>
                    </div>
                </div>
                <textarea
                    onChange={(e) => {
                        setComment(e.target.value);
                    }}
                    type="text"
                    name="Comment"
                    id="comment"
                    rows={7}
                    cols={49}
                    placeholder="Your Review"
                    value={comment}
                />
                <Button
                    className="submit"
                    disabled={
                        comment.trim().length === 0 ||
                        (typeof productRating === "number" &&
                            productRating === 0)
                    }
                    onClick={handleModalSubmit}>
                    Submit
                </Button>
            </div>
        </div>
    );
};

export default Modal;
