import { Route, Routes, Navigate, useLocation  } from "react-router";

import UrlsPage from "./pages/UrlsPage";
import AuthPage from "./pages/AuthPage";
import Navbar from "./Components/navbar";
import MyUrlsPage from "./pages/MyUrlsPage";

import ProtectedRoute from "./Components/ProtectedRoute";
import { useAuth } from "./hooks/useAuth";

function App() {
  const { isSignedIn } = useAuth();
  const location = useLocation();

    const showNavbar = isSignedIn && location.pathname !== "/auth";

  return (
    <div className="min-h-screen w-full bg-base-100">
       {showNavbar && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            isSignedIn ? <UrlsPage /> : <Navigate to="/auth" replace />
          }
        />

        <Route
          path="/auth"
          element={
            isSignedIn ? <Navigate to="/" replace /> : <AuthPage />
          }
        />

        <Route
          path="/my-urls"
          element={
            <ProtectedRoute>
              <MyUrlsPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;