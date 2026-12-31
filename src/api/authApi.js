import supabase from "../../lib/supabase";

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(
      error.message || "Something went wrong when trying to log in.",
    );
  }

  return data;
}
