import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Gallery from "./components/Gallery";

function App() {
  return (
    <div>
      <Header name="Кава Едвард Кшиштофович" />
      <Content />
      <Gallery />
    </div>
  );
}

export default App;
