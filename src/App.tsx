import { Box, ThemeProvider, createTheme } from "@mui/material";
import "./App.css";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";

const theme = createTheme({});

export const App = () => (
  <ThemeProvider theme={theme}>
    <Box component="main" sx={{ height: "100vh", backgroundColor: "white" }}>
      <Header />
      <Layout>
        <h1>Olá MUndo</h1>
      </Layout>
    </Box>
  </ThemeProvider>
);
