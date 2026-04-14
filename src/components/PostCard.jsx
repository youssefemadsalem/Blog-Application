import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();

  const isOwner = user && user.id === post.userId;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition">
      {/* Image */}
      <img
        src={post.imageUrl}
        alt={post.title}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.src = "https://picsum.photos/seed/fallback/600/400";
        }}
      />

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {post.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-3 flex-1">
          {post.description}
        </p>

        {/* Author */}
        <div className="flex items-center gap-2 mt-4">
          <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
            {post.authorName?.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm text-gray-500">{post.authorName}</span>
        </div>

        {/* Edit / Delete — only for the post owner */}
        {isOwner && (
          <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
            <Link
              to={`/post/edit/${post.id}`}
              className="flex-1 text-center text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-lg transition"
            >
              Edit
            </Link>
            <button
              onClick={() => onDelete(post.id)}
              className="flex-1 text-sm bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2 rounded-lg transition"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
