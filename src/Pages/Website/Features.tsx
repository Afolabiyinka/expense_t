import { motion } from "framer-motion";
import { Banknote, PiggyBank, Users } from "lucide-react";
import featuresSvg from "../../assets/Svg/undraw_personal-goals_f9bb.svg";
import React from "react";

const Features: React.FC = () => {
  const perks = [
    {
      name: "Spend with peace of mind",
      desc: "Think more clearly and stress less about every transaction.",
      icon: Banknote,
    },
    {
      name: "Save toward real goals",
      desc: "Build up funds for that house, car, or whatever's next for you.",
      icon: PiggyBank,
    },
    {
      name: "Budget together",
      desc: "Track shared expenses and stay aligned with family or friends.",
      icon: Users,
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, x: -24 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 14,
      },
    },
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 px-6 md:px-12 lg:px-20 py-16 w-full min-h-screen items-center justify-center">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          className="flex flex-col gap-3 w-full lg:w-1/2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {perks.map(({ icon: Icon, name, desc }) => (
            <motion.div
              variants={itemVariants}
              key={name}
              className="flex gap-4 items-start p-4 rounded-xl hover:border hover:bg-muted/10 transition-colors"
            >
              <span className="shrink-0 rounded-md border  bg-muted p-2.5">
                <Icon size={20} className="stroke-[1.5px]" />
              </span>
              <span>
                <h3 className="font-semibold text-muted-foreground">{name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="w-full lg:w-1/2 flex items-center justify-center"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <img
            src={featuresSvg}
            alt="Illustration showing goal setting and personal finance tracking"
            className="w-full max-w-sm object-contain"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Features;
