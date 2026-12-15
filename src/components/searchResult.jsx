import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { errorMessage } from "../api/client";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./searchResult.css";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const { data: results = [], isPending, isError, error } = useProducts({
    search: query || undefined,
  });

  if (!query) {
    return (
      <div className="search-results-page">
        <p>Type a plant, pot or tool into the search bar to get started.</p>
      </div>
    );
  }

  return (
    <div className="search-results-page">
      {isPending && <p>Searching for "{query}"...</p>}
      {isError && <p>{errorMessage(error)}</p>}
      {!isPending && results.length === 0 && <p>No products match your search query.</p>}
      <div className="card-grid">
        {results.map((item) => (
          <div key={item.id} className="card">
            <Link to={`/${item.category}/${item.id}`} className="card-link">
              <span className="card-media">
                <img src={assetUrl(item.image)} alt={item.name} />
              </span>
              <p className="card-title">{item.name}</p>
              <p className="card-desc">{item.description}</p>
              <p className="card-price">Price: {formatPrice(item.price)}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
