import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { errorMessage } from "../api/client";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./plants.css";

function Sale() {
  const { data: sales = [], isPending, isError, error } = useProducts({ onSale: true });

  return (
    <div className="plants-page">
      <h1>Sale</h1>
      {isPending && <p>Loading the sale...</p>}
      {isError && <p>{errorMessage(error)}</p>}
      {!isPending && sales.length === 0 && <p>No items for sale</p>}
      <div className="card-grid">
        {sales.map((item) => (
          <div key={item.id} className="card">
            <Link to={`/${item.category}/${item.id}`} className="card-link">
              <span className="card-media">
                <img src={assetUrl(item.image)} alt={item.name} />
              </span>
              <p className="card-title">{item.name}</p>
              <p className="card-price">{formatPrice(item.price)}</p>
            </Link>
            <div className="sale-tag">Sale</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sale;
