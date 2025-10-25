//
// THIS FILE SIMULATES A BACKEND API
//
// It's the only place where the frontend code should interact with data.
// It contains functions that mimic network requests to fetch, create, and update data.
// In a real-world application, the functions in this file would be replaced
// with actual `fetch` or `axios` calls to a REST or GraphQL API.
//

import { User, Student, Role, Section, Course, NewStudentData, GradeDistribution, StudentUpdateData } from '../types';
import { MOCK_USERS, MOCK_PASSWORDS, MOCK_STUDENTS, MOCK_SECTIONS, MOCK_MAJORS, DEFAULT_AVATAR_URL } from './mockData';

const STUDENTS_STORAGE_KEY = 'university_transcript_students';

// --- Centralized, Persistent Data State Management ---

// Initialize the data store when the module is first loaded.
// This ensures that mock data is only used if localStorage is empty.
(() => {
    try {
        if (!localStorage.getItem(STUDENTS_STORAGE_KEY)) {
            const initialStudents = JSON.parse(JSON.stringify(MOCK_STUDENTS)); // Deep copy
            localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(initialStudents));
        }
    } catch (error) {
        console.error("Failed to initialize student data in localStorage:", error);
    }
})();

/**
 * Reads the current student data directly from localStorage.
 * This is the single, authoritative source for the student list.
 */
const getStudents = (): Student[] => {
    try {
        const storedData = localStorage.getItem(STUDENTS_STORAGE_KEY);
        return storedData ? JSON.parse(storedData) : [];
    } catch (error) {
        console.error("Failed to parse student data from localStorage:", error);
        return []; // Return empty array on error to prevent crashes
    }
};

/**
 * Saves the entire student state to localStorage.
 * This function should be called after any modification to the student list.
 * @param updatedStudents The full array of students to save.
 */
const updateAndSaveStudents = (updatedStudents: Student[]): void => {
    try {
        localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(updatedStudents));
    } catch (error) {
        console.error("Failed to save students to localStorage", error);
    }
};


// --- Helpers ---
const calculateGPA = (courses: Course[]): number => {
    if (courses.length === 0) return 0.0;

    const gradePoints: { [key: string]: number } = { 'A': 4.0, 'B': 3.0, 'C': 2.0, 'D': 1.0, 'F': 0.0 };
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {
        totalPoints += (gradePoints[course.grade] || 0) * course.credits;
        totalCredits += course.credits;
    });

    return totalCredits > 0 ? totalPoints / totalCredits : 0.0;
};


// --- API Simulations ---

/**
 * Simulates a login request.
 * @param email The user's email.
 * @param password The user's password.
 * @returns A Promise resolving to the User object or null if authentication fails.
 */
export const authenticateUser = (email: string, password: string): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email === email);
      if (user && MOCK_PASSWORDS[email] === password) {
        if (user.role === 'student') {
            const students = getStudents();
            const studentRecord = students.find(s => s.email.toLowerCase() === user.email.toLowerCase());
            if (studentRecord) {
                resolve({ ...user, studentId: studentRecord.id });
                return;
            }
        }
        resolve(user);
      } else {
        resolve(null);
      }
    }, 500); // Simulate network delay
  });
};

/**
 * Simulates fetching student data based on user role.
 * @param user The authenticated user object.
 * @returns A Promise resolving to an array of Student objects.
 */
export const fetchStudents = (user: User): Promise<Student[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const allStudents = getStudents();
            if (user.role === 'admin') {
                resolve(allStudents);
            } else if (user.role === 'teacher' && user.sectionIds) {
                const teacherSectionIds = new Set(user.sectionIds);
                const filteredStudents = allStudents.filter(student => teacherSectionIds.has(student.sectionId));
                resolve(filteredStudents);
            } else if (user.role === 'student' && user.studentId) {
                const studentRecord = allStudents.find(s => s.id === user.studentId);
                resolve(studentRecord ? [studentRecord] : []);
            }
            else {
                resolve([]);
            }
        }, 500);
    });
};

/**
 * Fetches a single student by their unique ID.
 * @param studentId The ID of the student to fetch.
 * @returns A Promise resolving to the Student object or null if not found.
 */
export const fetchStudentById = (studentId: string): Promise<Student | null> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const students = getStudents();
            const student = students.find(s => s.id === studentId);
            resolve(student || null);
        }, 300);
    });
};


/**
 * Simulates fetching all sections.
 * @returns A Promise resolving to an array of all Section objects.
 */
export const fetchAllSections = (): Promise<Section[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_SECTIONS), 300);
    });
};

/**
 * Simulates fetching all available majors.
 * @returns A Promise resolving to an array of strings.
 */
export const fetchAllMajors = (): Promise<string[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_MAJORS), 200);
    });
};


/**
 * Simulates fetching sections assigned to a specific teacher.
 * @param teacherId The ID of the teacher.
 * @returns A Promise resolving to an array of Section objects.
 */
