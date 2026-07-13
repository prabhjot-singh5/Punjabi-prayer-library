import React from 'react'
import { Link } from 'react-router-dom';
import { IoSettingsOutline } from "react-icons/io5";

function Header({
  title,
  showBack = false,
  onSettingsClick,
  darkMode,
  isVisible = true
}) {
  return (
    <header
      className={`sticky top-0 z-50 shadow-sm transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"
        } bg-blue-900 text-white`}
    >
      <div className='flex items-center justify-between px-4 py-4'>

        <div>
          {showBack && (
            <Link
              to='/'
              className={`text-xl text-gray-300`}
            >
              ←
            </Link>
          )}
        </div>

        <h1 className='text-xl font-semibold'>
          {title}
        </h1>

        <button
          onClick={onSettingsClick}
          className={`text-2xl text-gray-300`}
        >
          <IoSettingsOutline size={24} />
        </button>
      </div>
    </header>
  )
}

export default Header