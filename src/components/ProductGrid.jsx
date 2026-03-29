import React, { useEffect, useState } from "react";
import "./ProductGrid.css";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  // Toggle wishlist
  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <div className="product-grid">

      {products.map((item, index) => {
        const isWishlisted = wishlist.includes(item.id);

        // Demo: mark some products as out of stock
        const outOfStock = index % 4 === 0;

        return (
          <div key={item.id} className="card">

            {/* OUT OF STOCK */}
            {outOfStock && (
              <div className="badge">OUT OF STOCK</div>
            )}

            {/* Image */}
            <img src={item.image} alt={item.title} />

            {/* Title */}
            <h4>{item.title}</h4>

            {/* Price */}
            <p className="price">₹ {item.price}</p>

            {/* Wishlist */}
            <span
              className={`heart ${isWishlisted ? "active" : ""}`}
              onClick={() => toggleWishlist(item.id)}
            >
              ♥
            </span>

          </div>
        );
      })}

    </div>
  );
};

export default ProductGrid;