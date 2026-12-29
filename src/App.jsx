import { createBrowserRouter, RouterProvider } from "react-router";

import RootLayout from "./layout/RootLayout";
import Features from "./pages/Features";
import Login from "./pages/Login";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    path: "/",
    children: [
      { path: "/features", element: <Features /> },
      { path: "/login", element: <Login /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
