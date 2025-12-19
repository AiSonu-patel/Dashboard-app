import { createContext, useReducer } from "react";

export const ProductContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "UPDATE":
      return state.map((p) =>
        p.id === action.payload.id ? action.payload : p
      );
    case "DELETE":
      return state.filter((p) => p.id !== action.id);
    default:
      return state;
  }
};

export const ProductProvider = ({ children }) => {

  const [products, dispatch] = useReducer(reducer, []);
  
  return (
    <ProductContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
