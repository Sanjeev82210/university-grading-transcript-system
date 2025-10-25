export type Role = 'admin' | 'teacher' | 'student';

export interface Section {
  id: string;
  name: string;
  teacherId: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  sectionIds?: string[];
  studentId?: string; // Links a user with a student record
}

export interface Course {
  courseCode: string;
  courseName: string;
  credits: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
}

export interface Transcript {
  courses: Course[];
  cumulativeGPA: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  major: string;
  studentId: string;
  avatarUrl: string;
  sectionId: string;
  transcript: Transcript;
}

export type NewStudentData = {
  studentId: string;
  name: string;
  email: string;
  major: string;
  sectionId: string;
};

export type StudentUpdateData = Partial<Pick<Student, 'name' | 'studentId' | 'sectionId'>>;


// --- Analytics Types ---
export interface GradeDistribution {
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  count: number;
}

export interface SectionAnalytics {
    averageGpa: number;
    gradeDistribution: GradeDistribution[];
    topPerformers: Student[];
}