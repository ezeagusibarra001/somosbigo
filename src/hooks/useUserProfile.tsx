import { api } from "@/config/axios.config";
import { ApiUser } from "@/types/api.types";
import { AboutUser, UserProfile } from "@/types/userRegistration.types";
import { uploadFileToServer } from "@/utils/app/images";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const useUserProfile = (
  userData: ApiUser | null,
  handleChange: (updates: Partial<AboutUser>) => void
) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loading, setLoading] = useState(false);

  const getUserProfile = useCallback(async () => {
    try {
      const { data } = await api.get("/users/current");
      const userProfile: UserProfile = data.resource;
      setUserProfile(userProfile);
      handleChange({
        email: userProfile.email,
        firstName: userProfile.firstName,
        lastName: userProfile.lastName,
        dni: userProfile.dni,
        sex: userProfile.sex,
        photoUrl: userProfile.photoUrl,
        phone: userProfile.phone,
        birthday: userProfile.birthday || "",
        locations: userProfile.locations.length
          ? userProfile.locations.map((location) => ({
              address: location.address,
              postalCode: location.postalCode,
              lat: location.lat,
              lng: location.lng,
              id: location.id,
            }))
          : [{ address: "", postalCode: "", lat: "", lng: "" }],
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  const saveUserProfile = async (aboutUser: AboutUser) => {
    try {
      setLoading(true);
      const photoUrl = await uploadFileToServer(aboutUser?.photoUrl);
      await api.put("/users/current", {
        ...aboutUser,
        birthday: aboutUser?.birthday,
        photoUrl: photoUrl,
        displayName: userProfile?.displayName,
        locations: aboutUser?.locations.map((location) => ({
          address: location.address,
          postalCode: location.postalCode,
          lat: +location.lat!,
          lng: +location.lng!,
          id: location.id || null,
        })),
      });
      toast.success("Perfil guardado exitosamente");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userData) getUserProfile();
  }, [userData]);

  return { loadingProfile, loading, saveUserProfile };
};
