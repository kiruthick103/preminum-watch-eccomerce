import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import Categories from "./components/Categories";
import Products from "./components/Products";
import OfferBanner from "./components/OfferBanner";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#0A0A0F] text-white font-sans">
      <Navbar />
      <Hero />
      <Brands />
      <Categories />
      <Products />
      <OfferBanner />
      <Reviews />
      <Footer />
    </div>
  );
}
