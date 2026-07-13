import React from "react";
import "./Cards.css";
const Card = ({ data }) => {
  console.log(data);
  return (
    <div>
      <div className="container">
        <div className="cards">
          {data.map((e) => {
            let { id, title, image, category, price } = e;
            return (
              <div className="card">
                <h1>{id}</h1>
                <h2>{title}</h2>
                <img src={image} alt="loading image" />
                <h3>{category}</h3>
                <h4>{[price]}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Card;
