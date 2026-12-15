import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faMagnifyingGlass, faCartShopping } from "@fortawesome/free-solid-svg-icons";
import "./header.css";
import CartSidebar from "./CartSideBar";
import { useAuth } from "../context/authContext";
import { errorMessage } from "../api/client";
import { assetUrl } from "../utils/assetUrl";

function Header() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, removeAccount } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".account-container")) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const runSearch = () => {
    const query = searchQuery.trim();
    if (!query) return;
    navigate(`/search-results?q=${encodeURIComponent(query)}`);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Delete your account? This cannot be undone.")) return;

    try {
      await removeAccount();
      setIsDropdownOpen(false);
      navigate("/");
    } catch (error) {
      alert(errorMessage(error, "We could not delete your account. Please try again."));
    }
  };

  return (
    <div className="header">
      <div className="header-bar">
        <Link to="/" className="brand" aria-label="Bloom & Beyond home">
          <img
            className="logo2"
            src={assetUrl("/small logo for Bloom & Beyond plant shop.png")}
            alt="Bloom & Beyond Logo"
          />
          <span className="bloom2">
            Bloom &amp;
            <br />
            Beyond
          </span>
        </Link>
        <nav className="links" aria-label="Main">
          <Link to="/" className="home2">
            Home
          </Link>
          <Link to="/plants" className="plants">
            Plants
          </Link>
          <Link to="/tools" className="tools">
            Tools &amp; Pots
          </Link>
          <Link to="/sale" className="sale">
            Sale
          </Link>
        </nav>
        <div className="search-container">
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
            aria-label="Search products"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") runSearch();
            }}
          />
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            size="lg"
            className="search"
            role="button"
            aria-label="Search"
            aria-hidden={false}
            tabIndex={0}
            onClick={runSearch}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") runSearch();
            }}
          />
        </div>
        <div className="icons2">
          <div className="account-container">
            {isAuthenticated ? (
              <div className="logged-in">
                <div
                  className="log"
                  onClick={handleDropdownToggle}
                  role="button"
                  aria-label="Account menu"
                  aria-expanded={isDropdownOpen}
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") handleDropdownToggle();
                  }}
                >
                  <p className="loginn">{user?.name ? user.name.split(" ")[0] : "Account"}</p>
                  <FontAwesomeIcon icon={faUser} size="lg" className="user2" />
                </div>
                {isDropdownOpen && (
                  <div className="dropdown-menu" role="menu">
                    <span onClick={handleLogout} className="dropdown-item" role="menuitem">
                      Log Out
                    </span>
                    <span onClick={handleDeleteAccount} className="dropdown-item" role="menuitem">
                      Delete Account
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div
                className="log"
                onClick={() => navigate("/login")}
                role="button"
                aria-label="Log in"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") navigate("/login");
                }}
              >
                <p className="loginn">Log In</p>
                <FontAwesomeIcon icon={faUser} size="lg" className="user2" />
              </div>
            )}
          </div>
          <FontAwesomeIcon
            icon={faCartShopping}
            size="lg"
            className="cart"
            role="button"
            aria-label="Open cart"
            aria-hidden={false}
            tabIndex={0}
            onClick={toggleSidebar}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") toggleSidebar();
            }}
          />
        </div>
      </div>
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <CartSidebar />
      </div>
      {isSidebarOpen && <div className="overlay" onClick={closeSidebar}></div>}
    </div>
  );
}

export default Header;
