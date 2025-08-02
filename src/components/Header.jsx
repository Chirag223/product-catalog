import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white py-4 shadow">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          🛒 MyStore
        </Link>
        <span className="text-sm text-gray-300 hidden sm:block">A React + Tailwind Product Catalog</span>
      </div>
    </header>
  );
}
