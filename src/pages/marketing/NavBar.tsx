import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import eTLogo from "../../assets/Icons and Logos/Gemini_Generated_Image_iojhbviojhbviojh.png";
import { Button } from "@/components/ui/button";

interface NavItemsProps {
  onClick: () => void;
}

function NavItems({ onClick }: NavItemsProps) {
  const NAVLINKS = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contributors", path: "/contributors" },
  ];

  const location = useLocation();

  return (
    <nav>
      <ul className="flex flex-col gap-3 mt-12 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
        {NAVLINKS.map((navlink) => (
          <li key={navlink.name} className="text-sm font-medium">
            <Link
              to={navlink.path}
              onClick={onClick}
              className={`transition-colors ${
                location.pathname === navlink.path
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {navlink.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const NavBar = () => {
  const [openNav, setOpenNav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 13);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex justify-center w-full sticky top-0 z-50 px-4 pt-3">
      <motion.div
        transition={{ duration: 0.3 }}
        className={`flex items-center justify-between w-full lg:w-fit gap-6 p-3 px-6 rounded-full border border-border bg-background/80 backdrop-blur-md transition-shadow ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        <a href="/" className="shrink-0">
          <img src={eTLogo} alt="Logo" className="h-9 w-auto rounded-full" />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:block">
          <NavItems onClick={() => {}} />
        </div>

        {/* Mobile toggle */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-full lg:hidden"
          onClick={() => setOpenNav(!openNav)}
          aria-label="Toggle menu"
          aria-expanded={openNav}
        >
          {openNav ? (
            <X size={22} className="stroke-[1.5px] text-foreground" />
          ) : (
            <Menu size={22} className="stroke-[1.5px] text-foreground" />
          )}
        </Button>
      </motion.div>

      {/* Mobile nav dropdown */}
      <AnimatePresence>
        {openNav && (
          <motion.div
            className="lg:hidden absolute top-16 w-[90%] rounded-2xl border border-border bg-background p-4 shadow-sm"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <NavItems onClick={() => setOpenNav(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavBar;
