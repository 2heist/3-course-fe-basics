import React from "react";
import GoodsCard from "./GoodsCard";

const goods = [
  { id: 1, name: "Apple", price: 15, image: "/img/apple.svg" },
  { id: 2, name: "Pear", price: 20, image: "/img/pear.svg" },
  { id: 3, name: "Grape", price: 25, image: "/img/grape.svg" },
  { id: 4, name: "Peach", price: 18, image: "/img/peach.svg" },
  { id: 5, name: "Banana", price: 30, image: "/img/banana.svg" },
  { id: 6, name: "Orange", price: 22, image: "/img/orange.svg" },
];

function Gallery() {
  return (
    <section>
      <h3>Галерея товарів</h3>
      <div className="gallery">
        {goods.map((g) => (
          <GoodsCard key={g.id} image={g.image} name={g.name} price={g.price} />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
