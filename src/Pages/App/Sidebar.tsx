import { NavLink } from "react-router-dom";
import React, { useState } from "react";
import { Home, Tags, PieChart, Receipt } from "lucide-react";
import { useUser } from "./user/hooks/UserContext";
import expenseTLogo from "../../assets/Icons and Logos/Gemini_Generated_Image_iojhbviojhbviojh.png";
import ProfilePicUpload from "./user/components/ProfilePic";
import EditUserDetails from "./user/components/EditDetails";
import { motion } from "framer-motion";
import { useSidebarStore } from "../../store/useSidebar";

const Aside: React.FC = () => {
  const ASIDEITEMS = [
    { name: "Home", icon: Home, path: "/app/finances" },
    { name: "Expenses", icon: Receipt, path: "/app/transactions" },
    { name: "Graphs", icon: PieChart, path: "/app/graph" },
    { name: "Categories", icon: Tags, path: "/app/categories" },
  ];

  const { isOpen, closeSidebar } = useSidebarStore();
  const { user } = useUser();
  const [isEditingInfo, setEditingInfo] = useState<boolean>(false);

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="backdrop-blur-lg fixed z-30 w-full h-full block lg:hidden"
        />
      )}
      {/* Mobile Toggle Button */}

      {/* Sidebar */}
      <motion.div
        initial={{ x: -50 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeIn" }}
        className={`
          fixed top-0 left-0 z-30 h-[99%]  w-[17rem] rounded-3xl m-1
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0
          transition-transform duration-300 bg-background/40 ease-in-out
          lg:w-[17rem] w-[20rem] p-6 lg:p-4
           flex flex-col items-start justify-center gap-9
          
          
        `}
      >
        <div>
          <a href="/">
            <img
              src={expenseTLogo}
              alt=""
              className="h-12 rounded-full w-[13rem] mr-2"
            />
          </a>
        </div>

        <div className="w-full">
          <motion.div
            className="flex items-center justify-start z-50 mb-1 rounded-full w-full p-3 bg-muted cursor-pointer hover:bg-muted transition-all duration-300"
            onClick={() => setEditingInfo(true)}
            whileTap={{ scaleY: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="flex items-center gap-2">
              <ProfilePicUpload />
              <p className="">{user}</p>
            </span>
          </motion.div>

          <div>
            {isEditingInfo && (
              <EditUserDetails setEditingInfo={setEditingInfo} />
            )}
          </div>
        </div>

        <nav className="flex flex-col gap-3 w-full  rounded-xl p-2">
          {ASIDEITEMS.map((navlink) => (
            <NavLink
              onClick={closeSidebar}
              key={navlink.path}
              to={navlink.path}
              className="relative p-3 text-sm"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-foreground/95 border text-sm"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                        duration: 1,
                      }}
                    />
                  )}

                  <motion.span
                    // whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative z-10 flex items-center gap-2 ${isActive ? "text-background" : ""}`}
                  >
                    <navlink.icon className="stroke-[1px]" />
                    {navlink.name}
                  </motion.span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </motion.div>
    </>
  );
};

export default Aside;
