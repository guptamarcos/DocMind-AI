import { useState, useContext } from "react";
import { Pencil, Calendar } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

import { UserContext } from "../context/UserContext.jsx";
import { ProfileSchema } from "../validations/AuthSchema.jsx";
import { UpdateProfile, UpdateProfileImage } from "../api/UserApi.js";
import defaultUser from "../assets/default_user.jpg";

const inputStyling = "w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition";

export default function ProfilePage() {
  const { user, getUser } = useContext(UserContext);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(ProfileSchema), defaultValues: {
      username: user?.username,
      bio: user?.bio || "Tell us about yourself ... "
    }
  })

  const bioValue = watch("bio");

  async function onSubmit(data) {
    try {
      setLoading(true);
      const res = await UpdateProfile(data);
      await getUser();
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  async function handleChange(e) {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("profileImage", selectedFile);
    try {
      setLoading(true);
      const res = await UpdateProfileImage(formData);
      await getUser();
      toast.success("Profile Image updated successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="h-full w-full flex items-center justify-center"><ClipLoader /></div>
  }

  return (
    <div className="h-screen w-full bg-gray-50 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">

        <div className="max-w-8xl mx-auto px-6 sm:px-10 py-6">
          <h1 className="text-3xl font-semibold text-gray-900 mb-1">
            Profile
          </h1>
          <p className="text-sm text-violet-500 mb-6">
            Manage your account information
          </p>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
              <div className="relative shrink-0">
                <img
                  src={
                    user?.profileImage?.url
                      ? `${import.meta.env.VITE_BACKEND_URL}${user.profileImage.url}`
                      : defaultUser
                  }
                  alt="Profile avatar"
                  className="w-16 h-16 rounded-full object-cover border"
                />
                <label htmlFor="profileImage" className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-50 transition cursor-pointer">
                  <Pencil className="w-3 h-3 text-gray-500" />
                </label>
                <input id="profileImage" type="file" accept="image/*" className="hidden" onChange={handleChange}></input>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {user?.username}
                </h2>
                <p className="text-sm text-violet-500">
                  {user?.email}
                </p>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  Member since {new Date(user?.createdAt).toLocaleString("en-IN", {
                    month: "2-digit",
                    year: "numeric"
                  })}
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="pt-6 space-y-5">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  {...register("username")}
                  className={inputStyling}
                />
                <p className="text-red-500 text-xs">{errors?.username?.message}</p>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={user?.email}
                  disabled
                  className={inputStyling}
                />
              </div>

              <div>
                <label
                  htmlFor="bio"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Bio
                </label>
                <div className="relative">
                  <textarea
                    id="bio"
                    rows={5}
                    {...register("bio")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
                  />
                  <span className="absolute bottom-2.5 right-3.5 text-xs text-gray-400">
                    {(bioValue || "").length}/{500}
                  </span>
                </div>
                <p className="text-red-500 text-xs">{errors?.bio?.message}</p>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-700 hover:to-indigo-700 transition cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>

      </div>
    </div >
  );
}