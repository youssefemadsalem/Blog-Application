import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

export default function PostFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isEditMode) {
      api
        .get(`/posts/${id}`)
        .then((res) => {
          if (res.data.userId !== user.id) {
            alert("You are not authorized to edit this post!");
            navigate("/");
            return;
          }
          setTitle(res.data.title);
          setDescription(res.data.description);
          setImageUrl(res.data.imageUrl);
        })
        .catch(() => alert("Failed to fetch post data"))
        .finally(() => setFetching(false));
    }
  }, [id, isEditMode, user.id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const postData = {
      title,
      description,
      imageUrl,
      userId: user.id,
      authorName: user.name,
    };

    try {
      if (isEditMode) {
        await api.put(`/posts/${id}`, postData);
      } else {
        await api.post("/posts", postData);
      }
      navigate("/");
    } catch (err) {
      alert("Error saving post. Make sure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching)
    return <div className="text-center mt-10">Loading post data...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEditMode ? "📝 Edit Post" : "➕ Create New Post"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a catchy title"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="url"
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            required
            rows="5"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write your post content here..."
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex-1 bg-gray-100 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : isEditMode
                ? "Update Post"
                : "Publish Post"}
          </button>
        </div>
      </form>
    </div>
  );
}
