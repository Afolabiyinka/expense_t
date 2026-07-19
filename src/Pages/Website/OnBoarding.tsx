import welcomeSvg from "../../assets/Svg/undraw_welcome-aboard_y4e9.svg";
import { motion } from "framer-motion";
import { useUser } from "../App/user/hooks/UserContext";
import { Navigate } from "react-router-dom";
import ProfilePicUpload from "../App/user/components/ProfilePic";
import CustomInput from "../../components/CustomInput";
import CustomBtn from "./Components/CustomBtn";
import { useEffect } from "react";

const OnBoarding: React.FC = () => {
  const { setUser, handleUser } = useUser();
  const user = localStorage.getItem("storedUser") as string;

  if (user) {
    return <Navigate to={"/app/finances"} replace />;
  }
  return (
    <motion.div className="h-full  w-full flex flex-col min-h-screen justify-center items-center lg:flex-row gap-6 lg:gap-0 px-3 lg:px-10  border">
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
          No sign-up needed your data is stored safely on your device🔐
        </motion.p>

        <form className="flex flex-col gap-4" onSubmit={handleUser}>
          <label htmlFor="name" className="text-xl">
            What should we call you? 👤
          </label>
          <span className="flex gap-3 items-center">
            <ProfilePicUpload />
            <CustomInput
              startIcon="User"
              type="text"
              value={user}
              onChange={(e) => setUser(e)}
              placeholder="Eg Richard"
            />
          </span>
          <CustomBtn text="Continue" type="submit" />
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
