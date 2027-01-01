import { useGetCurrentUserQuery } from "../../redux/services/authApi";

export default function useUser() {
  const { data: user, isLoading } = useGetCurrentUserQuery();

  return {
    user,
    isLoading,
    isAuthenicated: user?.role === "authenticated",
  };
}
