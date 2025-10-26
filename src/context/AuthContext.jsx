import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const MOCK_USERS_KEY = 'ticketapp_users';
const SESSION_KEY = 'ticketapp_session';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(SESSION_KEY));

  // Signup: saves user to localStorage
  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already exists' };
    }
    users.push({ email, password });
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
    return { success: true };
  };

  // Login: checks credentials
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const userToken = 'mock-token-' + Date.now(); // generate a mock token
      localStorage.setItem(SESSION_KEY, userToken);
      setToken(userToken);
      return { success: true };
    } else {
      return { success: false, message: 'Invalid email or password' };
    }
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
