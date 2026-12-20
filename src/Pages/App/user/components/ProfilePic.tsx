import { useState, useEffect, useId, type ChangeEvent } from "react";
import { Tooltip } from "@mui/material";
import { Plus } from "lucide-react";
import useToastMessage from "../../../../libs/useToastMsg";

function ProfilePicUpload({ id }: { id?: string }) {
  const generatedId = useId();
  const inputId = id ?? `profile-upload-${generatedId}`;
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const { toastError, toastRequestError } = useToastMessage();

  useEffect(() => {
    const syncProfilePic = () => {
      setProfilePic(localStorage.getItem("profilePic"));
    };
    syncProfilePic();
    window.addEventListener("profilePicUpdated", syncProfilePic);
    return () => window.removeEventListener("profilePicUpdated", syncProfilePic);
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toastError("Choose an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      toastRequestError(reader.error, "Unable to read this image.");
    };
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        toastError("Unable to read this image.");
        return;
      }
      try {
        localStorage.setItem("profilePic", reader.result);
        setProfilePic(reader.result);
        window.dispatchEvent(new Event("profilePicUpdated"));
      } catch (error) {
        toastRequestError(error, "Unable to save this image on your device.");
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <Tooltip
      title={`${profilePic ? "Change Pic" : "Upload Pic"}`}
      placement="top"
      arrow
    >
      <div
        className="flex flex-col items-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        <label htmlFor={inputId} className="cursor-pointer">
          {profilePic ? (
            <img
              src={profilePic}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover hover:opacity-60"
            />
          ) : (
            <span
              className="w-10 h-10 rounded-full  flex items-center justify-center border border-custom-border  cursor-pointer font-bold"
            >
              <Plus />
            </span>
          )}
        </label>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="hidden"
        />
      </div>
    </Tooltip>
  );
}

export default ProfilePicUpload;
