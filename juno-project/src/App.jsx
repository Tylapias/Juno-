import { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ZonasRisco from "./pages/ZonasRisco";
import Checkin from "./pages/Checkin";

export default function App() {
  const [page, setPage] = useState("home");

  function renderPage() {
    switch (page) {
      case "login":
        return <Login setPage={setPage} />;
      case "dashboard":
        return <Dashboard setPage={setPage} />;
      case "mapa":
        return <ZonasRisco setPage={setPage} />;
      case "checkin":
        return <Checkin setPage={setPage} />;
      default:
        return <Home setPage={setPage} />;
    }
  }

  return renderPage();
}