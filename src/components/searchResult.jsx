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
        <div className="results-grid">
          <p>Type a plant, pot or tool into the search bar to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results-page">
      {isPending && <p>Searching for "{query}"...</p>}
      {isError && <p>{errorMessage(error)}</p>}
      <div className="results-grid">
        {!isPending && results.length === 0 && <p>No products match your search query.</p>}
        {results.map((item) => (
          <div key={item.id} className="result-item">
            <Link to={`/${item.category}/${item.id}`} className="result-link">
              <img src={assetUrl(item.image)} alt={item.name} className="result-image" />
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <p>Price: {formatPrice(item.price)}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
