import { BrowserRouter } from "react-router-dom";
import MainRouter from "./MainRouter.jsx";
import "./index.css";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <MainRouter />
    </BrowserRouter>
  );
}