export const fetchSectionsByTeacherId = (teacherId: string): Promise<Section[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const sections = MOCK_SECTIONS.filter(s => s.teacherId === teacherId);
            resolve(sections);
        }, 300);
    });
};

// --- Student & Course Management API Simulations ---

/**
 * Creates a new student record.
 * @param data The data for the new student.
 * @returns A Promise resolving to the newly created Student object.
 */
export const createStudent = (data: NewStudentData): Promise<Student> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            if (students.some(s => s.studentId.toLowerCase() === data.studentId.toLowerCase())) {
                return reject(new Error(`Student ID '${data.studentId}' already exists.`));
            }
            if (students.some(s => s.email.toLowerCase() === data.email.toLowerCase())) {
                return reject(new Error(`Email '${data.email}' is already in use.`));
            }
            
            const newStudent: Student = {
                id: `id-${Date.now()}`,
                ...data,
                avatarUrl: DEFAULT_AVATAR_URL,
                transcript: {
                    courses: [],
                    cumulativeGPA: 0.0,
                },
            };
            
            const updatedStudents = [newStudent, ...students];
            updateAndSaveStudents(updatedStudents);
            resolve(newStudent);
        }, 500);
    });
};

/**
 * Deletes a student record from the system.
 * @param studentId The ID of the student to delete.
 * @returns A promise that resolves with success status.
 */
export const deleteStudent = (studentId: string): Promise<{ success: boolean }> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            const initialLength = students.length;
            const updatedStudents = students.filter(s => s.id !== studentId);
            
            if (updatedStudents.length === initialLength) {
                 return reject(new Error('Student not found.'));
            }
            updateAndSaveStudents(updatedStudents);
            resolve({ success: true });
        }, 500);
    });
};

/**
 * Updates a student's core details (e.g., name, studentId, sectionId).
 * @param studentDbId The database ID of the student to update.
 * @param updates An object containing the fields to update.
 * @returns A Promise resolving to the updated Student object.
 */
export const updateStudent = (studentDbId: string, updates: StudentUpdateData): Promise<Student> => {
     return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            if (updates.studentId) {
                const existingStudent = students.find(s => 
                    s.studentId.toLowerCase() === updates.studentId?.toLowerCase() && s.id !== studentDbId
                );
                if (existingStudent) {
                    return reject(new Error(`Student ID '${updates.studentId}' is already in use by another student.`));
                }
            }
            
            let updatedStudent: Student | null = null;
            const updatedStudents = students.map(s => {
                if (s.id === studentDbId) {
                    updatedStudent = { ...s, ...updates };
                    return updatedStudent;
                }
                return s;
            });

            if (!updatedStudent) {
                return reject(new Error('Student not found.'));
            }

            updateAndSaveStudents(updatedStudents);
            resolve(updatedStudent);
        }, 400);
    });
};


/**
 * Adds a new course to a student's transcript.
 * @param studentId The ID of the student.
 * @param course The Course object to add.
 * @returns A Promise resolving to the updated Student object.
 */
export const addCourseToStudent = (studentId: string, course: Course): Promise<Student> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            let studentFound = false;
            let courseExists = false;
            let finalUpdatedStudent: Student | null = null;

            const updatedStudents = students.map(student => {
                if (student.id === studentId) {
                    studentFound = true;
                    if (student.transcript.courses.some(c => c.courseCode.toLowerCase() === course.courseCode.toLowerCase())) {
                        courseExists = true;
                        return student;
                    }
                    const updatedCourses = [...student.transcript.courses, course];
                    const newGpa = calculateGPA(updatedCourses);
                    finalUpdatedStudent = {
                        ...student,
                        transcript: { ...student.transcript, courses: updatedCourses, cumulativeGPA: newGpa }
                    };
                    return finalUpdatedStudent;
                }
                return student;
            });
            
            if (!studentFound) return reject(new Error('Student not found.'));
            if (courseExists) return reject(new Error(`Course code '${course.courseCode}' already exists for this student.`));
            
            if (finalUpdatedStudent) {
                updateAndSaveStudents(updatedStudents);
                resolve(finalUpdatedStudent);
            } else {
                reject(new Error('Failed to add course to student.'));
            }
        }, 500);
    });
};

/**
 * Updates an existing course on a student's transcript.
 * @param studentId The ID of the student.
 * @param courseCode The code of the course to update.
 * @param updates An object with the new course name and/or grade.
 * @returns A Promise resolving to the updated Student object.
 */
