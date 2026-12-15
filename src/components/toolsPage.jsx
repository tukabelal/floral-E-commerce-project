import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { errorMessage } from "../api/client";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./toolsPage.css";

function ToolsPage() {
  const { data: tools = [], isPending, isError, error } = useProducts({ category: "tools" });

  return (
    <div className="tools-page">
      <h1>Tools & Pots</h1>
      {isPending && <p>Loading tools and pots...</p>}
      {isError && <p>{errorMessage(error)}</p>}
      <div className="card-grid">
        {tools.map((item) => (
          <div key={item.id} className="card">
            <Link to={`/tools/${item.id}`} className="card-link">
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

export default ToolsPage;
