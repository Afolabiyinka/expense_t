import { useTheme } from "../../../store/useTheme";
import IconButton from "../../../pages/marketing/components/IconButton";

const ThemeToggle = () => {
  const { setTheme, theme } = useTheme();

  return (
    <IconButton
      icon={theme === "light" ? "Sun" : "Moon"}
      // className="cursor-pointer"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label="Toggle Theme"
    />
  );
};

export default ThemeToggle;
