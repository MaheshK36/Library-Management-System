import { useParams } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function BookDetailPage() {
  const { id } = useParams();
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get(`/books/${id}`);
    return data;
  }, [id]);

  if (loading) return <Spinner />;
  return (
    <div className="max-w-4xl card">
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          {data.coverImage ? <img src={`http://localhost:5000${data.coverImage}`} alt={data.title} className="w-full h-72 object-cover rounded" /> : <div className="h-72 bg-slate-100 rounded" />}
        </div>
        <div className="md:col-span-2">
          <h1 className="text-2xl font-semibold">{data.title}</h1>
          <p className="text-slate-600 mt-1">{data.author}</p>
          <p className="mt-3">{data.description || "No description available."}</p>
          <div className="grid grid-cols-2 gap-2 text-sm mt-4">
            <p><strong>ISBN:</strong> {data.ISBN}</p>
            <p><strong>Genre:</strong> {data.genre}</p>
            <p><strong>Publisher:</strong> {data.publisher}</p>
            <p><strong>Year:</strong> {data.year}</p>
            <p><strong>Available:</strong> {data.availableCopies}/{data.totalCopies}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
