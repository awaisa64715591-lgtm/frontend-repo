import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({children}) => {
// export const AppProvider = (props) => {
  const [user, setUser] = useState("Guest");

  const login = (name) => {
    setUser(name);
  };

  const logout = () => {
    setUser("Guest");
  };

  return (
    <AppContext.Provider value={{ user, login, logout }}>
      {children}
      {/* {props.children} */}
    </AppContext.Provider>
  );
}