import React, { useState } from "react";
import { LuEye, LuEyeOff, LuArrowRight, LuBuilding2, LuMail } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../Hooks/useAppDispatch";
import { useAppSelector } from "../Hooks/useAppSelector";
import {
  registerUser,
  loginUser,
  clearRegisterError,
  clearLoginError,
} from "../Redux/Slice/CredentialSlice"; // adjust path to your slice

const avatars = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop&crop=faces",
];

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [login, setLogin] = useState(true);

  // ---- Register form state ----
  const [businessName, setBusinessName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  // ---- Login form state ----
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { registerLoading, registerError, loginLoading, loginError } =
    useAppSelector((state) => state.credential);

  const handleChange = () => {
    setFormError(null);
    dispatch(clearRegisterError());
    dispatch(clearLoginError());
    setLogin(!login);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!agreed) {
      setFormError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }
    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    const result = await dispatch(
      registerUser({ businessName, email: registerEmail, password })
    );

    if (registerUser.fulfilled.match(result)) {
      // Registration succeeded — send them to login (or straight to /home if your
      // backend also logs them in on register).
      setLogin(true);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await dispatch(
      loginUser({ email: loginEmail, password: loginPassword })
    );

    if (loginUser.fulfilled.match(result)) {
      navigate("/home");
    }
  };

  return (
    <>
      {login ? (
        <div className="w-full min-h-screen flex bg-white">
          {/* Left Side */}
          <div className="hidden md:flex w-1/2 bg-[#0f172a] flex-col items-center  justify-between px-12 py-10">
            <div className="w-9 h-9 rounded-lg  flex items-center justify-center"></div>

            <div className="w-[85%]">
              <h1 className="text-white text-3xl font-bold leading-snug mb-6">
                Streamline your business operations with confidence
              </h1>

              <p className="text-slate-300 text-base leading-relaxed">
                Join thousands of enterprises optimizing their billing cycles,
                inventory management, and financial reporting in one unified
                platform.
              </p>

              {/* Image Stack */}
              <div className="flex items-center mt-10">
                {avatars.map((img, index) => (
                  <div
                    key={index}
                    className={`w-10 h-10 rounded-full overflow-hidden border-4 border-[#0f172a] ${
                      index !== 0 ? "-ml-3" : ""
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
                <span className="ml-3 text-xs font-semibold tracking-wider text-slate-400">
                  TRUSTED BY 2,000+ TEAMS
                </span>
              </div>
            </div>

            <div className="flex w-[85%] items-center justify-between text-xs text-slate-500">
              <span>© 2024 ProManage Systems Inc.</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-slate-300">
                  Privacy
                </a>
                <a href="#" className="hover:text-slate-300">
                  Terms
                </a>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="w-full md:w-1/2 flex items-center justify-center px-8 ">
            <div className="w-full max-w-sm">
              <h1 className="font-bold text-3xl text-slate-900">
                Create Business Account
              </h1>
              <p className="text-slate-500 text-sm mt-2 mb-8">
                Enter your details to register your enterprise with ProManage
                Billing.
              </p>

              <form className="space-y-5" onSubmit={handleRegisterSubmit}>
                {(formError || registerError) && (
                  <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError || registerError}
                  </div>
                )}

                <br />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Business Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Acme Corporation"
                      className="w-full h-9 border border-slate-300 rounded-lg px-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      required
                    />
                    <LuBuilding2 className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <br />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Admin Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      placeholder="admin@business.com"
                      className="w-full h-9 border border-slate-300 rounded-lg px-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      required
                    />
                    <LuMail className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <br />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full h-9 border border-slate-300 rounded-lg px-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showPassword ? (
                          <LuEyeOff className="w-4 h-4" />
                        ) : (
                          <LuEye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full h-9 border border-slate-300 rounded-lg px-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showConfirm ? (
                          <LuEyeOff className="w-4 h-4" />
                        ) : (
                          <LuEye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <br />
                <label className="flex items-center gap-2 text-sm text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={() => setAgreed((v) => !v)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  I agree to the{" "}
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Privacy Policy
                  </a>
                  .
                </label>
                <br />
                <button
                  type="submit"
                  disabled={registerLoading}
                  className="w-full h-9 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  {registerLoading ? "Creating Account..." : "Create Account"}
                  {!registerLoading && <LuArrowRight className="w-4 h-4" />}
                </button>
              </form>
              <br />
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs font-medium tracking-wider text-slate-400">
                  OR REGISTER WITH
                </span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <br />
              <p className="text-center text-sm text-slate-600 mt-8">
                Already have a business account?{" "}
                <a
                  onClick={handleChange}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Back to Login
                </a>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full min-h-screen flex bg-white">
          {/* Left Side */}
          <div className="hidden md:flex w-1/2 bg-[#0f172a] flex-col items-center  justify-between px-12 py-10">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center"></div>

            <div className="w-[85%]">
              <h1 className="text-white text-3xl font-bold leading-snug mb-6">
                Streamline your business operations with confidence
              </h1>

              <p className="text-slate-300 text-base leading-relaxed">
                Join thousands of enterprises optimizing their billing cycles,
                inventory management, and financial reporting in one unified
                platform.
              </p>

              {/* Image Stack */}
              <div className="flex items-center mt-10">
                {avatars.map((img, index) => (
                  <div
                    key={index}
                    className={`w-10 h-10 rounded-full overflow-hidden border-4 border-[#0f172a] ${
                      index !== 0 ? "-ml-3" : ""
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
                <span className="ml-3 text-xs font-semibold tracking-wider text-slate-400">
                  TRUSTED BY 2,000+ TEAMS
                </span>
              </div>
            </div>

            <div className="flex w-[85%] items-center justify-between text-xs text-slate-500">
              <span>© 2024 ProManage Systems Inc.</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-slate-300">
                  Privacy
                </a>
                <a href="#" className="hover:text-slate-300">
                  Terms
                </a>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="w-full md:w-1/2 flex items-center justify-center px-8 ">
            <div className="w-full max-w-sm">
              <h1 className="font-bold text-3xl text-slate-900">
                Login Business Account
              </h1>
              <p className="text-slate-500 text-sm mt-2 mb-8">
                Enter your details to register your enterprise with ProManage
                Billing.
              </p>

              <form className="space-y-5" onSubmit={handleLoginSubmit}>
                {loginError && (
                  <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {loginError}
                  </div>
                )}

                <br />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Admin Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@business.com"
                      className="w-full h-9 border border-slate-300 rounded-lg px-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      required
                    />
                    <LuMail className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <br />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-9 border border-slate-300 rounded-lg px-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? (
                        <LuEyeOff className="w-4 h-4" />
                      ) : (
                        <LuEye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                <br />
                <label className="flex items-center gap-2 text-sm text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={() => setAgreed((v) => !v)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  I agree to the{" "}
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Privacy Policy
                  </a>
                  .
                </label>
                <br />
                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full h-9 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {loginLoading ? "Logging in..." : "Login Account"}
                  {!loginLoading && <LuArrowRight className="w-4 h-4" />}
                </button>
              </form>
              <br />
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs font-medium tracking-wider text-slate-400">
                  OR REGISTER WITH
                </span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <br />
              <p className="text-center text-sm text-slate-600 mt-8">
                Create a business account?{" "}
                <a
                  onClick={handleChange}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Back to Create
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;