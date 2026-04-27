import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./components/Pages/HomePage/Home.Page";
import DashBoardHomePage from "./components/Pages/DashBoardPage/DashboardHomePage/DashBordHome.Page";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/dashboard" element={<DashBoardHomePage />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
