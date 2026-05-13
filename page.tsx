import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  const closeMenu  = () => setMenuOpen(false);

  const linkCls =
    'text-gray-700 dark:text-gray-200 font-medium hover:text-brand-primary transition-colors duration-300 no-underline';

  return (
    <nav className="flex justify-between items-center sticky top-0 z-[100] bg-white dark:bg-[#1e1e1e] border-b border-gray-200 dark:border-gray-700 px-[5%] py-4">

      {/* Logo */}
      <Link
        to="/"
        onClick={closeMenu}
        className="text-2xl font-bold text-brand-primary no-underline flex items-center"
      >
        LinguaConnect
      </Link>

      {/* Desktop + Mobile menu */}
      <ul
        className={[
          'flex list-none m-0 p-0 gap-6 items-center',
          /* Mobile: hidden by default, shown when open */
          menuOpen
            ? 'flex flex-col absolute top-full left-0 w-full bg-white dark:bg-[#1e1e1e] border-b border-gray-200 dark:border-gray-700 py-4 gap-4 shadow-md'
            : 'hidden md:flex',
        ].join(' ')}
      >
        {[
          { to: '/',          label: 'Home'      },
          { to: '/services',  label: 'Courses'   },
          { to: '/dashboard', label: 'Dashboard' },
          { to: '/contact',   label: 'Contact'   },
          { to: '/login',     label: 'Login'     },
        ].map(({ to, label }) => (
          <li key={to} className="flex items-center">
            <Link to={to} onClick={closeMenu} className={linkCls}>{label}</Link>
          </li>
        ))}

        {/* Sign Up button */}
        <li>
          <Link to="/signup" onClick={closeMenu}>
            <button
              className="bg-brand-primary hover:bg-brand-secondary text-white text-sm font-semibold
                         px-3 py-1.5 rounded-[6px] border-none cursor-pointer transition-all duration-300
                         hover:-translate-y-0.5 flex items-center gap-2"
            >
              Sign Up
            </button>
          </Link>
        </li>

        {/* Theme toggle */}
        <li>
          <button
            id="theme-toggle"
            onClick={toggleTheme}
            className="bg-transparent border-2 border-brand-primary text-brand-primary text-sm font-semibold
                       px-3 py-1.5 rounded-[6px] cursor-pointer transition-all duration-300
                       hover:bg-brand-primary hover:text-white flex items-center gap-2"
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </li>
      </ul>

      {/* Hamburger */}
      <button
        className="flex md:hidden bg-transparent border-none text-2xl p-0 cursor-pointer
                   text-gray-700 dark:text-gray-200 hover:text-brand-primary transition-colors"
        onClick={() => setMenuOpen(prev => !prev)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
};

export default Navbar;
