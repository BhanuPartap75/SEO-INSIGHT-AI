import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import api from "../api/axios";

interface User {
  _id: string;
  name: string;
  email: string;
  plan: string;
  analysisCount?: number;
}

interface AppContextType {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  // api: AxiosInstance;

  login: (
    email: string,
    password: string,
  ) => Promise<{
    success: boolean;
    message?: string;
  }>;

  register: (
    name: string,
    email: string,
    password: string,
  ) => Promise<{
    success: boolean;
    message?: string;
  }>;

  logout: () => Promise<void>;

  refreshAccessToken: () => Promise<string | null>;

  loadUser: (token: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const [accessToken, setAccessToken] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  //---------------------------------------------------
  // Refresh Access Token
  //---------------------------------------------------

const refreshAccessToken = async (): Promise<string | null> => {

    try {

        const { data } =
            await api.get("/api/auth/refresh");

        setAccessToken(data.accessToken);

        await loadUser(data.accessToken);

        return data.accessToken;

    } catch {

        setAccessToken(null);

        setUser(null);

        return null;

    }

}

  //---------------------------------------------------
  // Load Current User
  //---------------------------------------------------

  const loadUser = async (token: string) => {
    try {
  if (!token) {
    return;
}
      const { data } = await api.get("/api/auth/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setUser(data.user);
      }
    } catch {
      setUser(null);
    }

    
  };

  //---------------------------------------------------
  // Login
  //---------------------------------------------------

  const login = async (email: string, password: string) => {
    try {
      const { data } = await api.post("/api/auth/login", {
        email,
        password,
      });

      if (data.success) {


      const token = data.accessToken;

setAccessToken(token);

await loadUser(token);

return {
    success: true,
    message: "Login Successful"
};
      }

      return {
        success: false,
        message: data.message,
      };
    } catch (err: unknown) {

    if (axios.isAxiosError(err)) {

        return {
            success: false,
            message:
                err.response?.data?.message ||
                "Login Failed"
        };

    }

    return {
        success: false,
        message: "Login Failed"
    };

}
  };

  //---------------------------------------------------
  // Register
  //---------------------------------------------------

  const register = async (name: string, email: string, password: string) => {
    try {
      const { data } = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });

      return {
        success: data.success,
        message: data.message,
      };
    }catch (err: unknown) {

    if (axios.isAxiosError(err)) {

        return {
            success: false,
            message:
                err.response?.data?.message ||
                "Registration Failed"
        };

    }

    return {
        success: false,
        message: "Registration Failed"
    };

}
  };

  //---------------------------------------------------
  // Logout
  //---------------------------------------------------

  const logout = async () => {
    setUser(null);

    setAccessToken(null);
    try {
      await api.post("/api/auth/logout");
    } catch (err) {
         console.log(err);
    }

  };

  //---------------------------------------------------

  useEffect(() => {
   const initialize = async () => {

    await refreshAccessToken();

    setLoading(false);

};

    initialize();
  }, []);

  //---------------------------------------------------

  const value: AppContextType = {
    user,
    accessToken,
    loading,
    login,
    register,
    logout,
    refreshAccessToken,
    loadUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }

  return context;
}

export default AppContext;
