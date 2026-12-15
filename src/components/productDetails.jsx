import { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CartContext } from "../context/cartContext";
import { useProduct } from "../hooks/useProducts";
import { errorMessage } from "../api/client";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./productDetails.css";

function ProductDetails({ category }) {
  const { id } = useParams();
  const { data: product, isPending, isError, error } = useProduct(id);
  const [number, setNumber] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { addToCart } = useContext(CartContext);

  const handleQuantityChange = (change) => {
    setNumber((current) => Math.max(current + change, 1));
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: number,
      size: selectedSize,
    });
    setSuccessMessage(`"${product.name}" has been added to your cart!`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  if (isPending) {
    return (
      <div className="product-details">
        <p>Loading...</p>
      </div>
    );
  }

  if (isError || !product || (category && product.category !== category)) {
    return (
      <div className="product-details">
        <p>{errorMessage(error, "We could not find that product.")}</p>
        <Link to="/plants">Back to the shop</Link>
      </div>
    );
  }

  const sizes = product.sizes?.length ? product.sizes : ["One Size"];

  return (
    <div className="product-details">
      {successMessage && <div className="success-message">{successMessage}</div>}
      <div className="product-layout">
        <div className="product-media">
          <img src={assetUrl(product.image)} alt={product.name} />
        </div>
        <div className="product-info">
          <h1 className="name">{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p className="desc">{product.description}</p>
          <label htmlFor="size" className="size">
            Size:
          </label>
          <select
            id="size"
            className="options"
            value={selectedSize}
            onChange={(event) => setSelectedSize(event.target.value)}
          >
            <option disabled hidden value="">
              Select Size
            </option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <div className="buttons">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="minus"
              disabled={number <= 1}
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span>{number}</span>
            <button
              onClick={() => handleQuantityChange(1)}
              className="plus"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button onClick={handleAddToCart} className="add">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
