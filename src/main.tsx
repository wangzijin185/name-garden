import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Home from "./Home";
import Admin from "./Admin";
import Result from "./Result";
import "./style.css";

function App() {
  const [route, setRoute] = useState(location.hash);
  useEffect(() => {
    const update = () => setRoute(location.hash);
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  if (route.startsWith("#/admin")) return <Admin />;
  if (route.startsWith("#/result/")) return <Result id={route.slice(9).split("?")[0]} />;
  return <Home />;
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
