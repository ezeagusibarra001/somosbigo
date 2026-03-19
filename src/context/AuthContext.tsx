import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  SetStateAction,
  Dispatch,
  Suspense,
} from "react";
import { api } from "@/config/axios.config";
import OfflineScreen from "@/app/components/OfflineScreen";
import { ApiUser } from "@/types/api.types";

interface AuthProviderProps {
  children: ReactNode;
}

interface AuthContextType {
  loading: boolean;
  userData: ApiUser | null;
  setUserData: Dispatch<SetStateAction<ApiUser | null>>;
  getUserData: () => void;
  logout: () => Promise<void>;
  authenticated: boolean;
  setAuthenticated: (auth: boolean) => void;
  unreadNotifications: number;
  getUnreadNotifications: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  loading: true,
  userData: null,
  setUserData: () => {},
  getUserData: () => {},
  logout: async () => {},
  authenticated: false,
  setAuthenticated: () => {},
  unreadNotifications: 0,
  getUnreadNotifications: async () => {},
});

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [userData, setUserData] = useState<ApiUser | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  const logout = async () => {
    await api.delete("/auth/logout");
    sessionStorage.removeItem("mp-modal-dismissed");
    setUserData(null);
    setLoading(false);
    await handleAuthentication();
  };

  const getUserData = async () => {
    const { data } = await api.get("/users/current");

    setUserData(data.resource);
  };

  const getUnreadNotifications = async () => {
    const { data } = await api.get("/notifications/unread-count");
    setUnreadNotifications(data.resource);
  };

  useEffect(() => {
    if (userData) {
      getUnreadNotifications();
    }
  }, [userData]);

  const handleAuthentication = async () => {
    const { data } = await api.get("/auth");
    setAuthenticated(data.resource);
    if (data.resource) {
      await getUserData();
    }
  };

  useEffect(() => {
    handleAuthentication();
  }, [authenticated]);

  return (
    <AuthContext.Provider
      value={{
        loading,
        userData,
        setUserData,
        getUserData,
        logout,
        authenticated,
        setAuthenticated,
        unreadNotifications,
        getUnreadNotifications,
      }}
    >
      <Suspense fallback={<OfflineScreen />}>{children}</Suspense>
    </AuthContext.Provider>
  );
};

export default AuthProvider;
