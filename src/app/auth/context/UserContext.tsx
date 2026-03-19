import { AboutUser } from "@/types/userRegistration.types";
import { createContext, ReactNode, useContext, useState } from "react";

type UserContextType = {
  aboutUser?: AboutUser;
  setAboutUser: (aboutUser: AboutUser) => void;
  handleChange: (updates: Partial<AboutUser>) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

type UserContextProviderProps = {
  children: ReactNode;
};

export const UserContextProvider: React.FC<UserContextProviderProps> = ({
  children,
}) => {
  const [aboutUser, setAboutUser] = useState<AboutUser>({
    photoUrl: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    locations: [],
  });

  const handleChange = (updates: Partial<AboutUser>) => {
    setAboutUser({ ...aboutUser, ...updates } as AboutUser);
  };

  const contextValue: UserContextType = {
    aboutUser,
    setAboutUser,
    handleChange,
  };

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used within a UserContextProvider");
  }

  return context;
};
