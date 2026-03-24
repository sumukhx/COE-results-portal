import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, User, BookOpen, Calendar, GraduationCap, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AccountPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50" data-testid="account-page">
            <Header />
            
            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-fade-in">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-gray-600 hover:text-[#003366] mb-6"
                    data-testid="back-to-dashboard"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="text-sm font-medium">Back to Dashboard</span>
                </button>

                <Card className="border border-gray-200 shadow-sm" data-testid="profile-card">
                    <CardHeader className="text-center pb-2 pt-8">
                        <div className="flex justify-center mb-4">
                            <Avatar className="h-28 w-28 border-4 border-white shadow-lg">
                                <AvatarImage 
                                    src={user?.profile_photo} 
                                    alt={user?.name}
                                    className="object-cover"
                                />
                                <AvatarFallback className="bg-[#003366] text-white text-2xl">
                                    {user?.name?.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                            </Avatar>
                        </div>
                        <CardTitle 
                            className="text-2xl font-semibold text-gray-900"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                            data-testid="profile-name"
                        >
                            {user?.name}
                        </CardTitle>
                        <p className="text-sm text-gray-500 mt-1" data-testid="profile-role">
                            Student
                        </p>
                    </CardHeader>
                    <CardContent className="px-8 pb-8 pt-4">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Hash className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Roll Number</p>
                                    <p className="text-base font-semibold text-gray-900 mt-0.5" data-testid="profile-roll-number">
                                        {user?.student_id}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <BookOpen className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Program</p>
                                    <p className="text-base font-semibold text-gray-900 mt-0.5" data-testid="profile-program">
                                        {user?.program}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Calendar className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Academic Year</p>
                                    <p className="text-base font-semibold text-gray-900 mt-0.5" data-testid="profile-academic-year">
                                        {user?.academic_year}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <GraduationCap className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Current Semester</p>
                                    <p className="text-base font-semibold text-gray-900 mt-0.5" data-testid="profile-semester">
                                        Semester {user?.semester}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};

export default AccountPage;
