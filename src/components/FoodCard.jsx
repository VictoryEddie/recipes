import React from "react";
import Btn from "./Button";

// function FoodCard(props) {
//   return (
//     <div style={{ maxWidth: "200px", padding: "20px", background: "#ccc" }}>
//       <h1>{props.name}</h1>

//       <p>{props.desc}</p>
//       <p>{props.price}</p>
//     </div>
//   );
// }

function FoodCard({ name = "Any food", desc, price, image }) {
  return (
    <div className="product-card">
      {image && <img src={image} alt={name} className="product-card-img" />}
      <div className="product-card-content">
        <h3>{name}</h3>
        <p>{desc}</p>
        <span className="product-card-price">${price}</span>
        <div style={{ marginTop: "1rem" }}>
          <Btn>Add to Cart</Btn>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
