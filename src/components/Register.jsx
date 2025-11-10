import { useState, useEffect, useRef } from "react";
import Input from "./Input";
import Button from "./Button";

function Register({ onGoogleRegister, onTraditionalRegister }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState("");
  const googleButtonRef = useRef(null);

  // Initialize Google Sign-In
  useEffect(() => {
    // Set global callback for Google button
    window.handleGoogleRegister = function (response) {
      console.log("Google response received:", response);
      onGoogleRegister(response);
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
            callback: window.handleGoogleRegister,
          });

          // Render the button
          window.google.accounts.id.renderButton(googleButtonRef.current, {
            theme: "outline",
            size: "large",
            text: "signup_with",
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
      delete window.handleGoogleRegister;
    };
  }, [onGoogleRegister]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    if (formData.password !== formData.confirmPassword) {
      setValidationError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setValidationError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      await onTraditionalRegister({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
    } catch (err) {
      setValidationError(err.message);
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
            Or register with email
          </span>
        </div>
      </div>

      {/* Validation Error */}
      {validationError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {validationError}
        </div>
      )}

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Full Name
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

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
            placeholder="Create a strong password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <p className="mt-1 text-xs text-gray-500">Minimum 6 characters</p>
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Confirm Password
          </label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        <Button
          text={loading ? "Creating Account..." : "Create Account"}
          disabled={loading}
        />
      </form>

      {/* Terms Notice */}
      <p className="mt-4 text-xs text-center text-gray-500">
        By creating an account, you agree to our Terms of Service and Privacy
        Policy
      </p>
    </div>
  );
}

export default Register;
