import { IconButton } from "@mui/material";
import CustomInput from "../../components/CustomInput";
import { useUser } from "./user/hooks/UserContext";
import { Settings } from "lucide-react";

const Header = () => {
  const { user } = useUser();

  return (
    <div className="p-2 border-b w-full h-full flex justify-between items-center">
      <h1 className="font-bold text-xl">Welcome, {user} 👋</h1>

      <div className="flex gap-2 items-center">
        <CustomInput startIcon="Search" placeholder="Search here" value="" />
        <IconButton size="medium">
          <Settings />
        </IconButton>
      </div>
    </div>
  );
};

export default Header;
