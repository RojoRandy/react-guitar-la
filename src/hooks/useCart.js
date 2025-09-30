import { useState, useEffect } from "react";
import { db } from "../data/db";
import { useMemo } from "react";

export default function useCart () {


  const MAX_ITEMS = 10;
  const initialCart = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }

  const [ data ] = useState(db);
  const [ cart, setCart ] = useState(initialCart());


  useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])

  function addToCart(newItem) {
    const itemExists = cart.findIndex( item => item.id === newItem.id );

    if ( itemExists >= 0 ) {
      if(cart[itemExists].quantity >= MAX_ITEMS) return;


      const newCart = [...cart];
      newCart[itemExists].quantity += 1;
      setCart(newCart);
    } else {
      newItem.quantity = 1;
      setCart([...cart, newItem] )
    }
  }

  function decreaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }

      return item;
    })

    setCart(updatedCart);
  }

  function increaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity < MAX_ITEMS) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    })

    setCart(updatedCart);
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }


  const isEmpty = useMemo(() => cart.length === 0, [cart]);
  const totalPrice = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);



  return {
    data,
    cart,

    isEmpty,
    totalPrice,

    addToCart,
    decreaseQuantity,
    increaseQuantity,
    removeFromCart,
    clearCart
  }
}