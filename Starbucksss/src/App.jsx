import React from "react";
import ProductProvider from "./Context/DataProvider";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./AppRouter";

const App = () => {
  return (
    <ProductProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ProductProvider>
  );
};

export default App;
