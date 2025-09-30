import Header from "./components/Header";
import Guitar from "./components/Guitar";
import { useState } from "react";
import { db } from "./data/db";
import { useEffect } from "react";


function App() {

  const initialCart = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }

  const [ data ] = useState(db);
  const [ cart, setCart ] = useState(initialCart());

  const MAX_ITEMS = 10;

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

  useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])

  return (
    <>
      <Header 
        cart={cart} 
        decreaseQuantity={decreaseQuantity}
        increaseQuantity={increaseQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            data.map( guitar => (
              <Guitar 
                key={guitar.id}
                guitar={guitar}
                addToCart={addToCart}
              />
            ))
          }
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
