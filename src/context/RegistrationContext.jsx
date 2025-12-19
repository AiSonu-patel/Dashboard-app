import { createContext, useState } from "react";

export const RegistrationContext = createContext();

export const RegistrationProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    personal: {},
    address: {},
    document: {}
  });

  return (
    <RegistrationContext.Provider
      value={{ users, setUsers, formData, setFormData }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};
