import React from 'react'
import{createContext, useContext, useState} from 'react'

const Authorized = createContext();

export default function AuthorProvider({children}) {

    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    const Login = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    }

    const Logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    }


  return (
    <Authorized.Provider value={{user, Login, Logout}}>
      {children}
    </Authorized.Provider>
  )
}
  export const useAuth = () => useContext(Authorized);

