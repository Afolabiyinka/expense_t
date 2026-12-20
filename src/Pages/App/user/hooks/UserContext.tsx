import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseClient, isSupabaseConfigured } from "../../../../lib/supabase";
import useToastMessage from "../../../../libs/useToastMsg";

type AuthMode = "sign-in" | "sign-up";

interface UserContextProps {
  user: string;
  session: Session | null;
  isLoading: boolean;
  isSubmitting: boolean;
  isConfigured: boolean;
  authMessage: string;
  submitAuth: (
    email: string,
    password: string,
    displayName: string,
    mode: AuthMode
  ) => Promise<boolean>;
  updateDisplayName: (displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const UserContext = createContext<UserContextProps | null>(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const { toastRequestError } = useToastMessage();

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }

    const supabase = getSupabaseClient();
    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) {
        setSession(nextSession);
        setIsLoading(false);
      }
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        toastRequestError(error, "Unable to restore your session. Please sign in again.");
      }
      setSession(data.session);
      setIsLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const submitAuth = async (
    email: string,
    password: string,
    displayName: string,
    mode: AuthMode
  ) => {
    setAuthMessage("");
    setIsSubmitting(true);

    try {
      const supabase = getSupabaseClient();
      const { data, error } =
        mode === "sign-up"
          ? await supabase.auth.signUp({
              email,
              password,
              options: { data: { display_name: displayName.trim() } },
            })
          : await supabase.auth.signInWithPassword({ email, password });

      if (error) throw error;
      if (mode === "sign-up" && !data.session) {
        setAuthMessage(
          "Check your email to confirm your account, then sign in."
        );
        return false;
      }

      setSession(data.session);
      return Boolean(data.session);
    } catch (error) {
      toastRequestError(
        error,
        mode === "sign-up"
          ? "We couldn't create your account. Check your details and try again."
          : "We couldn't sign you in. Check your email and password."
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateDisplayName = async (displayName: string) => {
    const { data, error } = await getSupabaseClient().auth.updateUser({
      data: { display_name: displayName.trim() },
    });
    if (error) throw error;
    if (data.user) {
      setSession((current) =>
        current ? { ...current, user: data.user } : current
      );
    }
  };

  const signOut = async () => {
    const { error } = await getSupabaseClient().auth.signOut();
    if (error) throw error;
    localStorage.removeItem("profilePic");
    setSession(null);
  };

  const displayName = session?.user.user_metadata.display_name;
  const user =
    (typeof displayName === "string" && displayName) ||
    session?.user.email?.split("@")[0] ||
    "";

  return (
    <UserContext.Provider
      value={{
        user,
        session,
        isLoading,
        isSubmitting,
        isConfigured: isSupabaseConfigured,
        authMessage,
        submitAuth,
        updateDisplayName,
        signOut,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
