import { Box, ThemeProvider } from "@mui/material";
import "./App.css";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { appTheme } from "./config/theme";
import { createBrowserRouter, RouterProvider } from "react-router";

const Home = () => {
  return <Box>Home</Box>;
};

const About = () => {
  return <Box>About</Box>;
};

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/about",
    Component: About,
  },
]);

export const App = () => (
  <ThemeProvider theme={appTheme}>
    <Box
      component="main"
      sx={{
        height: "100vh",
        backgroundColor: (theme) => theme.palette.grey[900],
      }}
    >
      <Header />
      <Layout>
        <RouterProvider router={router}></RouterProvider>
      </Layout>
    </Box>
  </ThemeProvider>
);
