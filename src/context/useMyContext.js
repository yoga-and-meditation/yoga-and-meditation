import { useContext } from "react";
import { myContext } from "./myContext";

export const useMyContext = () => useContext(myContext);
