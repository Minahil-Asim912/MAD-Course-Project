import React, { createContext } from "react";

export const ProductContext =
  createContext();

export const ProductProvider = ({
  children,
}) => {
  const products = [
    {
      id: 1,
      name: "Party Dress",
      price: 1499,
      category: "Women",
      image: require("../assets/dress1.png"),
    },

    {
      id: 2,
      name: "Formal Shirt",
      price: 1799,
      category: "Men",
      image: require("../assets/shirt1.png"),
    },

    {
      id: 3,
      name: "Luxury Perfume",
      price: 5999,
      category: "Fragrance",
      image: require("../assets/perfume1.png"),
    },

    {
      id: 4,
      name: "Mega Sale Item",
      price: 1499,
      category: "Sale",
      image: require("../assets/sale1.png"),
    },
  ];

  return (
    <ProductContext.Provider
      value={{ products }}
    >
      {children}
    </ProductContext.Provider>
  );
};