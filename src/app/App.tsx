import React from "react";
import RoutesConfig from "./router/RoutesConfig";
import { useTheme } from "../store/useTheme";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const App = () => {
  const { theme } = useTheme();

  React.useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);
  return (
    <TooltipProvider>
      <RoutesConfig />
      <Toaster position="top-right" richColors />
    </TooltipProvider>
  );
};

export default App;
