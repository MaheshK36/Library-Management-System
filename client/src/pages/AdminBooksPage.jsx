import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import AppButton from "../components/ui/AppButton";
import AppInput from "../components/ui/AppInput";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function AdminBooksPage() {
  const { authApi } = useAuth();
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const { loading, data, setData } = useFetch(async () => {
    const { data } = await authApi.get("/books");
    return data;
  }, []);

  const onDelete = async () => {
    try {
      await authApi.delete(`/books/${toDelete._id}`);
      setData((prev) => prev.filter((b) => b._id !== toDelete._id));
      toast.success("Book deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    } finally {
      setToDelete(null);
    }
  };

  if (loading) return <Spinner />;
  const filtered = data.filter((b) =>
    [b.title, b.author, b.genre, b.ISBN].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Book Management</h1>
        <Link to="/admin/books/add">
          <AppButton>Add Book</AppButton>
        </Link>
      </div>
      <AppInput
        placeholder="Search by title, author, ISBN, genre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.length === 0 ? <div className="card text-slate-500">No books found.</div> : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((book) => (
            <div key={book._id} className="card">
              {book.coverImage && <img src={`http://localhost:5000${book.coverImage}`} alt={book.title} className="h-44 w-full object-cover rounded" />}
              <h3 className="font-semibold mt-3">{book.title}</h3>
              <p className="text-sm text-slate-600">{book.author}</p>
              <p className="text-sm mt-1">Available: {book.availableCopies}/{book.totalCopies}</p>
              <div className="flex gap-2 mt-3">
                <Link to={`/admin/books/${book._id}/edit`}>
                  <AppButton variant="secondary">Edit</AppButton>
                </Link>
                <AppButton variant="danger" onClick={() => setToDelete(book)}>
                  Delete
                </AppButton>
              </div>
            </div>
          ))}
        </div>
      )}
      <ConfirmModal
        open={Boolean(toDelete)}
        title="Delete Book"
        message={`Delete "${toDelete?.title}"?`}
        onCancel={() => setToDelete(null)}
        onConfirm={onDelete}
      />
    </div>
  );
}
