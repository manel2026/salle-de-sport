import { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Dumbbell, Settings, LogOut, Menu, X } from 'lucide-react';

const AdminLayout = () => { 
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin'); 
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/admin/programs', icon: Dumbbell, label: 'Programmes' },
    { path: '/admin/users', icon: Users, label: 'Utilisateurs' },
    { path: '/admin/settings', icon: Settings, label: 'Paramètres' },
  ];

  const currentPage = menuItems.find(item => item.path === location.pathname);
  const pageTitle = currentPage ? currentPage.label : 'Administration';

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-800">
      <aside 
        className={`bg-white border-r border-slate-200 transition-all duration-300 ease-in-out flex flex-col fixed h-full z-20 ${
          isSidebarOpen ? 'w-72' : 'w-20'
        }`}
      >
        <div className="h-20 flex items-center justify-center border-b border-slate-100">
          {isSidebarOpen ? (
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              POWER<span className="text-emerald-500">FIT</span>
            </h1>
          ) : (
            <h1 className="text-xl font-bold text-emerald-600">PF</h1>
          )}
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-3 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon 
                  size={22} 
                  className={`transition-colors ${isActive ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-600'}`} 
                />
                <span className={`ml-4 font-medium whitespace-nowrap transition-opacity duration-200 ${
                  isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-3 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut size={22} className="text-red-500" />
            <span className={`ml-4 font-medium whitespace-nowrap transition-opacity duration-200 ${
              isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
            }`}>
              Déconnexion
            </span>
          </button>
        </div>
        
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-3 top-24 bg-white border border-slate-200 rounded-full p-1 shadow-sm hover:shadow-md transition-all text-slate-500 z-30"
        >
          {isSidebarOpen ? <X size={14} /> : <Menu size={14} />}
        </button>
      </aside>

      <main 
        className={`flex-1 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'ml-72' : 'ml-20'
        } overflow-y-auto`}
      >
        
        <div className="pt-24 pb-12 px-8 max-w-7xl mx-auto">
          
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">{pageTitle}</h1>
            <p className="text-slate-500 mt-1">Gérez votre {pageTitle.toLowerCase()} ici.</p>
          </header>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[500px]">
            <Outlet /> 
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;