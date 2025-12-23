import React from "react";
import Header from "./components/common/Header";
import Layout from "./components/common/Layout";
import HomePage from "./components/pages/HomePage";

const App = () => {
  return (
    <div>
      <div>
        <Header />
        <HomePage />
      </div>
    </div>
  );
};

export default App;
