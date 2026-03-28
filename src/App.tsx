const { VITE_APP_NAME, VITE_API_BASE_URL } = import.meta.env

function App() {
  return (
    <div className="min-h-screen bg-brand-50 flex items-center justify-center">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold text-brand-900">
          {VITE_APP_NAME}
        </h1>
        <p className="text-brand-600 text-sm">
          {VITE_API_BASE_URL}
        </p>
      </div>
    </div>
  )
}

export default App