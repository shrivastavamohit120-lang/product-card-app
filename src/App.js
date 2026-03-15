import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div>

      <ProductCard 
        name="Laptop"
        price="55000"
        inStock={true}
      />

      <ProductCard 
        name="Headphones"
        price="2000"
        inStock={false}
      />

      <ProductCard 
        name="Smartphone"
        price="30000"
        inStock={true}
      />

    </div>
  );
}

export default App;