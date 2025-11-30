import { useState } from "react";
import Modal from "./Modal";
import ProductItem from "./ProductItem";
const ProductList = ({ products, setProducts }) => {
    const [isModalOpened, setIsModalOpened] = useState(false);
    const [productModal, setProductModal] = useState(null);
    const [productRating, setProductRating] = useState(0);
    const handleModal = (
        openModal,
        selectedProduct,
        selectedRating
    ) => {
        setIsModalOpened(openModal);
        setProductModal(selectedProduct);
        setProductRating(selectedRating);
    };
    const onSubmitReview = (newReview, productId) => {
        setProducts((prev) =>
            prev.map((p) =>
                p.id === productId
                    ? { ...p, reviews: [...p.reviews, newReview] }
                    : p
            )
        );
    };
    return (
        <>
            <div className="productsList">
                <h1>Review Products</h1>
                {products.map((product) => (
                    <ProductItem
                        product={product}
                        handleModal={handleModal}
                        key={product.id}
                    />
                ))}
                <Modal
                    isModalOpened={isModalOpened}
                    productModal={productModal}
                    productRating={productRating}
                    setIsModalOpened={setIsModalOpened}
                    onSubmitReview={onSubmitReview}
                />
            </div>
        </>
    );
};

export default ProductList;
