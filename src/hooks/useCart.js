// src/hooks/useCart.js
import { useState, useEffect } from 'react';

export const useCart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const saveCart = (newCart) => {
    localStorage.setItem('cart', JSON.stringify(newCart));
    setCart(newCart);
  };

  const addToCart = (item) => {
    const existingItemIndex = cart.findIndex(i => i.id_lte === item.id_lte);
    
    let newCart;
    if (existingItemIndex >= 0) {
      newCart = [...cart];
      newCart[existingItemIndex].cantidad += item.cantidad;
      newCart[existingItemIndex].subtotal += item.subtotal;
    } else {
      newCart = [...cart, item];
    }
    
    saveCart(newCart);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id_lte !== id);
    saveCart(newCart);
  };

  const updateQuantity = (id, cantidad) => {
    const newCart = cart.map(item => {
      if (item.id_lte === id) {
        return {
          ...item,
          cantidad,
          subtotal: item.precio_kilo_salida * cantidad
        };
      }
      return item;
    });
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.subtotal, 0);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal
  };
};