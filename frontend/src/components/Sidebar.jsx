import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  HiOutlineViewGrid, 
  HiOutlineDocumentText, 
  HiOutlineShieldExclamation,
  HiOutlineSearchCircle,
  HiOutlinePlay,
  HiOutlineDocumentReport,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineSparkles
} from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout, user } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: HiOutlineViewGrid },
    { name: 'Logs', path: '/logs', icon: HiOutlineDocumentText },
    { name: 'Threats', path: '/threats', icon: HiOutlineShieldExclamation },
    { name: 'Investigation', path: '/investigation', icon: HiOutlineSearchCircle },
    { name: 'Replay', path: '/replay', icon: HiOutlinePlay },
    { name: 'Reports', path: '/reports', icon: HiOutlineDocumentReport },
    { name: 'Admin', path: '/admin', icon: HiOutlineCog },
    { name: 'Graphic Lab', path: '/graphic-lab', icon: HiOutlineSparkles },
  ];

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-acris-card border-r border-gray-800 transition-all duration-300 flex flex-col h-full z-30`}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-acris-primary rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="text-white font-bold">A</span>
        </div>
        {isOpen && <h1 className="text-xl font-bold tracking-wider text-white">ACRIS</h1>}
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
              ${isActive 
                ? 'bg-acris-primary text-white shadow-lg shadow-blue-500/10' 
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'}
            `}
          >
            <item.icon className="w-6 h-6 flex-shrink-0" />
            {isOpen && <span className="font-medium">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        {isOpen && (
          <div className="mb-4 px-3 py-3 bg-gray-800/30 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Current User</p>
            <p className="text-sm font-medium text-white truncate">{user?.name || 'Admin'}</p>
            <p className="text-xs text-gray-400">{user?.role || 'Administrator'}</p>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200"
        >
          <HiOutlineLogout className="w-6 h-6" />
          {isOpen && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