export const updateCourse = (studentId: string, courseCode: string, updates: Partial<Pick<Course, 'courseName' | 'grade'>>): Promise<Student> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            let finalUpdatedStudent: Student | null = null;

            const updatedStudents = students.map(student => {
                 if (student.id === studentId) {
                    let gradeChanged = false;
                    const updatedCourses = student.transcript.courses.map(c => {
                        if (c.courseCode === courseCode) {
                            if (updates.grade && updates.grade !== c.grade) {
                                gradeChanged = true;
                            }
                            return { ...c, ...updates };
                        }
                        return c;
                    });
                    
                    finalUpdatedStudent = { ...student, transcript: { ...student.transcript, courses: updatedCourses }};

                    if (gradeChanged) {
                        finalUpdatedStudent.transcript.cumulativeGPA = calculateGPA(updatedCourses);
                    }
                    return finalUpdatedStudent;
                 }
                 return student;
            });
            
            if (!finalUpdatedStudent) {
                return reject(new Error('Student not found.'));
            }
            
            updateAndSaveStudents(updatedStudents);
            resolve(finalUpdatedStudent);
        }, 500);
    });
};


/**
 * Deletes a course from a student's transcript.
 * @param studentId The ID of the student.
 * @param courseCode The code of the course to delete.
 * @returns A Promise resolving to the updated Student object.
 */
export const deleteCourse = (studentId: string, courseCode: string): Promise<Student> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            let finalUpdatedStudent: Student | null = null;

            const updatedStudents = students.map(student => {
                if (student.id === studentId) {
                    const updatedCourses = student.transcript.courses.filter(c => c.courseCode !== courseCode);
                    const newGpa = calculateGPA(updatedCourses);
                    finalUpdatedStudent = {
                        ...student,
                        transcript: { ...student.transcript, courses: updatedCourses, cumulativeGPA: newGpa }
                    };
                    return finalUpdatedStudent;
                }
                return student;
            });
            
            if (!finalUpdatedStudent) {
                return reject(new Error('Student not found.'));
            }
            
            updateAndSaveStudents(updatedStudents);
            resolve(finalUpdatedStudent);
        }, 500);
    });
};

// --- Section Management API ---

/**
 * Assigns a student to a specific section.
 * @param studentId The ID of the student.
 * @param sectionId The ID of the section to assign the student to.
 * @returns The updated student object.
 */
export const assignStudentToSection = (studentId: string, sectionId: string): Promise<Student> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = getStudents();
            if (!MOCK_SECTIONS.some(s => s.id === sectionId)) {
                return reject(new Error('Section not found.'));
            }
            
            let finalUpdatedStudent: Student | null = null;

            const updatedStudents = students.map(student => {
                if (student.id === studentId) {
                    finalUpdatedStudent = { ...student, sectionId };
                    return finalUpdatedStudent;
                }
                return student;
            });

            if (!finalUpdatedStudent) {
                return reject(new Error('Student not found.'));
            }

            updateAndSaveStudents(updatedStudents);
            resolve(finalUpdatedStudent);
        }, 400);
    });
};


// --- Analytics API Endpoints ---

/**
 * Calculates the grade distribution for a given section.
 * @param sectionId The ID of the section.
 * @returns A Promise resolving to an array of grade distribution objects.
 */
export const getGradeDistributionForSection = (sectionId: string): Promise<GradeDistribution[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const sectionStudents = getStudents().filter(s => s.sectionId === sectionId);
            if (sectionStudents.length === 0) {
                return resolve([]);
            }

            const distribution: { [key in 'A' | 'B' | 'C' | 'D' | 'F']: number } = { A: 0, B: 0, C: 0, D: 0, F: 0 };
            
            sectionStudents.forEach(student => {
                student.transcript.courses.forEach(course => {
                    distribution[course.grade]++;
                });
            });

            const result: GradeDistribution[] = Object.entries(distribution).map(([grade, count]) => ({
                grade: grade as 'A' | 'B' | 'C' | 'D' | 'F',
                count,
            }));

            resolve(result);
        }, 400);
    });
};

/**
 * Calculates the average GPA for all students in a section.
 * @param sectionId The ID of the section.
 * @returns A Promise resolving to the average GPA, or 0 if no students.
 */
export const getAverageGpaForSection = (sectionId: string): Promise<number> => {
     return new Promise((resolve) => {
        setTimeout(() => {
            const sectionStudents = getStudents().filter(s => s.sectionId === sectionId);
            if (sectionStudents.length === 0) {
                return resolve(0);
            }
            const totalGpa = sectionStudents.reduce((sum, student) => sum + student.transcript.cumulativeGPA, 0);
            resolve(totalGpa / sectionStudents.length);
        }, 400);
    });
};

/**
 * Gets the top performing students, optionally filtered by section.
 * @param limit The number of top students to return.
 * @param sectionId (Optional) The ID of the section to filter by.
 * @returns A Promise resolving to an array of the top performing students.
 */
export const getTopPerformingStudents = (limit: number, sectionId?: string): Promise<Student[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let studentsToConsider = getStudents();
            if (sectionId) {
                studentsToConsider = studentsToConsider.filter(s => s.sectionId === sectionId);
            }
            const sortedStudents = [...studentsToConsider].sort((a, b) => b.transcript.cumulativeGPA - a.transcript.cumulativeGPA);
            resolve(sortedStudents.slice(0, limit));
        }, 400);
    });
};