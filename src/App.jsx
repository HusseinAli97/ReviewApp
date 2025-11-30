import { useState } from "react";
import ProductList from "./Components/ProductList";

const App = () => {
    const [products, setProducts] = useState([
        {
            id: 1,
            name: "Apple iPhone 16 Pro",
            reviews: [],
        },
        {
            id: 2,
            name: "Samsung Galaxy S25 Ultra",
            reviews: [],
        },
        {
            id: 3,
            name: "Sony PlayStation 5",
            reviews: [],
        },
        {
            id: 4,
            name: "Dell XPS 15 Laptop",
            reviews: [],
        },
        {
            id: 5,
            name: "Bose QuietComfort Earbuds",
            reviews: [
                {
                    reviewId: 501,
                    comment:
                        "Best noise cancellation on the market, hands down.",
                    rating: 5,
                },
                {
                    reviewId: 502,
                    comment: "Comfortable for all-day wear.",
                    rating: 4,
                },
            ],
        },
    ]);

    return (
        <>
            <ProductList
                products={products}
                setProducts={setProducts}
            />
        </>
    );
};
export default App;
