import { useState, useEffect, useRef } from "react";
import Input from "./Input";
import Button from "./Button";

function Login({ onGoogleLogin, onTraditionalLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const googleButtonRef = useRef(null);

  // Initialize Google Sign-In
  useEffect(() => {
    // Set global callback for Google button
    window.handleGoogleLogin = function (response) {
      console.log("Google response received:", response);
      onGoogleLogin(response);
    };

    // Wait for Google script to load AND DOM to be ready
    const initializeGoogle = () => {
      if (window.google?.accounts?.id && googleButtonRef.current) {
        console.log("Google Sign-In loaded successfully");

        try {
          // Initialize Google Sign-In
          window.google.accounts.id.initialize({
            client_id:
              "604918999613-49liq0skpe6385lf79k887j1ichjg652.apps.googleusercontent.com",
            callback: window.handleGoogleLogin,
          });

          // Render the button
          window.google.accounts.id.renderButton(googleButtonRef.current, {
            theme: "outline",
            size: "large",
            text: "signin_with",
            shape: "rectangular",
            logo_alignment: "left",
          });

          console.log("Google button rendered successfully");
        } catch (error) {
          console.error("Error rendering Google button:", error);
        }
      }
    };

    // Check multiple times to ensure both script and DOM are ready
    const checkGoogle = setInterval(() => {
      if (window.google?.accounts?.id && googleButtonRef.current) {
        initializeGoogle();
        clearInterval(checkGoogle);
      }
    }, 100);

    // Also try immediately in case it's already loaded
    setTimeout(initializeGoogle, 500);

    // Cleanup
    return () => {
      clearInterval(checkGoogle);
      delete window.handleGoogleLogin;
    };
  }, [onGoogleLogin]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onTraditionalLogin(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Google Sign-In Button Container */}
      <div className="mb-6 flex justify-center">
        <div ref={googleButtonRef} id="google-signin-button"></div>
      </div>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-gray-500">
            Or sign in with email
          </span>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email Address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Password
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="ml-2 text-sm text-gray-600">Remember me</span>
          </label>
          <button
            type="button"
            onClick={handleSomething}
            style={{
              background: "none",
              border: "none",
              color: "#6366f1",
              cursor: "pointer",
              textDecoration: "underline",
              padding: 0,
              font: "inherit",
            }}
          >
            Forgot Password?
          </button>
        </div>

        <Button
          text={loading ? "Signing in..." : "Sign In"}
          disabled={loading}
        />
      </form>
    </div>
  );
}

export default Login;
