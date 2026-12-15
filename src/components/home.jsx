import { Link } from "react-router-dom";
import Slideshow from "./slideshow";
import { useProducts } from "../hooks/useProducts";
import { errorMessage } from "../api/client";
import { assetUrl, formatPrice } from "../utils/assetUrl";
import "./home.css";

const SLIDES = [
  "/plants/Chlorophytum Variegatum - Spider Plant - 19 x 60cm (1).jpeg",
  "/toolsPots/Olly & Rose Charcoal Grey Black Plant Pot 25cm Large Textured Washed Finish Outdoor and Indoor Plant Pot Planter for Flowers and Plants.jpeg",
  "/plants/Fibre Clay Plant Pots Indoor_Outdoor Modern Contemporary Flower Pot Planters Patio Decking Lawn Doorstep Porch Houseplant Shrub Topiary Bush Plant Pot Clay Planters (Grey, Small).jpeg",
  "/plants/Greeneria Round Sleek Black Ceramic Centerpiece Planter Pot - Modern Decorative Indoor Outdoor 5_ H x 12_ Flower Pot.jpeg",
  "/toolsPots/White Flower Pot With Stand _ Hobby Lobby _ 1725639.jpeg",
  "/plants/LuxenHome Round Tapered 9_2_ H House Planter, Indoor_Outdoor Black.jpeg",
  "/toolsPots/977225d6-90c8-423e-9963-3349cba56437.jpeg",
];

const Home = () => {
  const { data: best = [], isPending, isError, error } = useProducts({ bestSeller: true });

  return (
    <div className="home">
      <div>
        <img
          src={assetUrl("/spacejoy-mweDhudGmIc-unsplash.jpg")}
          className="pic"
          alt="Decorative background"
        />
        <div className="footer2">
          <h2 className="text">
            The Essentials for Your
            <br /> Plant Passion and Beyond
          </h2>
          <Link to="/plants" className="linkk">
            <h4>Shop Plants</h4>
          </Link>
        </div>
      </div>
      <Slideshow images={SLIDES.map(assetUrl)} interval={4000} />
      <div className="best-seller">
        <h1 className="best">Best Seller</h1>
        <div className="plants-grid">
          {isPending && <p>Loading best sellers...</p>}
          {isError && <p>{errorMessage(error)}</p>}
          {best.map((item) => (
              <div key={item.id} className="grid-item">
                <Link to={`/${item.category}/${item.id}`}>
                  <img
                    src={assetUrl(item.image)}
                    alt={item.name}
                    className="plants-image"
                  />
                  <p>{item.name}</p>
                  <p>{formatPrice(item.price)}</p>
                  {item.onSale && <div className="sale-tag">Sale</div>}
                </Link>
              </div>
            ))}
        </div>
      </div>
      <div className="seller">
        <img
          src={assetUrl("/a beautiful woman in her thirties .png")}
          className="woman"
          alt="Bloom Founder"
        />
        <span className="amelia">Amelia Delos, Bloom&Beyond Founder</span>
        <div className="seller-text">
          <span className="effort">
            Effortless Indoor
            <br /> Gardening
          </span>
          <br />
          This is the space to introduce the business and what it has to offer.
          <br />
          Define the qualities and values that make it unique.
          <br />
          <br /> This is the space to introduce visitors to the business or
          brand.
          <br /> Briefly explain who's behind it, what it does, and what makes
          it unique. <br />
          Share its core values and what this site has to offer.
        </div>
      </div>
    </div>
  );
};

export default Home;
