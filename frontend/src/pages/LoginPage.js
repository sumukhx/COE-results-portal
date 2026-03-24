import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { AlertCircle, Eye, EyeOff, Lock, User } from 'lucide-react';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_8a6cb823-46f2-49d8-827f-0fde6e11a0d5/artifacts/4air8z1x_image.png";

export const LoginPage = () => {
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Redirect if already authenticated
    if (isAuthenticated) {
        const from = location.state?.from?.pathname || '/dashboard';
        navigate(from, { replace: true });
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await login(studentId, password);
            const from = location.state?.from?.pathname || '/dashboard';
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.detail || 'Invalid credentials. Please contact COE Office.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen login-bg flex items-center justify-center p-4" data-testid="login-page">
            <div className="w-full max-w-md">
                <Card className="shadow-xl border-0">
                    <CardHeader className="text-center pb-2 pt-8">
                        <div className="flex justify-center mb-4">
                            <img
                                src={LOGO_URL}
                                alt="Bennett University"
                                className="h-20 w-auto object-contain"
                                data-testid="login-logo"
                            />
                        </div>
                        <h1 
                            className="text-xl font-semibold text-[#003366] mt-2"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                            Controller of Examinations
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Sign in to access your results
                        </p>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <form onSubmit={handleSubmit} className="space-y-5" data-testid="login-form">
                            {error && (
                                <div 
                                    className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
                                    data-testid="login-error"
                                >
                                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                                    <span>{error}</span>
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="studentId" className="text-gray-700 font-medium">
                                    Student ID
                                </Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="studentId"
                                        type="text"
                                        placeholder="Enter your Student ID"
                                        value={studentId}
                                        onChange={(e) => setStudentId(e.target.value)}
                                        className="pl-10 h-11"
                                        required
                                        autoComplete="off"
                                        data-testid="student-id-input"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-gray-700 font-medium">
                                    Password
                                </Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="pl-10 pr-10 h-11"
                                        required
                                        autoComplete="off"
                                        data-testid="password-input"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        data-testid="toggle-password"
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-11 bg-[#003366] hover:bg-[#002244] text-white font-medium"
                                disabled={isLoading}
                                data-testid="login-button"
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                        <span>Signing in...</span>
                                    </div>
                                ) : (
                                    'Sign In'
                                )}
                            </Button>
                        </form>

                        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                            <p className="text-xs text-gray-400">
                                For login issues, contact the COE Office
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default LoginPage;
