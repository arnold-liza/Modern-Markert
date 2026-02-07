import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <h1 className="text-9xl font-bold text-gray-200">404</h1>
      <p className="text-2xl font-semibold text-gray-800 mt-4">Page Not Found</p>
      <p className="text-gray-500 mt-2 mb-8">OTHER PAGE ARE IN PROGRESS.</p>
      <Link 
        to="/" 
        className="bg-brand text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
      >
        Go back Home
      </Link>
    </div>
  )
}