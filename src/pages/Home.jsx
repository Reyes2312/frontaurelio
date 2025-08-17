import React from "react";
import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import Promotions from "../components/Promotions";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="home">
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <Categories />
      <Promotions />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default Home;
