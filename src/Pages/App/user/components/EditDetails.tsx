import { useEffect, useState, type FormEvent } from "react";
import ProfilePicUpload from "./ProfilePic";
import { useUser } from "../hooks/UserContext";
import CustomBtn from "../../../Website/Components/CustomBtn";
import CustomInput from "../../../../components/CustomInput";
import useToastMessage from "../../../../libs/useToastMsg";
import Modal from "../../../../components/Modal";

interface EditUserDetailsProps {
  open: boolean;
  onClose: () => void;
}

const EditUserDetails = ({ open, onClose }: EditUserDetailsProps) => {
  const { user, updateDisplayName, signOut } = useUser();
  const [displayName, setDisplayName] = useState(user);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const { toastError, toastSuccess, toastRequestError } = useToastMessage();
  const isBusy = isSaving || isSigningOut;

  useEffect(() => {
    if (open) setDisplayName(user);
  }, [open, user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = displayName.trim();
    if (!name) {
      toastError("Enter your name before saving.");
      return;
    }

    setIsSaving(true);
    try {
      await updateDisplayName(name);
      toastSuccess("Your name was updated.");
      onClose();
    } catch (error) {
      toastRequestError(error, "Unable to update your name. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
    } catch (error) {
      toastRequestError(error, "Unable to sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Edit your details"
      onClose={onClose}
      isCloseDisabled={isBusy}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <ProfilePicUpload id="profile-pic" />
          <label htmlFor="profile-pic" className="cursor-pointer text-sm">
            Change profile picture
          </label>
        </div>

        <label htmlFor="profile-display-name" className="text-sm">
          Display name
        </label>
        <CustomInput
          id="profile-display-name"
          type="text"
          value={displayName}
          startIcon="User"
          onChange={setDisplayName}
        />

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <CustomBtn
            startIcon="LogOut"
            text={isSigningOut ? "Signing out…" : "Sign out"}
            type="button"
            variant="destructive"
            loading={isSigningOut}
            disabled={isSaving}
            onClick={() => void handleSignOut()}
          />
          <CustomBtn
            startIcon={isSaving ? undefined : "Save"}
            text={isSaving ? "Saving…" : "Save changes"}
            type="submit"
            loading={isSaving}
            disabled={isSigningOut}
          />
        </div>
      </form>
    </Modal>
  );
};

export default EditUserDetails;
