import { useContext } from "react";
import { CartContext } from "../context/cartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./sideBar.css";

function CartSidebar() {
  const { cartItems, removeFromCart, updateItemQuantity, cartTotal } = useContext(CartContext);

  return (
    <div className="side">
      <h2 className="your-cart">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is currently empty.</p>
      ) : (
        <>
          <div className="cart-content">
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.size}`}>
                <div className="div">
                  <img className="item" src={assetUrl(item.image)} alt={item.name} />
                  <FontAwesomeIcon
                    icon={faTrash}
                    className="trash"
                    onClick={() => removeFromCart(item.id, item.size)}
                    role="button"
                    aria-label={`Remove ${item.name} from the cart`}
                  />
                  <p className="iname">{item.name}</p>
                  <p className="iprice">Price: {formatPrice(item.price)}</p>
                  <p className="isize">Size: {item.size}</p>
                  <div className="iquantity">
                    <button
                      onClick={() =>
                        updateItemQuantity(item.id, item.size, Math.max(item.quantity - 1, 1))
                      }
                      className="minus2"
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateItemQuantity(item.id, item.size, item.quantity + 1)}
                      className="plus2"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <p className="itotal">Total: {formatPrice(Number(item.price) * item.quantity)}</p>
                </div>
                <hr />
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total Price: {formatPrice(cartTotal)}</h3>
            <button
              className="checkout-button"
              onClick={() => alert("Proceeding to checkout!")}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartSidebar;
