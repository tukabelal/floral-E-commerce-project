import { Link } from "react-router-dom";
import "./infoPage.css";

function NotFound() {
  return (
    <div className="info-page">
      <h1>Page not found</h1>
      <p>That page is not part of the shop. The plants are still where you left them.</p>
      <Link to="/" className="info-back">
        Back to the shop
      </Link>
    </div>
  );
}

export default NotFound;
