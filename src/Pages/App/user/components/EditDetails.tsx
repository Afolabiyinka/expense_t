import { motion } from "framer-motion";
import ProfilePicUpload from "./ProfilePic";
import { useUser } from "../hooks/UserContext";
import CustomBtn from "../../../Website/Components/CustomBtn";
import CustomInput from "../../../../components/CustomInput";
import { useState } from "react";
import useToastMessage from "../../../../libs/useToastMsg";

interface editUserProps {
  setEditingInfo: React.Dispatch<React.SetStateAction<boolean>>;
}
const EditUserDetails = ({ setEditingInfo }: editUserProps) => {
  const { user, updateDisplayName, signOut } = useUser();
  const [displayName, setDisplayName] = useState(user);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const { toastError, toastSuccess } = useToastMessage();

  return (
    <motion.form
      className="border bg-muted p-5 rounded-3xl  absolute  z-50 flex text-center flex-col justify-start items-start gap-5 w-full min-w-sm"
      onSubmit={async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
          await updateDisplayName(displayName);
          toastSuccess("Your name was updated.");
          setEditingInfo(false);
        } catch (error) {
          toastError(
            error instanceof Error ? error.message : "Unable to update your name."
          );
        } finally {
          setIsSaving(false);
        }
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
        value={displayName}
        startIcon="User"
        onChange={setDisplayName}
      />
      <span className="flex  gap-3  items-center  w-full">
        <CustomBtn
          startIcon="LogOut"
          text="Sign out"
          type="button"
          variant="destructive"
          loading={isSigningOut}
          disabled={isSaving}
          onClick={async () => {
            setIsSigningOut(true);
            try {
              await signOut();
            } catch (error) {
              toastError(
                error instanceof Error ? error.message : "Unable to sign out."
              );
            } finally {
              setIsSigningOut(false);
            }
          }}
        />

        <CustomBtn
          startIcon="Save"
          text={isSaving ? "Saving…" : "Save Changes"}
          type="submit"
          loading={isSaving}
          disabled={isSigningOut}
        />
      </span>
    </motion.form>
  );
};
export default EditUserDetails;
