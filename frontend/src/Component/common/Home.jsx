import React from "react";
import Slider from "./Slider";
import DealsOffers from "./DealsOffers";
import TrendingGadgets from "./TrendingGadgets";
import Productsgridmanagement from "./Productsgridmanagement";
import ProductsShowcase from "./ProductsShowcase";
import Header from "./Header";
import Footer from "./Footer";

function Home() {
  return (
    <>
      <Header />
      <Slider />
      <DealsOffers />
      <TrendingGadgets />
      <ProductsShowcase />
      <Productsgridmanagement />
      <Footer />
    </>
  );
}

export default Home;
