import { useState } from "react";
import { myContext } from "./myContext";

export const MyContextProvider = ({ children }) => {
  const [cart, setcart] = useState([]);
  const allObj = {
    cart,
    setcart,
  };

  return <myContext.Provider value={allObj}>{children}</myContext.Provider>;
};