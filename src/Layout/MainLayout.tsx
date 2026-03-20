import { Outlet } from "react-router-dom";
import Navbar from "../Component/Navbar";


function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Contenido */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
