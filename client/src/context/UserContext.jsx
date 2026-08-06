import { createContext, useState, useEffect } from "react";

import { GetUser } from "../api/UserApi.js";
import Loader from "../components/Loader.jsx";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getUser() {
    try {
      const res = await GetUser();
      setUser(res.data.data);
    } catch (err) {
      console.log(err);
      setUser(null);
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, getUser, loading }}>
      {children}
    </UserContext.Provider>
  );
}
