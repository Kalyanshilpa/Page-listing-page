import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import "./App.css";

function App() {
 const [products, setProducts] = useState([]);
const [filteredProducts, setFilteredProducts] = useState([]);
const [selectedCategory, setSelectedCategory] = useState(null);
const [sortType, setSortType] = useState("RECOMMENDED");
  const [showFilter, setShowFilter] = useState(true);

  // Fetch products
  useEffect(() => {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
      setProducts(data);
      setFilteredProducts(data); 
    });
}, []);
  

useEffect(() => {
  let temp = [...products];

  
  if (selectedCategory) {
    temp = temp.filter(item => item.category === selectedCategory);
  }

  
  if (sortType === "PRICE : LOW TO HIGH") {
    temp.sort((a, b) => a.price - b.price);
  } else if (sortType === "PRICE : HIGH TO LOW") {
    temp.sort((a, b) => b.price - a.price);
  }

  setFilteredProducts(temp);
}, [selectedCategory, sortType, products]);
    


  return (
    <div>
      <Header />
      <Hero />

      <TopBar
        toggleFilter={() => setShowFilter(!showFilter)}
        setSortType={setSortType}
      />

      <div className="main-layout">
        {showFilter && (
          <Sidebar setSelectedCategory={setSelectedCategory} />
        )}

        <ProductGrid products={filteredProducts} />
       
      </div>
       <Footer />
    </div>
  );
}

export default App;