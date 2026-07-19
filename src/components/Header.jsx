import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <svg className="h-8 w-auto text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-semibold text-xl text-primary">Claude</span>
        </div>
        <nav className="hidden md:flex space-x-6">
          <NavLink to="/" className="text-gray-600 hover:text-primary transition-colors">Features</NavLink>
          <NavLink to="/about" className="text-gray-600 hover:text-primary transition-colors">About</NavLink>
          <NavLink to="/blog" className="text-gray-600 hover:text-primary transition-colors">Blog</NavLink>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition">Log in</button>
          <button className="px-5 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition">Try for free</button>
        </div>
      </div>
    </header>
  );
}
