import { Route, Routes } from "react-router";
import UrlsPage from "./pages/UrlsPage";
import AuthPage from "./pages/AuthPage";
import Navbar from "./Components/navbar";
import MyUrlsPage from "./pages/MyUrlsPage";


function App() {
  return (
    <div className="min-h-screen w-full bg-base-100">

      <main className="w-full max-w-7xl mx-auto">
        <Navbar />
        <Routes>
          <Route path="/" element={<UrlsPage />} />
          <Route path="/my-urls" element={<MyUrlsPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App; 