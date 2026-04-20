import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../api/axios";
import { useAuth } from "../context/AuthContext";
import AppButton from "../components/ui/AppButton";
import AppInput from "../components/ui/AppInput";

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const { data } = await api.post("/auth/login", values);
      login(data);
      toast.success("Login successful");
      navigate(data.user.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <form className="card w-full max-w-md space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-semibold text-center">Login</h1>
        <AppInput
          label="Email"
          placeholder="Email"
          error={errors.email?.message}
          {...register("email", { required: "Email is required" })}
        />
        <AppInput
          label="Password"
          type="password"
          placeholder="Password"
          error={errors.password?.message}
          {...register("password", { required: "Password is required" })}
        />
        <AppButton className="w-full" type="submit">
          Sign in
        </AppButton>
        <p className="text-sm text-center">
          No account? <Link to="/register" className="text-accent-600">Register</Link>
        </p>
      </form>
    </div>
  );
}
