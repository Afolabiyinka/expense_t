import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import welcomeSvg from "../../assets/Svg/undraw_welcome-aboard_y4e9.svg";
import { useUser } from "../App/user/hooks/UserContext";
import ProfilePicUpload from "../App/user/components/ProfilePic";
import CustomInput from "../../components/CustomInput";
import CustomBtn from "./Components/CustomBtn";

const OnBoarding: React.FC = () => {
  const {
    session,
    isLoading,
    isSubmitting,
    isConfigured,
    authError,
    authMessage,
    submitAuth,
  } = useUser();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"sign-up" | "sign-in">("sign-up");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" aria-label="Loading session" />
      </div>
    );
  }
  if (session) return <Navigate to="/app/finances" replace />;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const authenticated = await submitAuth(email, password, displayName, mode);
    if (authenticated) navigate("/app/finances");
  };

  return (
    <motion.div className="h-full w-full flex flex-col min-h-screen justify-center items-center lg:flex-row gap-6 lg:gap-0 px-3 lg:px-10">
      <motion.div
        className="w-full h-full lg:w-1/2 flex flex-col mt-6 gap-4 lg:gap-6 justify-center items-center text-center"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl md:text-3xl">Welcome Aboard!👋</h1>
        <motion.p
          className="md:text-xl"
          initial={{ y: -12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Sign in to securely access your expenses on any device.
        </motion.p>

        <form className="flex flex-col gap-4 w-full max-w-sm" onSubmit={handleSubmit}>
          <label htmlFor="email" className="text-xl">
            {mode === "sign-up" ? "Create your account" : "Welcome back"}
          </label>
          {mode === "sign-up" && (
            <>
              <span className="flex gap-3 items-center">
                <ProfilePicUpload />
                <CustomInput
                  startIcon="User"
                  type="text"
                  value={displayName}
                  onChange={setDisplayName}
                  placeholder="What should we call you?"
                />
              </span>
            </>
          )}
          <CustomInput
            id="email"
            startIcon="Mail"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="Email"
          />
          <CustomInput
            id="password"
            startIcon="Lock"
            type="password"
            minLength={6}
            value={password}
            onChange={setPassword}
            placeholder="Password (at least 6 characters)"
          />
          {!isConfigured && (
            <p role="alert" className="text-sm text-red-600">
              Supabase is not configured. Add the project URL and publishable
              key to your local environment before signing in.
            </p>
          )}
          {authError && (
            <p role="alert" className="text-sm text-red-600">
              {authError}
            </p>
          )}
          {authMessage && (
            <p role="status" className="text-sm text-green-700">
              {authMessage}
            </p>
          )}
          <CustomBtn
            text={isSubmitting ? "Please wait…" : mode === "sign-up" ? "Create account" : "Sign in"}
            type="submit"
            disabled={!isConfigured || isSubmitting}
            loading={isSubmitting}
          />
          <button
            type="button"
            className="text-sm underline"
            onClick={() => setMode(mode === "sign-up" ? "sign-in" : "sign-up")}
          >
            {mode === "sign-up"
              ? "Already have an account? Sign in"
              : "New here? Create an account"}
          </button>
        </form>
      </motion.div>
      <motion.div
        className="w-full md:w-1/2 flex justify-center items-center p-8 md:p-12"
        initial={{ y: -30 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={welcomeSvg}
          alt="Welcome aboard animation"
          className="w-full max-w-xs md:max-w-sm lg:max-w-md object-contain"
        />
      </motion.div>
    </motion.div>
  );
};

export default OnBoarding;
