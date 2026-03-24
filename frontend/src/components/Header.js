import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, Settings } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_8a6cb823-46f2-49d8-827f-0fde6e11a0d5/artifacts/4air8z1x_image.png";

export const Header = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleAccountClick = () => {
        navigate('/account');
    };

    return (
        <header className="bg-white border-b border-gray-200 header-shadow sticky top-0 z-50" data-testid="main-header">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left - Logo */}
                    <div className="flex items-center" data-testid="header-logo">
                        <img
                            src={LOGO_URL}
                            alt="Bennett University"
                            className="h-12 w-auto object-contain cursor-pointer"
                            onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
                        />
                    </div>

                    {/* Center - Title */}
                    <div className="hidden md:flex flex-1 justify-center">
                        <h1 
                            className="text-lg font-semibold text-[#003366] tracking-tight"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                            data-testid="header-title"
                        >
                            Controller of Examinations Portal
                        </h1>
                    </div>

                    {/* Right - User Menu */}
                    {isAuthenticated && user && (
                        <div className="flex items-center" data-testid="user-menu">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button 
                                        className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
                                        data-testid="user-dropdown-trigger"
                                    >
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={user.profile_photo} alt={user.name} />
                                            <AvatarFallback className="bg-[#003366] text-white text-xs">
                                                {user.name?.split(' ').map(n => n[0]).join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="hidden sm:inline text-sm font-medium text-gray-700">
                                            {user.name}
                                        </span>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <div className="px-2 py-1.5">
                                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                        <p className="text-xs text-gray-500">{user.student_id}</p>
                                    </div>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem 
                                        onClick={handleAccountClick}
                                        className="cursor-pointer"
                                        data-testid="account-menu-item"
                                    >
                                        <User className="mr-2 h-4 w-4" />
                                        Account
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem 
                                        onClick={handleLogout}
                                        className="cursor-pointer text-red-600 focus:text-red-600"
                                        data-testid="logout-menu-item"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Logout
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    )}
                </div>

                {/* Mobile title */}
                <div className="md:hidden pb-3 -mt-1">
                    <h1 
                        className="text-sm font-semibold text-[#003366] text-center"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                        Controller of Examinations Portal
                    </h1>
                </div>
            </div>
        </header>
    );
};

export default Header;
