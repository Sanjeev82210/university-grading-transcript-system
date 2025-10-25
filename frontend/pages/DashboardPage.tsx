
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Student, Section } from '../types';
import { fetchStudents, fetchAllSections } from '../services/database';

import CreateTranscriptTab from './tabs/CreateTranscriptTab';
import ViewAndManageTranscriptTab from './tabs/ViewAndManageTranscriptTab';
import AnalyticsDashboardTab from './tabs/AnalyticsDashboardTab';
import LoadingSpinner from '../components/LoadingSpinner';
import Card from '../components/Card';
import TranscriptDetail from '../components/TranscriptDetail';

type Tab = 'create' | 'update' | 'view' | 'analytics';

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const [student, setStudent] = useState<Student | null>(null);
    const [sections, setSections] = useState<Section[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user || user.role !== 'student') return;

        const loadStudentData = async () => {
            try {
                const [studentData, sectionData] = await Promise.all([
                    fetchStudents(user),
                    fetchAllSections()
                ]);

                if (studentData.length > 0) {
                    setStudent(studentData[0]);
                } else {
                    setError("Could not find your student record.");
                }
                setSections(sectionData);

            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load your data.");
            } finally {
                setLoading(false);
            }
        };

        loadStudentData();
    }, [user]);

    const handleTranscriptUpdate = (updatedStudent: Student) => {
        setStudent(updatedStudent);
    };

    if (loading) {
        return <Card><div className="flex justify-center items-center h-96"><LoadingSpinner /></div></Card>;
    }

    if (error) {
        return <Card><div className="p-6 text-red-500 dark:text-red-400">{error}</div></Card>;
    }

    if (!student) {
        return <Card><div className="p-6 text-slate-500 dark:text-slate-400">No student record found.</div></Card>;
    }

    const sectionName = sections.find(s => s.id === student.sectionId)?.name ?? 'Unknown Section';

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 dark:text-slate-200">My Academic Transcript</h2>
            <TranscriptDetail
                student={student}
                user={user}
                sectionName={sectionName}
                onTranscriptUpdate={handleTranscriptUpdate}
                mode="view"
                availableSections={sections}
            />
        </div>
    );
};


const AdminTeacherDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('create');

    const tabs = [
        { id: 'create', label: 'Create New Transcript', icon: 'fa-file-alt' },
        { id: 'update', label: 'Update Grades', icon: 'fa-edit' },
        { id: 'view', label: 'View Transcript', icon: 'fa-file-invoice' },
        { id: 'analytics', label: 'Analytics Dashboard', icon: 'fa-chart-bar' },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'create':
                return <CreateTranscriptTab onStudentCreated={() => setActiveTab('view')} />;
            case 'update':
                return <ViewAndManageTranscriptTab mode="update" />;
            case 'view':
                return <ViewAndManageTranscriptTab mode="view" />;
            case 'analytics':
                return <AnalyticsDashboardTab />;
            default:
                return null;
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="border-b border-slate-200 dark:border-slate-700">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as Tab)}
                            className={`whitespace-nowrap flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 focus:outline-none ${activeTab === tab.id
                                    ? 'border-violet-500 text-violet-600 font-semibold dark:text-violet-400'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'
                                }`}
                            aria-current={activeTab === tab.id ? 'page' : undefined}
                        >
                            <i className={`fas ${tab.icon} mr-2 w-5 text-center`}></i>
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="mt-8">
                {renderTabContent()}
            </div>
            <style>{`
                @keyframes fade-in {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

const DashboardPage: React.FC = () => {
    const { user } = useAuth();

    if (!user) return null; // Or a loading/error state

    return user.role === 'student' ? <StudentDashboard /> : <AdminTeacherDashboard />;
};

export default DashboardPage;