import { Toaster } from "sonner";
import Aside from "../App/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Header from "../App/Header";

const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const storedUser = localStorage.getItem("storedUser");
    if (!storedUser) {
      navigate("/onboarding");
    }
  }, []);
  return (
    <div className="flex flex-col lg:flex-row h-screen p-2">
      <aside className="lg:w-80">
        <Aside />
      </aside>

      <main className="w-full gap-2 flex flex-col md:p-4 p-2">
        <span className="w-full">
          <Header />
        </span>

        <div className="h-full w-full overflow-y-scroll p-1 md:p-2 rounded-xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
