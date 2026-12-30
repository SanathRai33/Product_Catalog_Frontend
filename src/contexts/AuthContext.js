import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const SESSION_DURATION = 5 * 60 * 1000;
const STORAGE_KEY = "adminSession";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [logstatus, setLogStatus] = useState(false);

  useEffect(() => {
    const storedSession = localStorage.getItem(STORAGE_KEY);

    if (storedSession) {
      const session = JSON.parse(storedSession);

      if (session.expiry > Date.now()) {
        setUser(session.user);
        setLogStatus(true);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (!logstatus) return;

    const storedSession = localStorage.getItem(STORAGE_KEY);

    if (!storedSession) return;

    const session = JSON.parse(storedSession);
    const remainingTime = session.expiry - Date.now();

    if (remainingTime <= 0) {
      Logout();
      return;
    }

    const timer = setTimeout(() => {
      Logout();
    }, remainingTime);

    return () => clearTimeout(timer);
  }, [logstatus]);

  const Login = (uid, pass, callback) => {
    const username = process.env.REACT_APP_AUTH_USERNAME;
    const password = process.env.REACT_APP_AUTH_PASSWORD;

    const flag = uid === username && pass === password;

    if (flag) {
      const adminUser = {
        username: uid,
        role: "admin",
      };

      const session = {
        user: adminUser,
        expiry: Date.now() + SESSION_DURATION,
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));

      setUser(adminUser);
      setLogStatus(true);
    }

    if (callback) {
      callback(flag);
    }
  };

  const Logout = (callback) => {
    localStorage.removeItem(STORAGE_KEY);

    setUser(null);
    setLogStatus(false);

    if (callback) {
      callback(false);
    }
  };

  return (
    <AuthContext.Provider value={{ logstatus, user, Login, Logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const UseAuth = () => {
  return useContext(AuthContext);
};
