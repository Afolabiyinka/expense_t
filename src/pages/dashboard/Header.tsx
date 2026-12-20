import { useState } from "react";
import { useUser } from "../../features/user/hooks/UserContext";
import ThemeToggle from "../../features/user/components/ThemeToggle";
import IconButton from "../marketing/components/IconButton";
import { useSidebarStore } from "../../store/useSidebar";
import { useIsMobile } from "../../hooks/useMobile";
import { useTransactionsHook } from "../../features/finance/hooks/FinancesContext";
import { Input } from "@/components/ui/input";

const Header = () => {
  const { user } = useUser();
  const { isOpen, toggleSidebar } = useSidebarStore();
  const isMobile = useIsMobile();
  const { searchQuery, setSearchQuery } = useTransactionsHook();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleSearch = () => {
    if (isSearchOpen) setSearchQuery("");
    setIsSearchOpen((open) => !open);
  };

  return (
    <div className="flex h-full w-full items-center justify-between gap-2 p-2">
      <h1
        className={`${isSearchOpen ? "hidden sm:block" : ""} truncate text-sm tracking-wide md:text-2xl`}
      >
        Welcome, {user} 👋
      </h1>

      <div className="ml-auto flex min-w-0 items-center gap-2">
        {isSearchOpen && (
          <Input
            autoFocus
            type="search"
            aria-label="Search transactions"
            placeholder="Search transactions"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="h-10 w-32 rounded-full bg-background sm:w-40 md:w-56"
          />
        )}
        <IconButton
          icon={isSearchOpen ? "X" : "Search"}
          aria-label={isSearchOpen ? "Close transaction search" : "Search transactions"}
          aria-expanded={isSearchOpen}
          onClick={toggleSearch}
        />
        {isMobile && (
          <IconButton
            icon={isOpen ? "X" : "Sidebar"}
            aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
            onClick={toggleSidebar}
          />
        )}
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Header;
