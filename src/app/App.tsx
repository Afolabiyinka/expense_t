import React from "react";
import RoutesConfig from "./router/RoutesConfig";
import { useTheme } from "../store/useTheme";
import { Toaster } from "sonner";

const App = () => {
  const { theme } = useTheme();

  React.useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);
  return (
    <div className="">
      <RoutesConfig />
      <Toaster position="top-right" richColors />
    </div>
  );
};

export default App;
