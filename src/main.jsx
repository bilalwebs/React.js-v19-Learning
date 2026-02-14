import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
// import Pratice from "./Pratice";
import './index.css'
// import App from './App.jsx'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App/>
    {/* <Pratice /> */}
  </StrictMode>,
);
