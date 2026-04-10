import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Page Transition Wrapper
function PageTransition({ children }) {
  const location = useLocation();
  
  return (
    <div 
      key={location.pathname} 
      className="opacity-0 translate-y-4 opacity-100 translate-y-0 transition-all duration-500 ease-out"
    >
      {children}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-emerald-50/30">
          <Navbar />

          <main className="flex-grow pt-24 md:pt-20 lg:pt-16 overflow-auto scroll-smooth">
            <PageTransition>
              <Routes>
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Home />
                    </ProtectedRoute>
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            </PageTransition>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
