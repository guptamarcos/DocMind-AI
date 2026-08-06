import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { BackBtn, Label, Logo } from "../components/Auth/Index.jsx";
import { RegisterSchema } from "../validations/AuthSchema.jsx";
import { AuthRegister, AuthLogin } from "../api/AuthApi.js";
import { UserContext } from "../context/UserContext.jsx";

const inputStyling =
  "h-12 w-full rounded-xl border border-gray-200 pl-12 pr-12 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-violet-500";

function Register() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const [showPassword, setShowPassword] = useState(true);
  const navigate = useNavigate();
  const { getUser } = useContext(UserContext);
  const [formLoading, setFormLoading] = useState(false);

  async function onSubmit(data) {
    try {
      setFormLoading(true);
      await AuthRegister(data);
      await getUser();
      navigate("/docmind-ai/dashboard");
      reset();
      toast.success("User register successfully")
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setFormLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-6">
      <BackBtn />
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <Logo
          heading="Create Account"
          tagline="Create your account to start using DocMind AI."
        />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="username" label="Username"></Label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                id="username"
                type="text"
                placeholder="John Doe"
                {...register("username")}
                className={inputStyling}
              />
            </div>
            <p className="text-red-500 text-xs">{errors.username?.message}</p>
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" label="Email Address"></Label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="you@example.com"
                className={inputStyling}
              />
            </div>
            <p className="text-red-500 text-xs">{errors.email?.message}</p>
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password" label="Password"></Label>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                id="password"
                type={showPassword ? "password" : "text"}
                {...register("password")}
                placeholder="••••••••"
                className={inputStyling}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            <p className="text-red-500 text-xs">{errors.password?.message}</p>
          </div>

          <button
            type="submit"
            className="mt-2 h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:from-violet-700 hover:to-indigo-700 hover:shadow-lg cursor-pointer"
          >
            {formLoading ? <ClipLoader color="#ffffff" size={16} /> : " Create Account "}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <NavLink
            to="/docmind-ai/login"
            className="font-semibold text-violet-600 transition hover:text-violet-700"
          >
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Register;
