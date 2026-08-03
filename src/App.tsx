import React from "react";
import RoutesConfig from "./Config/routes-config";
import { useTheme } from "./store/useTheme";

const App = () => {
  const { theme } = useTheme();

  React.useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);
  return (
    <div className="font-[Inter]">
      <RoutesConfig />
    </div>
  );
};

export default App;
