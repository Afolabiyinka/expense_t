import { motion } from "framer-motion";
import ProfilePicUpload from "./ProfilePic";
import { useUser } from "../hooks/UserContext";
import CustomBtn from "../../../Website/Components/CustomBtn";
import CustomInput from "../../../../components/CustomInput";

interface editUserProps {
  setEditingInfo: React.Dispatch<React.SetStateAction<boolean>>;
}
const EditUserDetails = ({ setEditingInfo }: editUserProps) => {
  const { user, setUser, handleUser } = useUser();

  return (
    <motion.form
      className="border border-gray-300 p-5 rounded-3xl bg-white absolute  z-50 flex text-center flex-col justify-start items-start gap-5 w-full min-w-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setEditingInfo(false);
      }}
      initial={{ y: -100 }}
      animate={{ y: -100 }}
      transition={{ delay: 0.1, duration: 0.5 }}
    >
      <h1 className="text-xl ">Edit your details</h1>
      <span className="flex gap-2 items-center">
        <ProfilePicUpload id="profile-pic" />
        <label htmlFor="profile-pic">Profile Pic</label>
      </span>
      <CustomInput
        type="text"
        value={user}
        startIcon="User"
        onChange={(e) => setUser(e)}
      />
      <span className="flex  gap-3  items-center  w-full bg-white">
        <CustomBtn startIcon="LogOut" type="button" />

        <CustomBtn startIcon="Save" text="Save Changes" type="submit" />
      </span>
    </motion.form>
  );
};
export default EditUserDetails;
