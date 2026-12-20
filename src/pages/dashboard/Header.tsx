import { useUser } from "../../features/user/hooks/UserContext";
import { Search, Settings } from "lucide-react";
import ThemeToggle from "../../features/user/components/ThemeToggle";
import IconButton from "../marketing/components/IconButton";
import { useSidebarStore } from "../../store/useSidebar";
import { useIsMobile } from "../../hooks/useMobile";

const Header = () => {
  const { user } = useUser();
  const { isOpen, toggleSidebar } = useSidebarStore();
  const isMobile = useIsMobile();

  return (
    <div className="p-2 w-full h-full flex justify-between items-center">
      <h1 className="tracking-wide text-sm  md:text-2xl">Welcome, {user} 👋</h1>

      <div className="flex gap-2 items-center">
        <IconButton icon="Search" />
        {isMobile && (
          <IconButton icon={isOpen ? "X" : "Sidebar"} onClick={toggleSidebar} />
        )}
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Header;
