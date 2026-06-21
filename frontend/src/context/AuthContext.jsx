import { createContext, useContext, useState, useEffect } from "react";
import { logoutUser, getCurrentUser } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // On mount, try to fetch current user using cookie-based auth
  useEffect(() => {
    let mounted = true;
    async function fetchUser() {
      try {
        const data = await getCurrentUser();
        if (mounted) setUser(data.user || null);
      } catch (err) {
        if (mounted) setUser(null);
      }
    }
    fetchUser();
    return () => (mounted = false);
  }, []);

  function login(userData) {
    setUser(userData);
  }

  async function logout() {
    await logoutUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
