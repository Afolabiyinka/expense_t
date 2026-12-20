import { motion } from "framer-motion";
import CustomBtn from "./components/CustomBtn";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full px-6">
      <motion.div className="w-full max-w-2xl flex flex-col items-center text-center gap-6">
        {/* Eyebrow badge */}
        <motion.span
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          💸 Personal finance, simplified
        </motion.span>

        <motion.h1
          className="tracking-tight text-4xl sm:text-5xl font-extrabold  leading-[1.1]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Take charge of every
          <br />
          Naira you spend.
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg leading-relaxed text-neutral-500 max-w-md"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Gain deeper insights into your spending habits and make smarter
          financial decisions. Your money journey starts with awareness and ends
          with control.
        </motion.p>

        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <CustomBtn
            text="Get Started"
            linkpath="/onboarding"
            endIcon="ArrowRight"
          />
        </motion.span>
      </motion.div>
    </div>
  );
};

export default Home;
