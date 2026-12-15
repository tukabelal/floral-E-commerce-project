import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { errorMessage } from "../api/client";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./plants.css";

function PlantsPage() {
  const { data: plants = [], isPending, isError, error } = useProducts({ category: "plants" });

  return (
    <div className="plants-page">
      <h1>Plants</h1>
      {isPending && <p>Loading plants...</p>}
      {isError && <p>{errorMessage(error)}</p>}
      <div className="card-grid">
        {plants.map((item) => (
          <div key={item.id} className="card">
            <Link to={`/plants/${item.id}`} className="card-link">
              <span className="card-media">
                <img src={assetUrl(item.image)} alt={item.name} />
              </span>
              <p className="card-title">{item.name}</p>
              <p className="card-price">{formatPrice(item.price)}</p>
            </Link>
            {item.onSale && <div className="sale-tag">Sale</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlantsPage;
