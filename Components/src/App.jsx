import React, { useState } from "react";
import Card from "./Card/Cards";

const App = () => {
  const [fetched_data, set_fetched_data] = useState([]);

  const fetching = () => {
    fetch("https://fakestoreapi.com/products")
      .then((d) => {
        return d.json();
      })
      .then((f_d) => {
        console.log(f_d);
        set_fetched_data(f_d);
      });
  };

  fetching();

  return (
    <div>
      <Card data={fetched_data} />
    </div>
  );
};

export default App;