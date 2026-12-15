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
      <div className="tools-grid">
        {!isPending && sales.length === 0 && <p>No items for sale</p>}
        {sales.map((item) => (
          <div key={item.id} className="grid-item">
            <Link to={`/${item.category}/${item.id}`} className="link">
              <img src={assetUrl(item.image)} alt={item.name} className="tool-image" />
              <h3>{item.name}</h3>
              <p>{formatPrice(item.price)}</p>
              <div className="sale-tag">Sale</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sale;
