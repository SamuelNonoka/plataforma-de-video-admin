import { Box, ThemeProvider, Typography } from "@mui/material";
import "./App.css";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { appTheme } from "./config/theme";
import { createBrowserRouter, RouterProvider } from "react-router";
import { CategoryList } from "./features/categories/ListCategory";
import { CategoryCreate } from "./features/categories/CreateCategory";
import { CategoryEdit } from "./features/categories/EditCategory";

const router = createBrowserRouter([
  {
    path: "/",
    Component: CategoryList,
  },
  {
    path: "/categories",
    Component: CategoryList,
  },
  {
    path: "/categories/create",
    Component: CategoryCreate,
  },
  {
    path: "/categories/:id/edit",
    Component: CategoryEdit,
  },
  {
    path: "*",
    element: (
      <Box sx={{ color: "white " }}>
        <Typography variant="h1">404</Typography>
        <Typography variant="h1">Page not found</Typography>
      </Box>
    ),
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
