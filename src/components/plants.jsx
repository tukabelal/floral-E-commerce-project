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
      <div className="tools-grid">
        {plants.map((item) => (
          <div key={item.id} className="grid-item">
            <Link to={`/plants/${item.id}`}>
              <img src={assetUrl(item.image)} alt={item.name} className="tool-image" />
              <p>{item.name}</p>
              <p>{formatPrice(item.price)}</p>
              {item.onSale && <div className="sale-tag">Sale</div>}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlantsPage;
