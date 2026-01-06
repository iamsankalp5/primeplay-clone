import { Search, Grid, ChevronDown, User } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LEFT SECTION */}
        <div className="flex items-center space-x-8">
          {/* Logo */}
          <h1 className="text-red-600 font-bold text-xl tracking-wide">
            PrimePlay
          </h1>

          {/* Menu */}
          <ul className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-300">
            <li className="text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Movies</li>
            <li className="hover:text-white cursor-pointer">TV Shows</li>
            <li className="hover:text-white cursor-pointer">Live TV</li>

            <li className="flex items-center space-x-1 hover:text-white cursor-pointer">
              <Grid size={16} />
              <span>Subscriptions</span>
            </li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center space-x-5 text-gray-300">
          <Search className="cursor-pointer hover:text-white" size={18} />

          <div className="flex items-center space-x-1 cursor-pointer hover:text-white">
            <span className="text-sm">EN</span>
            <ChevronDown size={14} />
          </div>

          <Grid className="cursor-pointer hover:text-white" size={18} />

          <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center cursor-pointer">
            <User size={16} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
