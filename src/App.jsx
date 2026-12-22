function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 text-center p-8">

      <h1 className="text-5xl font-bold text-blue-700 mb-4">
        Welcome to EchoBridge
      </h1>

      <p className="text-xl text-gray-600 mb-6">
        Connect. Communicate. Grow.
      </p>

      <p className="text-gray-500 max-w-lg">
        An inclusive digital platform bringing people together
        through accessible communication, communities,
        learning and opportunities.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Communication
        </button>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Community
        </button>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Courses
        </button>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Opportunity
        </button>

      </div>

    </div>
  )
}

export default App