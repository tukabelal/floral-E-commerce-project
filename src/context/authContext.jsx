import { createContext, useContext, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as authApi from "../api/auth";
import { authKeys } from "../api/queryKeys";
import { getToken, setToken } from "../api/token";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [hasToken, setHasToken] = useState(Boolean(getToken()));

  // The session is a normal query: the cached user is the signed-in user.
  const session = useQuery({
    queryKey: authKeys.session(),
    queryFn: authApi.me,
    enabled: hasToken,
    retry: false,
  });

  // A token the API rejects (expired, or the account was deleted) is cleared.
  useEffect(() => {
    if (!session.isError) return;
    setToken(null);
    setHasToken(false);
    queryClient.removeQueries({ queryKey: authKeys.session() });
  }, [session.isError, queryClient]);

  const loginMutation = useMutation({
    mutationFn: ({ email, password }) => authApi.login(email, password),
    onSuccess: ({ token, user }) => {
      setToken(token);
      setHasToken(true);
      // Put the signed-in user straight into the session cache.
      queryClient.setQueryData(authKeys.session(), { user });
    },
  });

  const signupMutation = useMutation({
    mutationFn: ({ name, email, password }) => authApi.signup(name, email, password),
    onSuccess: ({ token, user }) => {
      setToken(token);
      setHasToken(true);
      queryClient.setQueryData(authKeys.session(), { user });
    },
  });

  const deleteAccountMutation = useMutation({
    mutationFn: authApi.deleteAccount,
    onSuccess: () => {
      setToken(null);
      setHasToken(false);
      // Everything cached belonged to the account that just went away.
      queryClient.clear();
    },
  });

  const logout = () => {
    setToken(null);
    setHasToken(false);
    queryClient.removeQueries({ queryKey: authKeys.all });
  };

  const user = session.data?.user ?? null;

  const value = {
    user,
    isAuthenticated: Boolean(user),
    loading: hasToken && session.isFetching,
    login: loginMutation.mutateAsync,
    signup: signupMutation.mutateAsync,
    logout,
    removeAccount: deleteAccountMutation.mutateAsync,
    isSigningIn: loginMutation.isPending || signupMutation.isPending,
    isDeletingAccount: deleteAccountMutation.isPending,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
