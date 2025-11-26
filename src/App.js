import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import data from './Products.json'

function App() {
  const [products]=useState(data);
  const [init , count]=useState(0);
  

  return (
    <>
     <div className="logo"></div>
        <div className="banner"></div>
        <div className="viewcart" id="viewcart">
            <button >View Cart {init}</button>
        </div>
     <div className='products'>
      {products.map((product)=>(
        <div key={product.id}>
          <div className='img'>
            <img src={product.image} alt={product.Name}></img>
          </div>
          <div className='details'>
            {product.name}<br/>
            Price : {product.Price}<br/>
            <button onClick={()=>count(init+1)}>ADD TO CART</button>
            <button onClick={()=>count(init-1)}>REMOVE FROM CART</button>
          </div>
  </div>
      ))}
     </div>
    </>
  

  );
}

export default App;
