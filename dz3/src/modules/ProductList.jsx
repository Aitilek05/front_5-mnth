import React from "react";
import ProductCard from "./ProductCard.jsx";


const products = [
    {
        id: 1,
        name: "PlayStation",
        images: ["https://s0.rbk.ru/v6_top_pics/media/img/1/71/347260620932711.webp"],
    },
    {
        id: 2,
        name: "Компьютер",
        images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRobBB7bYdEW6pbOIfeyr-9nDLP7dQbx78YjA&s"],
    },
];

function ProductList() {
    return (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}

export default ProductList;