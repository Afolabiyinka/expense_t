import Aside from "../../pages/dashboard/Sidebar";
import { Navigate, Outlet } from "react-router-dom";
import Header from "../../pages/dashboard/Header";
import { useUser } from "../../features/user/hooks/UserContext";
import { Loader2 } from "lucide-react";

const AppLayout: React.FC = () => {
  const { isLoading, session } = useUser();
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" aria-label="Loading session" />
      </div>
    );
  }
  if (!session) return <Navigate to="/onboarding" replace />;

  return (
    <div className="flex flex-col lg:flex-row h-screen p-2">
      <aside className="lg:w-80">
        <Aside />
      </aside>

      <main className="w-full gap-2 flex flex-col md:p-4 p-2">
        <span className="w-full">
          <Header />
        </span>

        <div className="h-full w-full overflow-y-scroll p-1 md:p-3 rounded-2xl  bg-muted min-h-[85vh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
