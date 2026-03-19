import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { Pet, PetInProgress } from "@/types/pets.types";
import React, {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import toast from "react-hot-toast";
import { petSchema } from "@/app/mis-mascotas/agregar/schemas/schemas";

interface PetContextType {
  pets: Pet[];
  loading: boolean;
  getPets: () => void;
  handleValidation: (data: PetInProgress) => void;
  errors: Partial<Record<keyof PetInProgress, string>>;
}

const PetContext = createContext<PetContextType | undefined>(undefined);

export const PetProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { userData } = useContext(AuthContext);
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<
    Partial<Record<keyof PetInProgress, string>>
  >({});

  const getPets = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/pets");
      setPets(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userData) getPets();
  }, [userData]);

  const handleValidation = (data: PetInProgress) => {
    const result = petSchema.safeParse(data);
    if (!result.success) {
      const formattedErrors = result.error.format();
      const newErrors: Partial<Record<keyof PetInProgress, string>> = {};

      // Type assertion to handle dynamic keys
      const errorKeys = Object.keys(formattedErrors) as Array<
        keyof typeof formattedErrors
      >;
      errorKeys.forEach((key) => {
        const error = formattedErrors[key];
        if (
          error &&
          "_errors" in error &&
          Array.isArray(error._errors) &&
          error._errors.length > 0
        ) {
          newErrors[key as keyof PetInProgress] = error._errors[0];
        }
      });

      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  return (
    <PetContext.Provider
      value={{ pets, loading, getPets, handleValidation, errors }}
    >
      {children}
    </PetContext.Provider>
  );
};

export const usePets = (): PetContextType => {
  const context = useContext(PetContext);
  if (context === undefined) {
    throw new Error("usePets must be used within a PetProvider");
  }
  return context;
};
