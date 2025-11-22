




import React from 'react'

const Header = ({ environments, selectedEnvironment, onEnvironmentChange }) => {
  return (
    <header className="bg-gray-100 border-b border-gray-300 p-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold text-gray-800">Postman Clone</h1>
        <span className="text-gray-500 text-sm">v1.0</span>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <label className="text-gray-700 font-medium text-sm">Environment:</label>
        <select
          value={selectedEnvironment}
          onChange={(e) => onEnvironmentChange(e.target.value)}
          className="border border-gray-400 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {environments.map((env) => (
            <option key={env.id} value={env.id}>
              {env.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button className="bg-orange-600 text-white px-4 py-1 rounded hover:bg-orange-700 transition">
          New Request
        </button>
        <button className="bg-gray-200 text-gray-800 px-4 py-1 rounded hover:bg-gray-300 transition">
          Import
        </button>
      </div>
    </header>
  )
}

export default Header
