import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import { useAuth } from '../../context/AuthContext';
import { createStudent, fetchAllSections, fetchSectionsByTeacherId, fetchAllMajors } from '../../services/database';
import { NewStudentData, Section } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';

interface CreateTranscriptTabProps {
    onStudentCreated: () => void;
}

const CreateTranscriptTab: React.FC<CreateTranscriptTabProps> = ({ onStudentCreated }) => {
    const { user } = useAuth();
    const [formData, setFormData] = useState<NewStudentData>({
        studentId: '',
        name: '',
        email: '',
        major: '',
        sectionId: ''
    });
    const [sections, setSections] = useState<Section[]>([]);
    const [majors, setMajors] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        if (!user) return;
        const loadInitialData = async () => {
            try {
                // Fetch sections and majors in parallel
                const [sectionData, majorsData] = await Promise.all([
                    user.role === 'admin' ? fetchAllSections() : fetchSectionsByTeacherId(user.id),
                    fetchAllMajors()
                ]);

                setSections(sectionData);
                setMajors(majorsData);

                // Reset form fields to ensure placeholders are shown for both dropdowns
                setFormData(prev => ({
                    ...prev,
                    major: '',
                    sectionId: ''
                }));

            } catch (err) {
                console.error("Failed to fetch initial form data:", err);
                setError("Could not load form data. Please refresh the page.");
            }
        };
        loadInitialData();
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.major || !formData.sectionId) {
            setError('Please select a major and a section.');
            return;
        }
        setLoading(true);
        setError(null);
        setSuccess(null);
        try {
            const newStudent = await createStudent(formData);
            setSuccess(`Successfully created transcript for ${newStudent.name} (${newStudent.studentId}).`);
            // Fully reset the form to its initial state
            setFormData({ studentId: '', name: '', email: '', major: '', sectionId: '' });
            setTimeout(onStudentCreated, 2000); // Navigate after a short delay
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = "w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-violet-500 focus:border-violet-500 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200 dark:placeholder-slate-400";
    const labelClasses = "block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300";

    return (
        <Card className="p-6 sm:p-8">
            <div className="flex items-start sm:items-center mb-6">
                <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white font-bold rounded-full text-xl mr-4">1</span>
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-200">Create New Transcript</h2>
                    <p className="text-slate-500 text-sm dark:text-slate-400">Enter student information to create a new transcript record</p>
                </div>
            </div>
            
            {error && <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-300" role="alert">{error}</div>}
            {success && <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-300" role="alert">{success}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="studentId" className={labelClasses}>Student ID *</label>
                    <input type="text" name="studentId" id="studentId" required value={formData.studentId} onChange={handleChange} placeholder="e.g., S12345" className={inputClasses} />
                </div>
                <div>
                    <label htmlFor="name" className={labelClasses}>Student Name *</label>
                    <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} placeholder="e.g., John Doe" className={inputClasses} />
                </div>
                <div>
                    <label htmlFor="email" className={labelClasses}>Email *</label>
                    <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} placeholder="e.g., john.doe@university.edu" className={inputClasses} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="major" className={labelClasses}>Major *</label>
                        <select name="major" id="major" required value={formData.major} onChange={handleChange} className={`${inputClasses} ${!formData.major ? 'text-slate-400 dark:text-slate-400' : 'text-slate-900 dark:text-slate-200'}`}>
                            <option value="" disabled>Select major</option>
                            {majors.map(major => <option key={major} value={major}>{major}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="sectionId" className={labelClasses}>Section *</label>
                        <select name="sectionId" id="sectionId" required value={formData.sectionId} onChange={handleChange} className={`${inputClasses} ${!formData.sectionId ? 'text-slate-400 dark:text-slate-400' : 'text-slate-900 dark:text-slate-200'}`}>
                            <option value="" disabled>Select section</option>
                            {sections.map(section => <option key={section.id} value={section.id}>{section.name}</option>)}
                        </select>
                    </div>
                </div>
                <div>
                    <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 disabled:from-violet-400 disabled:to-fuchsia-400">
                        {loading ? <LoadingSpinner size="sm" /> : 'Create Transcript'}
                    </button>
                </div>
            </form>
        </Card>
    );
};

export default CreateTranscriptTab;