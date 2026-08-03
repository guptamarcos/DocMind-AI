import { createContext, useState, useEffect } from "react";

import { GetUser } from "../api/AuthApi.js";
import Loader from "../components/Loader.jsx";

export const UserContext = createContext();

export function UserContextProvider({ children }) {
  const [user, setUser] = useState(null);

  async function getUser() {
    try {
      const res = await GetUser();
      console.log(res?.data);
      setUser(res?.data?.user);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, getUser }}>
      {children}
    </UserContext.Provider>
  );
}
