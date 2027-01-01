import { useLoginMutation } from "../../redux/services/authApi";

export default function useLogin() {
  const [login, { isLoading, error }] = useLoginMutation();

  return {
    login,
    isLoading,
    error,
  };
}
