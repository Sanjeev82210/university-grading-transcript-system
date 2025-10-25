
import React, { useState, useCallback, useEffect } from 'react';
import { Student, Course, User, Section } from '../types';
import { addCourseToStudent, updateCourse, deleteCourse, updateStudent } from '../services/database';
import { generateReportCardPDF } from '../services/reportService';
import { useAuth } from '../context/AuthContext';
import Card from './Card';
import LoadingSpinner from './LoadingSpinner';

interface TranscriptDetailProps {
  student: Student | null;
  user: User | null;
  sectionName?: string | null;
  onTranscriptUpdate: (updatedStudent: Student) => void;
  mode: 'view' | 'update';
  availableSections: Section[];
}

const GradePill: React.FC<{ grade: string }> = ({ grade }) => {
    const gradeColorMap: { [key: string]: string } = {
        'A': 'bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300',
        'B': 'bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-300',
        'C': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/10 dark:text-yellow-300',
        'D': 'bg-orange-100 text-orange-800 dark:bg-orange-500/10 dark:text-orange-300',
        'F': 'bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-300',
    };
    return (
        <span className={`px-2 py-1 text-sm font-semibold rounded-full ${gradeColorMap[grade] || 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'}`}>
            {grade}
        </span>
    );
};

const AddCourseForm: React.FC<{ studentId: string, onCourseAdded: (student: Student) => void }> = ({ studentId, onCourseAdded }) => {
    const [courseCode, setCourseCode] = useState('');
    const [courseName, setCourseName] = useState('');
    const [credits, setCredits] = useState(3);
    const [grade, setGrade] = useState<'A' | 'B' | 'C' | 'D' | 'F'>('A');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!courseCode || !courseName || credits <= 0) {
            setError('Please fill in all fields with valid values.');
            return;
        }
        setError(null);
        setIsSubmitting(true);
        try {
            const newCourse: Course = { courseCode, courseName, credits, grade };
            const updatedStudent = await addCourseToStudent(studentId, newCourse);
            onCourseAdded(updatedStudent);
            // Reset form
            setCourseCode('');
            setCourseName('');
            setCredits(3);
            setGrade('A');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add course.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass = "mt-1 w-full text-sm border-slate-300 rounded-md shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200";
    const labelClass = "block text-xs font-medium text-slate-600 dark:text-slate-400";

    return (
        <Card className="mt-6 p-4 bg-slate-50 border-t dark:bg-slate-800/50 dark:border-slate-700">
            <h4 className="text-md font-semibold text-slate-700 mb-3 dark:text-slate-300">Add New Course</h4>
            {error && <div className="mb-3 text-sm text-red-600 bg-red-100 p-2 rounded-md dark:bg-red-500/10 dark:text-red-300">{error}</div>}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-end">
                <div className="md:col-span-1">
                    <label htmlFor="courseCode" className={labelClass}>Code</label>
                    <input type="text" id="courseCode" value={courseCode} onChange={e => setCourseCode(e.target.value)} className={inputClass} />
                </div>
                 <div className="md:col-span-2">
                    <label htmlFor="courseName" className={labelClass}>Name</label>
                    <input type="text" id="courseName" value={courseName} onChange={e => setCourseName(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <label htmlFor="credits" className={labelClass}>Credits</label>
                    <input type="number" id="credits" min="1" max="6" value={credits} onChange={e => setCredits(parseInt(e.target.value))} className={inputClass} />
                </div>
                <div>
                    <label htmlFor="grade" className={labelClass}>Grade</label>
                    <select id="grade" value={grade} onChange={e => setGrade(e.target.value as any)} className={inputClass}>
                        <option>A</option><option>B</option><option>C</option><option>D</option><option>F</option>
                    </select>
                </div>
                 <button type="submit" disabled={isSubmitting} className="w-full sm:col-span-2 md:col-span-1 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold py-2 px-3 rounded-md hover:opacity-90 transition-opacity disabled:from-violet-400 disabled:to-fuchsia-400 text-sm">
                    {isSubmitting ? 'Adding...' : 'Add'}
                </button>
            </form>
        </Card>
    );
};


const TranscriptDetail: React.FC<TranscriptDetailProps> = ({ student, user, sectionName, onTranscriptUpdate, mode, availableSections }) => {
  // State for inline editing courses
  const [editingCourseCode, setEditingCourseCode] = useState<string | null>(null);
  const [editingCourseName, setEditingCourseName] = useState('');
  const [editingGrade, setEditingGrade] = useState<'A' | 'B' | 'C' | 'D' | 'F'>('A');

  // State for inline editing student details
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [editedDetails, setEditedDetails] = useState({ name: '', studentId: '', sectionId: '' });
  const [isSavingDetails, setIsSavingDetails] = useState(false);
  const [editDetailsError, setEditDetailsError] = useState<string | null>(null);
  
  useEffect(() => {
    // Reset all editing states when student changes
    setEditingCourseCode(null);
    setIsEditingDetails(false);
    setEditDetailsError(null);
  }, [student]);

  const handleEditCourseClick = (course: Course) => {
    setEditingCourseCode(course.courseCode);
    setEditingCourseName(course.courseName);
    setEditingGrade(course.grade);
  };

  const handleCancelEditCourse = () => {
    setEditingCourseCode(null);
    setEditingCourseName('');
  };
  
  const handleSaveCourse = async (courseCode: string) => {
    if (!student || !editingCourseName.trim()) return;
    try {
      const updatedStudent = await updateCourse(student.id, courseCode, {
        courseName: editingCourseName,
        grade: editingGrade,
      });
      onTranscriptUpdate(updatedStudent);
      handleCancelEditCourse();
    } catch (error) {
      console.error("Failed to update course:", error);
    }
  };

  const handleDeleteCourse = async (courseCode: string) => {
      if (!student) return;
      if (window.confirm(`Are you sure you want to delete course ${courseCode}? This will affect the GPA.`)) {
          try {
              const updatedStudent = await deleteCourse(student.id, courseCode);
              onTranscriptUpdate(updatedStudent);
          } catch (error) {
              console.error("Failed to delete course:", error);
          }
      }
  };

  const handleEditDetailsClick = () => {
    if (!student) return;
    setIsEditingDetails(true);
    setEditedDetails({
        name: student.name,
        studentId: student.studentId,
        sectionId: student.sectionId,
    });
    setEditDetailsError(null);
  };

  const handleCancelEditDetails = () => {
    setIsEditingDetails(false);
    setEditDetailsError(null);
  };

  const handleDetailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditedDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveDetails = async () => {
    if (!student) return;
    setEditDetailsError(null);
    setIsSavingDetails(true);
    try {
        const updatedStudent = await updateStudent(student.id, editedDetails);
        onTranscriptUpdate(updatedStudent);
        setIsEditingDetails(false);
    } catch (err) {
        setEditDetailsError(err instanceof Error ? err.message : 'Failed to save details.');
    } finally {
        setIsSavingDetails(false);
    }
  };
  
  const handleDownloadReport = () => {
    if (student && sectionName) {
      generateReportCardPDF(student, sectionName);
    }
  };

  if (!student) {
    return (
      <Card>
        <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <i className="fas fa-user-graduate text-6xl text-slate-400 dark:text-slate-500 mb-4"></i>
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300">Select a Student</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Choose a student from the list to view their transcript details.</p>
        </div>
      </Card>
    );
  }
  
  // Define permissions based on user role and current mode
  const canAddCourses = (user?.role === 'admin' || user?.role === 'teacher') && mode === 'update';
  const canEditCourses = (user?.role === 'admin' || user?.role === 'teacher') && mode === 'update';
  const canDeleteCourses = user?.role === 'admin' && mode === 'update';
  const canEditStudentDetails = (user?.role === 'admin' || user?.role === 'teacher') && mode === 'update';
  const inputClass = "w-full text-sm p-1 border-slate-300 rounded-md shadow-sm focus:ring-1 focus:ring-violet-500 focus:border-violet-500 dark:bg-slate-600 dark:border-slate-500 dark:text-slate-200";


  return (
    <Card>
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <img src={student.avatarUrl} alt={student.name} className="w-24 h-24 rounded-full object-cover shadow-md" />
        <div className="flex-grow">
          {isEditingDetails && canEditStudentDetails ? (
            <div className="space-y-3 max-w-sm">
                <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Student Name</label>
                    <input type="text" name="name" value={editedDetails.name} onChange={handleDetailChange} className={inputClass} />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Student ID</label>
                    <input type="text" name="studentId" value={editedDetails.studentId} onChange={handleDetailChange} className={inputClass} />
                </div>
                 <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Section</label>
                    <select name="sectionId" value={editedDetails.sectionId} onChange={handleDetailChange} className={inputClass}>
                        {availableSections.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
                {editDetailsError && <p className="text-xs text-red-500 dark:text-red-400">{editDetailsError}</p>}
            </div>
          ) : (
            <>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{student.name}</h2>
                <p className="text-slate-600 dark:text-slate-400">{student.major}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Student ID: {student.studentId}</p>
                {sectionName && (mode !== 'view' || user?.role === 'student') && (
                    <p className="text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded-md mt-2 inline-block font-semibold dark:bg-slate-700 dark:text-slate-300">
                        Section: {sectionName}
                    </p>
                )}
            </>
          )}
        </div>
        <div className="flex flex-col items-end space-y-3 self-start sm:self-center">
             <div className="text-2xl font-bold text-slate-800 bg-slate-200 px-4 py-2 rounded-lg dark:bg-slate-700 dark:text-slate-200">
                GPA: {student.transcript.cumulativeGPA.toFixed(2)}
             </div>
             <button
                onClick={handleDownloadReport}
                className="flex items-center bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition text-sm w-full justify-center dark:bg-slate-600 dark:text-slate-300 dark:hover:bg-slate-500"
             >
                <i className="fas fa-download mr-2"></i>
                Download Report
             </button>
             {canEditStudentDetails && (
                <div className="w-full">
                    {isEditingDetails ? (
                        <div className="flex space-x-2">
                            <button onClick={handleSaveDetails} disabled={isSavingDetails} className="flex-1 text-sm bg-green-600 text-white font-semibold py-2 px-3 rounded-md hover:bg-green-700 transition disabled:bg-green-400">
                                {isSavingDetails ? 'Saving...' : 'Save'}
                            </button>
                            <button onClick={handleCancelEditDetails} className="flex-1 text-sm bg-slate-500 text-white font-semibold py-2 px-3 rounded-md hover:bg-slate-600 transition">Cancel</button>
                        </div>
                    ) : (
                        <button onClick={handleEditDetailsClick} className="w-full flex items-center justify-center bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition text-sm dark:bg-slate-600 dark:text-slate-300 dark:hover:bg-slate-500">
                            <i className="fas fa-user-edit mr-2"></i>
                            Edit Details
                        </button>
                    )}
                </div>
             )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 dark:text-slate-200">Courses</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-700/50">
                    <tr>
                        <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-400">Course Code</th>
                        <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-400">Course Name</th>
                        <th className="p-3 text-sm font-semibold text-slate-600 text-center dark:text-slate-400">Credits</th>
                        <th className="p-3 text-sm font-semibold text-slate-600 text-center dark:text-slate-400">Grade</th>
                        {(canEditCourses || canDeleteCourses) && <th className="p-3 text-sm font-semibold text-slate-600 text-center dark:text-slate-400">Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {student.transcript.courses.map((course, index) => (
                        <tr key={index} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                            <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{course.courseCode}</td>
                            <td className="p-3 text-slate-600 dark:text-slate-400">
                                {editingCourseCode === course.courseCode && canEditCourses ? (
                                    <input 
                                      type="text" 
                                      value={editingCourseName}
                                      onChange={(e) => setEditingCourseName(e.target.value)}
                                      className="w-full p-1 border border-blue-400 rounded-md bg-white dark:bg-slate-600 dark:border-blue-500"
                                      autoFocus
                                    />
                                ) : (
                                    course.courseName
                                )}
                            </td>
                            <td className="p-3 text-slate-600 text-center dark:text-slate-400">{course.credits}</td>
                            <td className="p-3 text-center">
                                {editingCourseCode === course.courseCode && canEditCourses ? (
                                    <select
                                        value={editingGrade}
                                        onChange={e => setEditingGrade(e.target.value as any)}
                                        className="text-sm border-blue-400 rounded-md shadow-sm dark:bg-slate-600 dark:border-blue-500"
                                    >
                                        <option>A</option><option>B</option><option>C</option><option>D</option><option>F</option>
                                    </select>
                                ) : (
                                    <GradePill grade={course.grade} />
                                )}
                            </td>
                            {(canEditCourses || canDeleteCourses) && (
                                <td className="p-3 text-center">
                                    {editingCourseCode === course.courseCode ? (
                                        <div className="flex items-center justify-center space-x-2">
                                            <button onClick={() => handleSaveCourse(course.courseCode)} className="text-green-600 hover:text-green-500 dark:text-green-400 dark:hover:text-green-300"><i className="fas fa-check"></i></button>
                                            <button onClick={handleCancelEditCourse} className="text-red-600 hover:text-red-500 dark:text-red-400 dark:hover:text-red-300"><i className="fas fa-times"></i></button>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center space-x-3">
                                            {canEditCourses && <button onClick={() => handleEditCourseClick(course)} className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"><i className="fas fa-pencil-alt"></i></button>}
                                            {canDeleteCourses && <button onClick={() => handleDeleteCourse(course.courseCode)} className="text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"><i className="fas fa-trash-alt"></i></button>}
                                        </div>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        {canAddCourses && <AddCourseForm studentId={student.id} onCourseAdded={onTranscriptUpdate} />}
      </div>
    </Card>
  );
};

export default TranscriptDetail;