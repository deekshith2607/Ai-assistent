import { createContext, useContext, useEffect, useState } from "react";
import { ID } from "appwrite";
import { account } from "../services/appwrite.js";

const AuthContext = createContext(null);

const Authprovider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(() => localStorage.getItem("verdant-theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("verdant-theme", theme);
  }, [theme]);

  useEffect(() => {
    const checkSession = async () => {
      try {
        
        const currentUser = await account.get();
        setUser(currentUser);
        
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError("");

    try {
      if (!email?.trim() || !password) {
        throw new Error("Enter your email address and password.");
      }

      await account.createEmailPasswordSession({
        email: email.trim(),
        password,
      });

      const currentUser = await account.get();
      setUser(currentUser);
      return currentUser;
    } catch (err) {
      setError(err.message || "Unable to log in.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    setError("");

    try {
      if (!name?.trim() || !email?.trim() || !password) {
        throw new Error("Enter your name, email address, and password.");
      }

      await account.create({
        userId: ID.unique(),
        email: email.trim(),
        password,
        name: name.trim(),
      });

      await account.createEmailPasswordSession({
        email: email.trim(),
        password,
      });

      const currentUser = await account.get();
      setUser(currentUser);
      return currentUser;
    } catch (err) {
      setError(err.message || "Unable to create your account.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError("");

    try {
      await account.deleteSession({ sessionId: "current" });
      setUser(null);
    } catch (err) {
      setError(err.message || "Unable to log out.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, theme, setTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default Authprovider;
