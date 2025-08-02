import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group border rounded-lg bg-white shadow-sm hover:shadow-lg transition duration-200">
      <div className="p-4 flex flex-col items-center">
        <img src={product.image} alt={product.title} className="h-40 object-contain mb-2 group-hover:scale-105 transition" />
        <h3 className="text-sm font-medium text-gray-800 text-center line-clamp-2">{product.title}</h3>
        <p className="text-green-600 font-bold mt-1">₹ {product.price}</p>
        <p className="text-xs text-gray-500">{product.category}</p>
      </div>
    </Link>
  );
}
