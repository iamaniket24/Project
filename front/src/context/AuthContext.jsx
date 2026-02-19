import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try {
        const userData = JSON.parse(stored)
        console.log('Restored user from localStorage:', userData)
        setUser(userData)
      } catch (err) {
        console.error('Failed to parse stored user:', err)
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  // Derived state
  const isAuthenticated = !!user;

  // REGISTER
  const register = async (userData) => {
    try {
      const res = await fetch("http://localhost:8080/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
      });

      if (!res.ok) {
        throw new Error("Registration failed");
      }

      return await res.json();
    } catch (error) {
      console.error("Register error:", error.message);
      return null;
    }
  };

  // LOGIN
  const authenticateUser = async (email, password) => {
    try {
      const res = await fetch("http://localhost:8080/users");

      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await res.json();

      const foundUser = users.find(
        u => u.email === email && u.password === password
      );

      return foundUser || null;
    } catch (error) {
      console.error("Auth error:", error.message);
      return null;
    }
  };

  // SET USER AFTER LOGIN
  const login = (userData) => {
    console.log('AuthContext.login called with:', userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    console.log('User state updated, isAuthenticated should now be:', !!userData)
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('authToken')
    setUser(null)
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading,
      register,
      authenticateUser,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
