import { Outlet } from "react-router";
import "./App.css";
import { Sidebar } from "./components/Sidebar/Sidebar.tsx";
import { CardsResumo } from "./components/CardsResumo/CardsResumo.tsx";

function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "24px" }}>
       <CardsResumo income={15600} expense={9000} />
        <Outlet />
      </main>
    </div>
  );
}

export default App;
