import { useState, useEffect, useId, type ChangeEvent } from "react";
import { Plus } from "lucide-react";
import useToastMessage from "../../../lib/useToastMsg";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <label
            htmlFor={inputId}
            tabIndex={0}
            role="button"
            aria-label={profilePic ? "Change profile picture" : "Upload profile picture"}
            className="cursor-pointer"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                event.stopPropagation();
                document.getElementById(inputId)?.click();
              }
            }}
          >
            <Avatar size="lg">
              <AvatarImage src={profilePic ?? undefined} alt="Profile" />
              <AvatarFallback>
                <Plus />
              </AvatarFallback>
            </Avatar>
          </label>
        </TooltipTrigger>
        <TooltipContent>
          {profilePic ? "Change picture" : "Upload picture"}
        </TooltipContent>
      </Tooltip>
      <Input
        id={inputId}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </>
  );
}

export default ProfilePicUpload;
