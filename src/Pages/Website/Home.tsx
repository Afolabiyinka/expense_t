import { motion } from "framer-motion";
import CustomBtn from "./Components/CustomBtn";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen  w-full gap-6 lg:gap-0 px-3 py-[8rem]">
      {/* Left Text Section */}
      <motion.div className="w-full lg:w-1/2 flex flex-col items-center justify-center gap-6 text-center">
        <motion.h1
          className="tracking-tight text-4xl font-extrabold leading-[1.1]"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Take Charge of Every <br />
          Naira You Spend.
        </motion.h1>
        <motion.p
          className="text-md lg:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 "
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Gain deeper insights into your spending habits and make smarter
          financial decisions. Your money journey starts with awareness and ends
          with control. 📊
        </motion.p>
        <motion.span
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <CustomBtn
            text={`Get Started`}
            linkpath={`/onboarding`}
            endIcon="ArrowRight"
          />
        </motion.span>
      </motion.div>
    </div>
  );
};

export default Home;
