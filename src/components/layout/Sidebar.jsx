import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  TrendingUp,
  BarChart3,
  Settings,
  LogOut
} from "lucide-react";
import useAuthStore from "../../store/authStore";

function Sidebar() {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const role = user?.role;

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="flex h-screen w-64 flex-col bg-surface border-r border-border px-4 py-6">
      <div className="text-lg font-semibold tracking-tight text-white">
        Inventory App
      </div>

      <nav className="mt-8 flex-1 space-y-1">
        <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/inventory" icon={Package} label="Inventory" />
        <NavItem to="/sales" icon={TrendingUp} label="Sales" />

        {/* ✅ Reports link (OWNER / MANAGER only) */}
        {(role === "OWNER" || role === "MANAGER") && (
          <NavItem to="/reports" icon={BarChart3} label="Reports" />
        )}

        <NavItem to="/settings" icon={Settings} label="Settings" />
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="mt-4 flex items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
      >
        <LogOut size={16} />
        <span>Logout</span>
      </button>
    </aside>
  );
}

function NavItem({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors
        ${
          isActive
            ? "bg-primary/10 text-primary"
            : "text-gray-400 hover:bg-white/5 hover:text-white"
        }`
      }
    >
      <Icon size={16} />
      <span>{label}</span>
    </NavLink>
  );
}

export default Sidebar;