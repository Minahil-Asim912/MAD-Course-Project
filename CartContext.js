// context/CartContext.js

import React, {
  createContext,
  useState,
} from "react";

export const CartContext =
  createContext();

export const CartProvider = ({
  children,
}) => {
  const [cartItems, setCartItems] =
    useState([]);

  // ADD TO CART
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Check same product + same size
      const existingItem =
        prevItems.find(
          (item) =>
            item.id === product.id &&
            item.size === product.size
        );

      // If already exists increase quantity
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id &&
          item.size === product.size
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      // Otherwise add new product
      return [...prevItems, product];
    });
  };

  // REMOVE
  const removeFromCart = (cartId) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          item.cartId !== cartId
      )
    );
  };

  // INCREASE
  const increaseQuantity = (
    cartId
  ) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartId === cartId
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  // DECREASE
  const decreaseQuantity = (
    cartId
  ) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartId === cartId
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};