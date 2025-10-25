
import React, { useState, useMemo, useEffect } from 'react';
import { Student, Section } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { fetchStudents, fetchSectionsByTeacherId, fetchAllSections } from '../../services/database';
import StudentList from '../../components/StudentList';
import TranscriptDetail from '../../components/TranscriptDetail';
import LoadingSpinner from '../../components/LoadingSpinner';
import Card from '../../components/Card';

interface ViewAndManageTranscriptTabProps {
  mode: 'view' | 'update';
}

const ViewAndManageTranscriptTab: React.FC<ViewAndManageTranscriptTabProps> = ({ mode }) => {
  const { user } = useAuth();
  
  // Data state
  const [students, setStudents] = useState<Student[]>([]);
  const [allSections, setAllSections] = useState<Section[]>([]); // For admin view
  const [teacherSections, setTeacherSections] = useState<Section[]>([]); // For teacher view
  
  // UI State
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<Section | null>(null); // For teacher workflow

  useEffect(() => {
    const loadData = async () => {
        if (!user) {
          setLoading(false);
          return;
        }
    
        setLoading(true);
        setError(null);
        setSelectedSection(null);
        setSelectedStudentId(null);

        try {
            const studentData = await fetchStudents(user);
            setStudents(studentData);

            if (user.role === 'teacher' && user.id) {
                const sectionData = await fetchSectionsByTeacherId(user.id);
                setTeacherSections(sectionData);
            } else if (user.role === 'admin') {
                const allSectionData = await fetchAllSections();
                setAllSections(allSectionData);
            }

        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data.';
            setError(errorMessage);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    loadData();
  }, [user]);

  // Memoized derived state
  const filteredStudentsForTeacher = useMemo(() => {
    if (user?.role !== 'teacher' || !selectedSection) {
      return [];
    }
    return students.filter(s => s.sectionId === selectedSection.id);
  }, [students, selectedSection, user]);

  const selectedStudent = useMemo(() => {
    if (!selectedStudentId) return null;
    return students.find(s => s.id === selectedStudentId) || null;
  }, [selectedStudentId, students]);
  
  // Event Handlers
  const handleSelectSection = (sectionId: string) => {
    const section = teacherSections.find(s => s.id === sectionId);
    if (section) {
        setSelectedSection(section);
        setSelectedStudentId(null); // Reset student selection when section changes
    }
  };

  const handleBackToSections = () => {
    setSelectedSection(null);
    setSelectedStudentId(null);
  };

  const handleTranscriptUpdate = (updatedStudent: Student) => {
    setStudents(prevStudents => 
      prevStudents.map(s => s.id === updatedStudent.id ? updatedStudent : s)
    );
  };

  // Loading and Error states
  if (loading) {
    return (
      <Card>
          <div className="flex justify-center items-center h-96">
              <LoadingSpinner />
          </div>
      </Card>
    );
  }
  if (error) {
    return <div className="text-red-500 bg-red-100 p-4 rounded-lg dark:bg-red-500/10 dark:text-red-400">{error}</div>;
  }
  
  // ---- Render logic for different roles ----

  // ADMIN VIEW
  if (user?.role === 'admin') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <StudentList
            students={students}
            onSelectStudent={setSelectedStudentId}
            selectedStudentId={selectedStudentId}
          />
        </div>
        <div className="lg:col-span-2">
          <TranscriptDetail 
            student={selectedStudent} 
            user={user}
            sectionName={allSections.find(s => s.id === selectedStudent?.sectionId)?.name}
            onTranscriptUpdate={handleTranscriptUpdate}
            mode={mode}
            availableSections={allSections}
          />
        </div>
      </div>
    );
  }

  // TEACHER VIEW
  if (user?.role === 'teacher') {
    // Stage 1: Teacher selects a section
    if (!selectedSection) {
      return (
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-4 dark:text-slate-200">Select a Class</h2>
            {teacherSections.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {teacherSections.map(section => (
                        <button 
                            key={section.id} 
                            onClick={() => handleSelectSection(section.id)} 
                            className="p-6 text-left bg-slate-50 rounded-lg hover:bg-violet-100 transition shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 dark:bg-slate-700/50 dark:hover:bg-violet-500/10"
                        >
                            <i className="fas fa-chalkboard-teacher text-2xl text-violet-500 dark:text-violet-400 mb-3"></i>
                            <h3 className="font-semibold text-slate-800 dark:text-slate-200">{section.name}</h3>
                        </button>
                    ))}
                </div>
            ) : (
                <p className="text-slate-500 dark:text-slate-400">You are not currently assigned to any classes.</p>
            )}
          </div>
        </Card>
      );
    }
    
    // Stage 2: Teacher views students for the selected section
    return (
      <>
        <div className="mb-6">
            <button onClick={handleBackToSections} className="flex items-center text-sm font-semibold text-slate-600 hover:text-violet-600 transition dark:text-slate-400 dark:hover:text-violet-400">
                <i className="fas fa-arrow-left mr-2"></i>
                Back to My Classes
            </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold text-slate-800 mb-4 dark:text-slate-200">
                Students in <span className="text-violet-600 dark:text-violet-400">{selectedSection.name}</span>
            </h3>
            <StudentList
              students={filteredStudentsForTeacher}
              onSelectStudent={setSelectedStudentId}
              selectedStudentId={selectedStudentId}
            />
          </div>
          <div className="lg:col-span-2">
            <TranscriptDetail 
              student={selectedStudent} 
              user={user}
              sectionName={selectedSection.name}
              onTranscriptUpdate={handleTranscriptUpdate}
              mode={mode}
              availableSections={teacherSections}
            />
          </div>
        </div>
      </>
    );
  }

  // Fallback for no user or unknown role
  return null;
};

export default ViewAndManageTranscriptTab;