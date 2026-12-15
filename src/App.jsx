import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/header";
import Login from "./components/login";
import Footer from "./components/footer";
import ToolsPage from "./components/toolsPage";
import ProductDetails from "./components/productDetails";
import PlantsPage from "./components/plants";
import Home from "./components/home";
import Sale from "./components/sale";
import SearchResults from "./components/searchResult";
import InfoPage from "./components/infoPage";
import { INFO_PAGES } from "./data/infoPages";
import NotFound from "./components/notFound";
import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/login") {
      document.body.classList.add("login-wallpaper");
    } else {
      document.body.classList.remove("login-wallpaper");
    }
    return () => document.body.classList.remove("login-wallpaper");
  }, [location.pathname]);

  return (
    <div className="app">
      {location.pathname !== "/login" && <Header />}
      <ScrollToTop />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/plants" element={<PlantsPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/sale" element={<Sale />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route
            path="/plants/:id"
            element={<ProductDetails category="plants" />}
          />
          <Route
            path="/tools/:id"
            element={<ProductDetails category="tools" />}
          />
          {INFO_PAGES.map((page) => (
            <Route
              key={page.slug}
              path={page.path}
              element={<InfoPage {...page} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer flush={location.pathname === "/"} />
    </div>
  );
}

export default App;
