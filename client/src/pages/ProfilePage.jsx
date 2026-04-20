import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import AppButton from "../components/ui/AppButton";
import AppInput from "../components/ui/AppInput";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, authApi, setUser } = useAuth();
  const { register, handleSubmit } = useForm({
    defaultValues: { name: user.name, password: "" },
  });

  const onSubmit = async (values) => {
    try {
      const payload = { name: values.name };
      if (values.password) payload.password = values.password;
      const { data } = await authApi.put("/members/me/profile", payload);
      setUser(data.user);
      localStorage.setItem("library_user", JSON.stringify(data.user));
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">My Profile</h1>
      <form className="card space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <AppInput label="Name" placeholder="Name" {...register("name")} />
        <AppInput label="Email" placeholder="Email" value={user.email} disabled />
        <AppInput
          label="New Password (optional)"
          type="password"
          placeholder="New Password"
          {...register("password")}
        />
        <AppButton type="submit">Save Changes</AppButton>
      </form>
    </div>
  );
}
