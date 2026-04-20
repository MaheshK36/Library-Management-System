import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";
import AppButton from "../components/ui/AppButton";
import AppInput from "../components/ui/AppInput";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function BookFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { authApi } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  const { loading } = useFetch(async () => {
    if (!isEdit) return null;
    const { data } = await authApi.get(`/books/${id}`);
    Object.entries(data).forEach(([key, value]) => setValue(key, value));
    return data;
  }, [id]);

  const onSubmit = async (values) => {
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([k, v]) => v !== undefined && formData.append(k, v));
      if (!values.coverImage?.[0]) formData.delete("coverImage");
      else formData.set("coverImage", values.coverImage[0]);

      if (isEdit) {
        await authApi.put(`/books/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Book updated");
      } else {
        await authApi.post("/books", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Book added");
      }
      navigate("/admin/books");
    } catch (error) {
      toast.error(error.response?.data?.message || "Save failed");
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold mb-4">{isEdit ? "Edit Book" : "Add Book"}</h1>
      <form className="card grid md:grid-cols-2 gap-4" onSubmit={handleSubmit(onSubmit)}>
        {["title", "author", "ISBN", "genre", "publisher", "year", "totalCopies", "availableCopies"].map((field) => (
          <div key={field}>
            <AppInput
              label={field}
              placeholder={field}
              error={errors[field]?.message}
              {...register(field, { required: `${field} is required` })}
            />
          </div>
        ))}
        <div className="md:col-span-2">
          <textarea className="input min-h-28" placeholder="Description" {...register("description")} />
        </div>
        <div className="md:col-span-2">
          <input type="file" accept="image/*" className="input" {...register("coverImage")} />
        </div>
        <AppButton className="md:col-span-2" type="submit">
          {isEdit ? "Update" : "Create"}
        </AppButton>
      </form>
    </div>
  );
}
