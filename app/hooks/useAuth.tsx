import { useContext } from 'react';
import { AuthContext } from '../context/authContext';

function useAuth() {
  const context = useContext(AuthContext)!;
  if (!context) {
    throw new Error('useAuth  AuthProvider indisponible');
  }

    const { user, logout,login, isAuthenticated ,setUserContext} = context;
  
    return { user, logout, login, isAuthenticated, setUserContext };
}

export default useAuth;