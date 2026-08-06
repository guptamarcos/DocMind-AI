import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { BackBtn, Label, Logo } from "../components/Auth/Index.jsx";
import { LoginSchema } from "../validations/AuthSchema.jsx";
import { AuthLogin } from "../api/AuthApi.js";
import { UserContext } from "../context/UserContext.jsx";


const inputStyling =
  "h-12 w-full rounded-xl border border-gray-200 pl-12 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-violet-500";

function Login() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { user, getUser } = useContext(UserContext);
  const [formLoading, setFormLoading] = useState(false);

  async function onSubmit(data) {
    try {
      setFormLoading(true);
      const res = await AuthLogin(data);
      await getUser();
      navigate("/docmind-ai/dashboard");
      reset();
      toast.success("User login successfully")
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setFormLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-10">
      <BackBtn />
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-10 shadow-sm">
        <Logo
          heading="Welcome back!"
          tagline="Login to continue to your account"
        />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="email" label="Email Address" />

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className={inputStyling}
                {...register("email")}
              />
            </div>
            <p className="text-red-500 text-xs">{errors.email?.message}</p>
          </div>

          <div>
            <Label htmlFor="password" label="Password" />

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                {...register("password")}
                className={inputStyling}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600"
              >
                {showPassword ? (
                  <Eye className="h-5 w-5" />
                ) : (
                  <EyeOff className="h-5 w-5" />
                )}
              </button>
            </div>
            <p className="text-red-500 text-xs">{errors.password?.message}</p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-lg hover:from-violet-700 hover:to-indigo-700"
          >
            {formLoading ? <ClipLoader color="#ffffff" size={16} /> : "Login"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-10 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <NavLink
            to="/docmind-ai/register"
            className="font-semibold text-violet-600 transition hover:text-violet-700"
          >
            Sign up
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
