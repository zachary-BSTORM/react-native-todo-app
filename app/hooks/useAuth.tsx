import { useContext } from 'react';
import { AuthContext } from '../context/authContext';

function useAuth() {
  const context = useContext(AuthContext)!;

    const { user, logout,login, isAuthenticated ,setUserContext} = context;
  
    return { user, logout, login, isAuthenticated, setUserContext };
}

export default useAuth;