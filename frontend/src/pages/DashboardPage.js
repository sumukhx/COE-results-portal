import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { FileText, GraduationCap, Calendar, BookOpen } from 'lucide-react';

export const DashboardPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50" data-testid="dashboard-page">
            <Header />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-fade-in">
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 
                        className="text-2xl sm:text-3xl font-semibold text-[#003366]"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                        data-testid="welcome-message"
                    >
                        Welcome, {user?.name}
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Access your academic results and information
                    </p>
                </div>

                {/* Student Info Card */}
                <Card className="mb-8 border border-gray-200 shadow-sm" data-testid="student-info-card">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-[#003366]" />
                            Student Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <FileText className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Roll Number</p>
                                    <p className="text-sm font-semibold text-gray-900 mt-0.5" data-testid="roll-number">
                                        {user?.student_id}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <BookOpen className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Program</p>
                                    <p className="text-sm font-semibold text-gray-900 mt-0.5" data-testid="program">
                                        {user?.program}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Calendar className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Academic Year</p>
                                    <p className="text-sm font-semibold text-gray-900 mt-0.5" data-testid="academic-year">
                                        {user?.academic_year}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <GraduationCap className="h-5 w-5 text-[#003366]" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Current Semester</p>
                                    <p className="text-sm font-semibold text-gray-900 mt-0.5" data-testid="semester">
                                        Semester {user?.semester}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Available Results */}
                <Card className="border border-gray-200 shadow-sm" data-testid="results-card">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-semibold text-gray-900">
                            Available Results
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div className="mb-4 sm:mb-0">
                                <h3 className="font-semibold text-gray-900">Semester 5 Result</h3>
                                <p className="text-sm text-gray-500 mt-1">Examination: March 2026</p>
                            </div>
                            <Button
                                onClick={() => navigate('/result/sem5')}
                                className="bg-[#003366] hover:bg-[#002244] text-white"
                                data-testid="view-result-button"
                            >
                                <FileText className="mr-2 h-4 w-4" />
                                View Semester 5 Result
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};

export default DashboardPage;
