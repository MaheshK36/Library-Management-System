import { useState } from "react";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function CatalogPage() {
  const { authApi } = useAuth();
  const [search, setSearch] = useState("");
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get("/books");
    return data;
  }, []);

  if (loading) return <Spinner />;
  const filtered = data.filter((b) =>
    [b.title, b.author, b.genre].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Book Catalog</h1>
      <input className="input" placeholder="Search title, author, genre..." value={search} onChange={(e) => setSearch(e.target.value)} />
      {filtered.length === 0 ? <div className="card text-slate-500">No books found.</div> : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((book) => (
            <div key={book._id} className="card">
              {book.coverImage && <img src={`http://localhost:5000${book.coverImage}`} alt={book.title} className="h-44 w-full object-cover rounded" />}
              <h3 className="font-semibold mt-3">{book.title}</h3>
              <p className="text-sm text-slate-600">{book.author}</p>
              <p className="text-sm mt-2">Available: {book.availableCopies}</p>
              <Link className="text-accent-600 mt-2 inline-block" to={`/books/${book._id}`}>
                View details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
