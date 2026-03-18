import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Welcome to gRPC Tutorial
        </h1>
        <nav className="space-y-4 space-x-4">
          <Link href="/price">
            <button className="w-64 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105">
              💰 Price Page
            </button>
          </Link>
          <Link href="/randomFlavors">
            <button className="w-64 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105">
              🍦 Random Flavors Page
            </button>
          </Link>
        </nav>
      </div>
    </div>
  );
}
