
import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import { useAuth } from '../../context/AuthContext';
import { Section, SectionAnalytics, GradeDistribution } from '../../types';
import { fetchAllSections, fetchSectionsByTeacherId, getAverageGpaForSection, getGradeDistributionForSection, getTopPerformingStudents } from '../../services/database';
import { generateAnalyticsReportPDF } from '../../services/reportService';
import LoadingSpinner from '../../components/LoadingSpinner';

const AnalyticsDashboardTab: React.FC = () => {
    const { user } = useAuth();
    const [sections, setSections] = useState<Section[]>([]);
    const [selectedSectionId, setSelectedSectionId] = useState<string>('');
    const [loadingSections, setLoadingSections] = useState(true);
    const [loadingAnalytics, setLoadingAnalytics] = useState(false);
    const [analyticsData, setAnalyticsData] = useState<SectionAnalytics | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadSections = async () => {
            if (!user) return;
            try {
                const fetchedSections = user.role === 'admin'
                    ? await fetchAllSections()
                    : await fetchSectionsByTeacherId(user.id);
                setSections(fetchedSections);
                if (fetchedSections.length > 0) {
                    // Automatically select the first section
                    setSelectedSectionId(fetchedSections[0].id);
                }
            } catch (err) {
                setError("Failed to load sections.");
            } finally {
                setLoadingSections(false);
            }
        };
        loadSections();
    }, [user]);

    useEffect(() => {
        const loadAnalytics = async () => {
            if (!selectedSectionId) {
                setAnalyticsData(null);
                return;
            };

            setLoadingAnalytics(true);
            setAnalyticsData(null);
            setError(null);
            try {
                // Fetch all analytics data in parallel
                const [avgGpa, gradeDist, topPerformers] = await Promise.all([
                    getAverageGpaForSection(selectedSectionId),
                    getGradeDistributionForSection(selectedSectionId),
                    getTopPerformingStudents(5, selectedSectionId) // Get top 5
                ]);
                
                setAnalyticsData({
                    averageGpa: avgGpa,
                    gradeDistribution: gradeDist,
                    topPerformers: topPerformers
                });

            } catch (err) {
                 setError("Failed to load analytics for this section.");
            } finally {
                setLoadingAnalytics(false);
            }
        };
        loadAnalytics();
    }, [selectedSectionId]);
    
    const handleDownloadReport = () => {
        const selectedSection = sections.find(s => s.id === selectedSectionId);
        if (analyticsData && selectedSection) {
            generateAnalyticsReportPDF(analyticsData, selectedSection.name);
        }
    };

    if (loadingSections) {
        return <Card><div className="flex justify-center items-center h-48"><LoadingSpinner /></div></Card>;
    }

    if (error) {
        return <div className="text-red-500 bg-red-100 p-4 rounded-lg dark:bg-red-500/10 dark:text-red-400">{error}</div>;
    }
    
    const Bar = ({ grade, count, maxCount }: { grade: string, count: number, maxCount: number }) => {
        const gradeColorMap: { [key: string]: string } = {
            'A': 'bg-green-500', 'B': 'bg-blue-500', 'C': 'bg-yellow-500',
            'D': 'bg-orange-500', 'F': 'bg-red-500',
        };
        const height = maxCount > 0 ? (count / maxCount) * 100 : 0;
        return (
            <div className="flex flex-col items-center h-48 justify-end">
                <div 
                    className={`w-10 rounded-t-md ${gradeColorMap[grade]}`} 
                    style={{ height: `${height}%`, transition: 'height 0.5s ease-in-out' }}
                    title={`Count: ${count}`}
                ></div>
                <span className="mt-2 text-sm font-semibold">{grade}</span>
            </div>
        );
    };

    return (
        <Card className="p-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Section Analytics</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Select a section to view its performance data.</p>
                </div>
                {sections.length > 0 && (
                     <select 
                        value={selectedSectionId} 
                        onChange={e => setSelectedSectionId(e.target.value)}
                        className="w-full sm:w-64 px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-violet-500 focus:border-violet-500 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                    >
                        {sections.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                )}
            </div>

            {loadingAnalytics ? (
                <div className="flex justify-center items-center h-96"><LoadingSpinner /></div>
            ) : analyticsData ? (
                <div className="space-y-8">
                     {analyticsData && selectedSectionId && (
                        <div className="flex justify-end">
                            <button
                                onClick={handleDownloadReport}
                                className="flex items-center bg-violet-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-violet-700 transition text-sm"
                            >
                                <i className="fas fa-file-pdf mr-2"></i>
                                Download Section Summary
                            </button>
                        </div>
                     )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-50 p-6 rounded-lg text-center dark:bg-slate-800">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase dark:text-slate-400">Average GPA</h3>
                            <p className="text-4xl font-bold text-slate-800 mt-2 dark:text-slate-200">{analyticsData.averageGpa.toFixed(2)}</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-lg text-center dark:bg-slate-800">
                             <h3 className="text-sm font-semibold text-slate-500 uppercase dark:text-slate-400">Total Students</h3>
                            <p className="text-4xl font-bold text-slate-800 mt-2 dark:text-slate-200">{analyticsData.topPerformers.length}</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 dark:text-slate-200">Grade Distribution</h3>
                        <div className="bg-slate-50 p-6 rounded-lg flex justify-around items-end space-x-4 dark:bg-slate-800">
                            {analyticsData.gradeDistribution.map(g => (
                                <Bar key={g.grade} grade={g.grade} count={g.count} maxCount={Math.max(...analyticsData.gradeDistribution.map(d => d.count), 0)} />
                            ))}
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold mb-4 dark:text-slate-200">Top 5 Performers</h3>
                         <div className="overflow-x-auto">
                             <table className="w-full text-left">
                                 <thead className="bg-slate-50 dark:bg-slate-700/50">
                                     <tr>
                                         <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-400">Name</th>
                                         <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-400">Major</th>
                                         <th className="p-3 text-sm font-semibold text-slate-600 text-right dark:text-slate-400">GPA</th>
                                     </tr>
                                 </thead>
                                 <tbody>
                                     {analyticsData.topPerformers.map(student => (
                                         <tr key={student.id} className="border-b border-slate-200 dark:border-slate-700">
                                             <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{student.name}</td>
                                             <td className="p-3 text-slate-600 dark:text-slate-400">{student.major}</td>
                                             <td className="p-3 text-slate-600 text-right font-semibold dark:text-slate-300">{student.transcript.cumulativeGPA.toFixed(2)}</td>
                                         </tr>
                                     ))}
                                 </tbody>
                             </table>
                         </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-16 text-slate-500 dark:text-slate-400">
                    <p>{sections.length > 0 ? 'Select a section to view analytics.' : 'No sections available to analyze.'}</p>
                </div>
            )}
        </Card>
    );
};

export default AnalyticsDashboardTab;