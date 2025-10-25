
import React, { useState, useMemo } from 'react';
import { Student } from '../types';
import Card from './Card';

interface StudentListProps {
  students: Student[];
  onSelectStudent: (studentId: string) => void;
  selectedStudentId: string | null;
}

const StudentList: React.FC<StudentListProps> = ({ students, onSelectStudent, selectedStudentId }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = useMemo(() => {
    return students.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.major.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);

  return (
    <Card>
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Students</h2>
        <div className="relative mt-4">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"></i>
          <input
            type="text"
            placeholder="Search by name, ID, or major..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition bg-white text-slate-800 placeholder-slate-400 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200 dark:placeholder-slate-400"
          />
        </div>
      </div>
      <div className="overflow-y-auto max-h-[600px]">
        {filteredStudents.length > 0 ? (
          <ul>
            {filteredStudents.map(student => (
              <li key={student.id}>
                <button
                  onClick={() => onSelectStudent(student.id)}
                  className={`w-full text-left p-4 flex items-center space-x-4 transition duration-150 ease-in-out border-l-4 ${
                    selectedStudentId === student.id ? 'bg-violet-100/50 border-violet-500 dark:bg-violet-500/10' : 'border-transparent hover:bg-violet-100/30 dark:hover:bg-slate-700/50'
                  }`}
                >
                  <img src={student.avatarUrl} alt={student.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{student.major}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-4 text-slate-500 dark:text-slate-400">No students found.</p>
        )}
      </div>
    </Card>
  );
};

export default StudentList;