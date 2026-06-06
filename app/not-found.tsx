import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-black text-gray-200">404</h1>
      <h2 className="text-2xl font-bold mt-4">Page Not Found</h2>
      <p className="text-gray-500 mt-2 mb-6">
        The page you're looking for doesn't exist.
      </p>
      <Link
        href="/"
        className="bg-blue-300 text-white px-6 py-3 rounded-lg hover:bg-blue-500 transition"
      >
        Go Back
      </Link>
    </div>
  );
}