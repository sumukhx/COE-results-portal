import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Download, Printer, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const backendUrl = process.env.REACT_APP_BACKEND_URL || '';
const API_URL = `${backendUrl}/api`;

export const ResultPage = () => {
    const { token, user } = useAuth();
    const navigate = useNavigate();
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchResult = async () => {
            try {
                const response = await axios.get(`${API_URL}/result/sem5`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setResult(response.data);
            } catch (err) {
                setError('Failed to load result. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchResult();
    }, [token]);

    const handleDownloadPDF = () => {
        if (result?.pdf_url) {
            window.open(result.pdf_url, '_blank');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#003366]"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="text-center text-red-600">{error}</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50" data-testid="result-page">
            <Header />
            
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-fade-in">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-gray-600 hover:text-[#003366] mb-6 no-print"
                    data-testid="back-button"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="text-sm font-medium">Back to Dashboard</span>
                </button>

                <Card className="border border-gray-200 shadow-sm" data-testid="result-card">
                    <CardContent className="p-6 sm:p-8">
                        {/* Header */}
                        <div className="text-center mb-8 border-b border-gray-200 pb-6">
                            <h1 
                                className="text-2xl sm:text-3xl font-bold text-[#003366] mb-2"
                                style={{ fontFamily: 'Poppins, sans-serif' }}
                            >
                                Bennett University
                            </h1>
                            <h2 
                                className="text-lg sm:text-xl font-semibold text-gray-700"
                                style={{ fontFamily: 'Poppins, sans-serif' }}
                            >
                                Result Statement
                            </h2>
                            <p className="text-gray-500 mt-2">
                                Semester – {result?.semester} ({result?.exam_date})
                            </p>
                        </div>

                        {/* Student Info */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</p>
                                <p className="text-sm font-semibold text-gray-900 mt-1" data-testid="result-student-name">
                                    {result?.student?.name}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Roll Number</p>
                                <p className="text-sm font-semibold text-gray-900 mt-1" data-testid="result-roll-number">
                                    {result?.student?.student_id}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Program</p>
                                <p className="text-sm font-semibold text-gray-900 mt-1" data-testid="result-program">
                                    {result?.student?.program}
                                </p>
                            </div>
                        </div>

                        {/* Results Table */}
                        <div className="overflow-x-auto mb-8">
                            <table className="result-table w-full" data-testid="result-table">
                                <thead>
                                    <tr>
                                        <th className="text-left">Course Code</th>
                                        <th className="text-left">Course Name</th>
                                        <th className="text-center">Credits</th>
                                        <th className="text-center">Grade Point</th>
                                        <th className="text-center">Grade</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {result?.courses?.map((course, index) => (
                                        <tr key={index} data-testid={`course-row-${index}`}>
                                            <td className="font-medium">{course.code}</td>
                                            <td>{course.name}</td>
                                            <td className="text-center">{course.credits}</td>
                                            <td className="text-center">{course.grade_point}</td>
                                            <td className="text-center font-semibold">{course.grade}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Summary */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 p-4 bg-[#003366] rounded-lg text-white">
                            <div className="text-center">
                                <p className="text-xs font-medium opacity-80 uppercase tracking-wider">SGPA</p>
                                <p className="text-2xl font-bold mt-1" data-testid="sgpa">
                                    {result?.summary?.sgpa}
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-xs font-medium opacity-80 uppercase tracking-wider">CGPA</p>
                                <p className="text-2xl font-bold mt-1" data-testid="cgpa">
                                    {result?.summary?.cgpa}
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-xs font-medium opacity-80 uppercase tracking-wider">Credits Completed</p>
                                <p className="text-2xl font-bold mt-1" data-testid="credits-completed">
                                    {result?.summary?.credits_completed}
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-xs font-medium opacity-80 uppercase tracking-wider">Credits Registered</p>
                                <p className="text-2xl font-bold mt-1" data-testid="credits-registered">
                                    {result?.summary?.credits_registered}
                                </p>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end border-t border-gray-200 pt-6">
                            <div className="text-right">
                                <p className="text-sm font-semibold text-gray-900">Controller of Examination</p>
                                <p className="text-xs text-gray-500 mt-1">Bennett University</p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-gray-200 no-print">
                            <Button
                                onClick={handleDownloadPDF}
                                className="bg-[#003366] hover:bg-[#002244] text-white flex-1"
                                data-testid="download-button"
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Download Result Statement
                            </Button>
                            <Button
                                onClick={handlePrint}
                                variant="outline"
                                className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white flex-1"
                                data-testid="print-button"
                            >
                                <Printer className="mr-2 h-4 w-4" />
                                Print
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};

export default ResultPage;
