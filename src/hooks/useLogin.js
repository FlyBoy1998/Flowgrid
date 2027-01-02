import { useLoginMutation } from "../../redux/services/authApi";

export default function useLogin() {
  const [login, { isLoading, isSuccess, error }] = useLoginMutation();

  return {
    login,
    isLoading,
    isSuccess,
    error,
  };
}
