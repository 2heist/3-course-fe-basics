import React from "react";

function GoodsCard(props) {
  return (
    <div className="goods-card">
      <img src={props.image} alt={props.name} />
      <h4>{props.name}</h4>
      <p>Cost: {props.price} grn</p>
    </div>
  );
}

export default GoodsCard;
