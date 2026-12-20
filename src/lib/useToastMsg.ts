import { toast } from "sonner";

function toastSuccess(message: string) {
  toast.dismiss();
  toast.success(message);
}

function toastError(message: string) {
  toast.dismiss();
  toast.error(message);
}

function toastLoading(message: string) {
  toast.dismiss();
  toast.loading(message);
}

function toastRequestError(error: unknown, message: string) {
  if (import.meta.env.DEV) {
    console.error("Request failed:", error);
  }
  toast.dismiss();
  toast.error(message);
}

export default function useToastMessage() {
  return {
    toastSuccess,
    toastError,
    toastLoading,
    toastRequestError,
  };
}
