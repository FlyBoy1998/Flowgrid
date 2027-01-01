import { Outlet } from "react-router";
import GlobalStyles from "../styles/GlobalStyles";

import MainNavigation from "../components/navigation/MainNavigation";

export default function RootLayout() {
  return (
    <>
      <GlobalStyles />
      <MainNavigation />
      <Outlet />
    </>
  );
}
