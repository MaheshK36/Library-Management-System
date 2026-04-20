import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../api/axios";
import AppButton from "../components/ui/AppButton";
import AppInput from "../components/ui/AppInput";

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      await api.post("/auth/register", values);
      toast.success("Registered successfully. Please login.");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <form className="card w-full max-w-md space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-semibold text-center">Register</h1>
        <AppInput
          label="Name"
          placeholder="Name"
          error={errors.name?.message}
          {...register("name", { required: "Name is required" })}
        />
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
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Min 6 characters" },
          })}
        />
        <AppButton className="w-full" type="submit">
          Create account
        </AppButton>
        <p className="text-sm text-center">
          Already have an account? <Link to="/login" className="text-accent-600">Login</Link>
        </p>
      </form>
    </div>
  );
}
