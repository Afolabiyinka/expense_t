import { LoaderCircle } from "lucide-react";

const Loader = () => (
  <div
    role="status"
    aria-label="Loading"
    className="fixed inset-0 z-50 flex items-center justify-center bg-background/80"
  >
    <LoaderCircle className="size-8 animate-spin text-primary" />
  </div>
);

export default Loader;
