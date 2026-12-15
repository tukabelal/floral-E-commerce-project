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
      <div className="tools-grid">
        {tools.map((item) => (
          <div key={item.id} className="grid-item">
            <Link to={`/tools/${item.id}`}>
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

export default ToolsPage;
