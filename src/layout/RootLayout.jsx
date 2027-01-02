import { Outlet } from "react-router";
import GlobalStyles from "../styles/GlobalStyles";
import styled from "styled-components";

import MainNavigation from "../components/navigation/MainNavigation";

const StyledRootLayout = styled.div`
  padding: 0 8rem;
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr;
`;

export default function RootLayout() {
  return (
    <StyledRootLayout>
      <GlobalStyles />
      <MainNavigation />
      <Outlet />
    </StyledRootLayout>
  );
}
