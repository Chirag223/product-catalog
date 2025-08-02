import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError("Product not found"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <button
        onClick={() => navigate("/")}
        className="mb-4 text-blue-600 hover:underline flex items-center gap-1"
      >
        ← Back to Products
      </button>
      <div className="bg-white rounded shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-72 object-contain border"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-2">{product.title}</h2>
          <p className="text-lg font-bold text-green-700 mb-2">
            ₹ {product.price}
          </p>
          <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm mb-4">
            {product.category}
          </span>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
