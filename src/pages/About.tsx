import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About</h1>
        <p className="text-lg text-gray-700 mb-4">
          This is the About page. You can customize this with your own content.
        </p>
        <p className="text-lg text-gray-700 mb-8">
          The app is built with React, TypeScript, Tailwind CSS, and React
          Router.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
