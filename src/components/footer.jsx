import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { assetUrl } from "../utils/assetUrl";
import "./footer.css";

function Footer({ flush = false }) {
  const location = useLocation();

  const isLogin = location.pathname === "/login";

  const footerStyle = {
    backgroundColor: isLogin ? "black" : "#E1FABF",
  };

  const linkStyle = {
    color: isLogin ? "white" : "#3F4E18",
  };

  const textStyle = {
    color: isLogin ? "white" : "#3F4E18",
  };

  return (
    <div className={`footer${flush ? " footer-flush" : ""}`} style={footerStyle}>
      <div className="footer-inner">
        <div className="footer-top">
          <Link to="/" className="footer-brand">
            <img
              src={assetUrl("/small logo for Bloom & Beyond plant shop.png")}
              className="logo"
              alt="Bloom & Beyond Logo"
            />
            <span className="blooom" style={textStyle}>
              Bloom &amp;
              <br />
              Beyond
            </span>
          </Link>

          <div className="footer-newsletter">
            <span id="join" style={textStyle}>
              Join Our Garden
            </span>
            <p className="head" style={textStyle}>
              We'll tell you about monthly drops and plant care tips. <br />
              No spam, we promise.
            </p>
            <div className="newsletter-field">
              <input
                type="text"
                className="email2"
                placeholder="Enter Email "
                aria-label="Email address"
              />
              <FontAwesomeIcon
                icon={faPaperPlane}
                size="sm"
                className="send"
                style={linkStyle}
              />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <nav className="footer-links" aria-label="Footer">
            <Link to="/about" className="about" style={linkStyle}>
              About Us
            </Link>
            <Link to="/privacy" className="privacy" style={linkStyle}>
              Privacy Policy
            </Link>
            <Link to="/terms" className="terms" style={linkStyle}>
              Terms &amp; Conditions
            </Link>
            <Link to="/shipping" className="shipping" style={linkStyle}>
              Shipping Policy
            </Link>
            <Link to="/refund" className="refund" style={linkStyle}>
              Refund Policy
            </Link>
            <Link to="/customer-service" className="custSer" style={linkStyle}>
              Customer Service
            </Link>
          </nav>
          <div className="icons" style={linkStyle}>
            <FontAwesomeIcon icon={faFacebook} size="xl" className="facebook" />
            <FontAwesomeIcon icon={faInstagram} size="xl" className="instagram" />
            <FontAwesomeIcon icon={faTwitter} size="xl" className="twitter" />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Footer;
