import {
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";

import Compress from "./pages/Compress";

import JpgToPdf from "./pages/JpgToPdf";

import RemoveBg from "./pages/RemoveBg";

import Resize from "./pages/Resize";

export default function App() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200">

      <Navbar />

      <div className="grid md:grid-cols-4 gap-6 p-8">

        <Sidebar />

        <div className="md:col-span-3">

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/compress"
              element={<Compress />}
            />

            <Route
              path="/jpg-to-pdf"
              element={<JpgToPdf />}
            />

            <Route
              path="/remove-bg"
              element={<RemoveBg />}
            />

            <Route
              path="/resize"
              element={<Resize />}
            />

          </Routes>

        </div>

      </div>

    </div>

  );

}