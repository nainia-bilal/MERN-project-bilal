import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Hero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to MyApp</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          A modern authentication system built with MERN stack. Secure, fast,
          and easy to use.
        </p>

        {!isAuthenticated && (
          <div className="flex gap-4 justify-center">
            <Link
              to="/register"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Sign In
            </Link>
          </div>
        )}

        {isAuthenticated && (
          <p className="text-lg">You are now signed in. Start exploring!</p>
        )}
      </div>
    </section>
  );
}
