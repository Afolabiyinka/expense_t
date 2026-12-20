import MainLayout from "../../pages/marketing/layouts/MainLayout";
import Features from "../../pages/marketing/Features";
import Pricing from "../../pages/marketing/Pricing";
import NotFound from "../../pages/dashboard/NotFound";
import OnBoarding from "../../pages/marketing/OnBoarding";
import { UserProvider } from "../../features/user/hooks/UserContext";
import AppLayout from "../layouts/AppLayout";
import { FinanceProvider } from "../../features/finance/hooks/FinancesContext";
import Finances from "../../pages/dashboard/finances/Finances";
import AllExpense from "../../pages/dashboard/finances/layouts/AllExpense";
import Categories from "../../pages/dashboard/categories/Categories";
import MainLayoutPages from "../../pages/marketing/MainLayoutPages";
import Graphs from "../../pages/dashboard/Graphs";
import { RouteObject } from "react-router-dom";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: () => (
      <UserProvider>
        <MainLayout />
      </UserProvider>
    ),
    children: [
      {
        index: true,
        Component: MainLayoutPages,
      },
      {
        path: "features",
        Component: Features,
      },
      {
        path: "pricing",
        Component: Pricing,
      },
      {
        path: "*",
        Component: NotFound,
      },
      {
        path: "onboarding",
        Component: OnBoarding,
      },
    ],
  },
  {
    path: "/app",
    Component: () => (
      <UserProvider>
        <FinanceProvider>
          <AppLayout />
        </FinanceProvider>
      </UserProvider>
    ),
    children: [
      { index: true, Component: Finances },
      { path: "finances", Component: Finances },
      { path: "transactions", Component: Finances },
      { path: "categories", Component: Categories },
      { path: "graph", Component: Graphs },
      {
        path: "*",
        Component: () => <NotFound />,
      },
    ],
  },
];

export default routes;
