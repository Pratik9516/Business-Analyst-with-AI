// client/src/components/DashboardLayout.jsx

import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStoreSettings } from '../services/settings';
import {
  LogOut,
  Settings,
  TrendingUp,
  RefreshCw,
  BarChart2,
  Sliders,
  Package,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  ShoppingBag,
  Lock,
  Wrench,
  Printer,
  User,
} from 'lucide-react';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [passcodePin, setPasscodePin] = useState('');
  const [loadingSettings, setLoadingSettings] = useState(true);

  React.useEffect(() => {
    getStoreSettings().then(res => {
      if (res?.success && res.settings?.enablePasscode) {
        setIsLocked(true);
        setPasscodePin(res.settings.passcodePin || '');
      }
      setLoadingSettings(false);
    }).catch(() => setLoadingSettings(false));
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // New SidebarLink component for clean reused styling
  const SidebarLink = ({ to, icon: Icon, title, subtitle }) => {
    const active = isActive(to);
    return (
      <Link 
        to={to} 
        className={`group flex items-center rounded-xl transition-all duration-200 cursor-pointer ${
          sidebarOpen ? 'px-3 py-3 space-x-3.5' : 'justify-center px-0 py-3 w-full'
        } ${
          active
            ? 'bg-gradient-to-r from-blue-600/20 to-transparent text-white shadow-sm ring-1 ring-blue-500/20'
            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 hover:translate-x-1'
        } relative overflow-hidden`}
        title={!sidebarOpen ? title : ''}
      >
        {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-3/5 bg-blue-500 rounded-r-full shadow-[0_0_10px_rgba(59,130,246,0.6)]" />}
        <Icon 
          className={`h-[18px] w-[18px] flex-shrink-0 ${active ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400 transition-colors duration-200'}`} 
          strokeWidth={active ? 2.5 : 2} 
        />
        {sidebarOpen && (
          <div className="flex flex-col text-left justify-center">
            <span className={`text-[15px] tracking-wide ${active ? 'font-semibold' : 'font-medium'}`}>{title}</span>
            <span className={`text-[12px] font-medium leading-tight mt-0.5 ${active ? 'text-blue-200/90' : 'text-slate-500'}`}>{subtitle}</span>
          </div>
        )}
      </Link>
    );
  };

  if (loadingSettings) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
        </div>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 flex-col">
        <div className="bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-800 max-w-sm w-full text-center">
          <div className="h-16 w-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-600/30">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">App Locked</h2>
          <p className="text-slate-400 mb-6 text-sm">Please enter your 4-digit PIN to continue.</p>
          <input 
            type="password" 
            maxLength={4}
            placeholder="****"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-center text-2xl tracking-widest text-white focus:outline-none focus:border-indigo-500 mb-4"
            onChange={(e) => {
              if (e.target.value === passcodePin) setIsLocked(false);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dashboard-grid-layout" style={{ gridTemplateColumns: sidebarOpen ? '260px 1fr' : '60px 1fr' }}>

      {/* ── Sidebar ───────────────────────────────────────────────────────── */}
      <aside
        className="dashboard-sidebar relative flex flex-col bg-gradient-to-b from-[#0B1023] via-[#111827] to-[#16213E] border-r border-slate-800/50 shadow-2xl z-20"
        style={{ width: sidebarOpen ? 260 : 60, minWidth: sidebarOpen ? 260 : 60, transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1)', overflow: 'hidden' }}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/60 flex items-center justify-between" style={{ minHeight: 72 }}>
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20 flex-shrink-0 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              IB
            </div>
            {sidebarOpen && (
              <span className="text-[16px] font-semibold tracking-tight text-white whitespace-nowrap transition-opacity duration-300">
                Business Analyst with AI
              </span>
            )}
          </div>

          {/* Close / Open toggle button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700/50 transition-all duration-300 group"
            title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {sidebarOpen
              ? <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
              : <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            }
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 p-4 space-y-1.5 overflow-y-auto overflow-x-hidden sidebar-scrollbar">
          {sidebarOpen && (
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3 mt-2">
              Workspace Modules
            </div>
          )}

          <SidebarLink to="/dashboard" icon={Sliders} title="Dashboard" subtitle="View business overview" />
          <SidebarLink to="/sales/create" icon={ShoppingCart} title="Add Sale" subtitle="Create a new invoice" />
          <SidebarLink to="/purchases/create" icon={ShoppingBag} title="Add Purchase" subtitle="Record a purchase bill" />
          <SidebarLink to="/stock" icon={Package} title="Stock" subtitle="Manage your inventory" />
          <SidebarLink to="/forecast" icon={BarChart2} title="Demand Forecast" subtitle="AI powered predictions" />

          {user?.role === 'Admin' && (
            <>
              {sidebarOpen && (
                <>
                  <div className="border-t border-slate-800/60 mx-3 mt-6 mb-4" />
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3">
                    Management
                  </div>
                </>
              )}
              {!sidebarOpen && <div className="border-t border-slate-800/60 my-4 mx-2" />}

              <SidebarLink to="/reports" icon={TrendingUp} title="Reports" subtitle="Business analytics" />

              <div className="flex flex-col">
                <Link 
                  to="/settings/general" 
                  className={`group flex items-center rounded-xl transition-all duration-200 cursor-pointer ${
                    sidebarOpen ? 'px-3 py-3 space-x-3.5' : 'justify-center px-0 py-3 w-full'
                  } ${
                    location.pathname.startsWith('/settings')
                      ? 'bg-gradient-to-r from-blue-600/20 to-transparent text-white shadow-sm ring-1 ring-blue-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 hover:translate-x-1'
                  } relative overflow-hidden`}
                  title={!sidebarOpen ? 'Settings' : ''}
                >
                  {location.pathname.startsWith('/settings') && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-3/5 bg-blue-500 rounded-r-full shadow-[0_0_10px_rgba(59,130,246,0.6)]" />}
                  <Settings 
                    className={`h-[18px] w-[18px] flex-shrink-0 ${location.pathname.startsWith('/settings') ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400 transition-colors duration-200'}`} 
                    strokeWidth={location.pathname.startsWith('/settings') ? 2.5 : 2} 
                  />
                  {sidebarOpen && (
                    <div className="flex flex-col text-left justify-center">
                      <span className={`text-[15px] tracking-wide ${location.pathname.startsWith('/settings') ? 'font-semibold' : 'font-medium'}`}>Settings</span>
                      <span className={`text-[12px] font-medium leading-tight mt-0.5 ${location.pathname.startsWith('/settings') ? 'text-blue-200/90' : 'text-slate-500'}`}>App configuration</span>
                    </div>
                  )}
                </Link>
                {sidebarOpen && location.pathname.startsWith('/settings') && (
                  <div className="ml-10 mt-1.5 flex flex-col gap-1.5">
                    <Link to="/settings/general" className={`flex items-center gap-2 text-[13px] px-3 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/settings/general' ? 'text-white bg-slate-800/80 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:translate-x-1'}`}>
                      <Wrench className="w-3.5 h-3.5" />
                      General
                    </Link>
                    <Link to="/settings/print" className={`flex items-center gap-2 text-[13px] px-3 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/settings/print' ? 'text-white bg-slate-800/80 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:translate-x-1'}`}>
                      <Printer className="w-3.5 h-3.5" />
                      Print
                    </Link>
                    <Link to="/settings/profile" className={`flex items-center gap-2 text-[13px] px-3 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/settings/profile' ? 'text-white bg-slate-800/80 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:translate-x-1'}`}>
                      <User className="w-3.5 h-3.5" />
                      Profile
                    </Link>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800/60 bg-slate-900/30 space-y-3">
          <Link
            to="/profile"
            className="flex items-center rounded-2xl p-2 group hover:bg-slate-800/60 transition-all duration-200 border border-transparent hover:border-slate-700/50 shadow-sm"
            title={!sidebarOpen ? user?.name : ''}
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-inner flex items-center justify-center font-bold text-sm uppercase flex-shrink-0">
              {user?.name?.substring(0, 2)}
            </div>
            {sidebarOpen && (
              <>
                <div className="truncate flex-1 min-w-0 ml-3 flex flex-col justify-center">
                  <div className="text-[14px] font-semibold text-slate-100 truncate">{user?.name}</div>
                  <div className="text-[11px] text-slate-400 font-medium capitalize mt-0.5 tracking-wide">
                    {user?.role}
                  </div>
                </div>
              </>
            )}
          </Link>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center justify-center text-[13px] font-medium bg-slate-800/50 hover:bg-red-950/40 hover:text-red-400 hover:border-red-900/50 text-slate-300 py-2.5 rounded-xl border border-slate-700/50 transition-all duration-200 shadow-sm group ${sidebarOpen ? 'space-x-2' : ''}`}
            title={!sidebarOpen ? 'Logout' : ''}
          >
            <LogOut className="h-4 w-4 flex-shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="dashboard-workspace" style={{ padding: location.pathname.includes('/create') ? 0 : undefined }}>
        <Outlet />
      </main>
    </div>
  );
}
