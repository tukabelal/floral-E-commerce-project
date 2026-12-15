import { Link } from "react-router-dom";
import "./infoPage.css";

function InfoPage({ title, body }) {
  return (
    <div className="info-page">
      <h1>{title}</h1>
      {body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <Link to="/" className="info-back">
        Back to the shop
      </Link>
    </div>
  );
}

export default InfoPage;
