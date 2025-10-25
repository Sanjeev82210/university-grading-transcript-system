//
// THIS FILE SIMULATES A DATABASE
//
// It exports arrays of mock data that are used by the API layer in `database.ts`.
// It should NOT be imported or used directly by any frontend components.
// This separation makes it easy to replace this mock data with a real database
// connection in the future without changing the frontend code.
//

import { User, Student, Section } from '../types';

// A consistent, fast-loading, and professional-looking default avatar for all users.
export const DEFAULT_AVATAR_URL = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzk0YTNmYiI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTguNjg1IDE5LjA5N0E5LjcyMyA5LjcyMyAwIDAwMjEuNzUgMTJjMC01LjM4NS00LjM2NS05Ljc1LTkuNzUtOS43NVMxLjI1IDYuNjE1IDEuMjUgMTJhOS43MjMgOS43MjMgMCAwMDMuMDY1IDcuMDk3QTkuNzE2IDkuNzE2IDAgMDAxMiAyMS43NWE5LjcxNiA5LjcxNiAwIDAwNi42ODUtMi42NTN6bS0xMi41NC0xLjI4NUE3LjQ4NiA3LjQ4NiAwIDAxMTIgMTVhNy40ODYgNy40ODYgMCAwMTUuODU1IDIuODEyQTguMjI0IDguMjI0IDAgMDExMiAyMC4yNWE4LjIyNCA4LjIyNCAwIDAxLTUuODU1LTIuNDM4ek0xNS43NSA5YTMuNzUgMy43NSAwIDExLTcuNSAwIDMuNzUgMy43NSAwIDAxNy41IDB6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIC8+PC9zdmc+";


export const MOCK_SECTIONS: Section[] = [
  { id: 'sec-cn', name: '24CS2202 - COMPUTER NETWORKS', teacherId: 'user-1' },
  { id: 'sec-aiml', name: '24AD2001 - ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING', teacherId: 'user-1' },
  { id: 'sec-oop', name: '24SC2006A - OBJECT ORIENTED PROGRAMMING', teacherId: 'user-2' },
  { id: 'sec-daa', name: '24CS2203 - DESIGN AND ANALYSIS OF ALGORITHMS', teacherId: 'user-1' },
  { id: 'sec-glbc', name: '23UC0013 - GLOBAL LOGIC BUILDING CONTEST PRACTICUM', teacherId: 'user-2' },
  { id: 'sec-tt', name: '24SP2111 - TABLE TENNIS', teacherId: 'user-2' },
];

export const MOCK_MAJORS: string[] = [
    "CSE (Computer Science and Engineering)",
    "ECE (Electronics and Communication Engineering)",
    "AIDS (Artificial Intelligence & Data Science)",
    "CSIT (Computer Science & Information Technology)"
];

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'admin@university.com',
    name: 'Dr. Evelyn Reed',
    role: 'admin',
  },
  {
    id: 'user-2',
    email: 'teacher@university.com',
    name: 'Prof. Alan Grant',
    role: 'teacher',
    sectionIds: ['sec-oop', 'sec-glbc', 'sec-tt'],
  },
  {
    id: 'user-3',
    email: 'alice.j@university.edu',
    name: 'Alice Johnson',
    role: 'student',
  }
];

// Simple password mapping for simulation. DO NOT do this in a real app.
export const MOCK_PASSWORDS: { [email: string]: string } = {
    'admin@university.com': 'admin123',
    'teacher@university.com': 'teacher123',
    'alice.j@university.edu': 'student123'
};

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.j@university.edu',
    major: 'CSE (Computer Science and Engineering)',
    studentId: 'S12345',
    avatarUrl: DEFAULT_AVATAR_URL,
    sectionId: 'sec-cn',
    transcript: {
      courses: [
        { courseCode: 'CS101', courseName: 'Intro to Programming', credits: 3, grade: 'A' },
        { courseCode: 'MATH201', courseName: 'Calculus II', credits: 4, grade: 'A' },
        { courseCode: 'PHY202', courseName: 'University Physics I', credits: 4, grade: 'B' },
        { courseCode: 'ENG101', courseName: 'Composition I', credits: 3, grade: 'A' },
      ],
      cumulativeGPA: 3.85,
    },
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob.s@university.edu',
    major: 'ECE (Electronics and Communication Engineering)',
    studentId: 'S67890',
    avatarUrl: DEFAULT_AVATAR_URL,
    sectionId: 'sec-oop',
    transcript: {
      courses: [
        { courseCode: 'ME101', courseName: 'Intro to Engineering', credits: 3, grade: 'B' },
        { courseCode: 'MATH201', courseName: 'Calculus II', credits: 4, grade: 'C' },
        { courseCode: 'CHEM101', courseName: 'General Chemistry', credits: 4, grade: 'B' },
        { courseCode: 'ME250', courseName: 'Thermodynamics', credits: 3, grade: 'B' },
      ],
      cumulativeGPA: 2.75,
    },
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie.b@university.edu',
    major: 'AIDS (Artificial Intelligence & Data Science)',
    studentId: 'S13579',
    avatarUrl: DEFAULT_AVATAR_URL,
    sectionId: 'sec-glbc',
    transcript: {
      courses: [
        { courseCode: 'ARTH101', courseName: 'Survey of World Art', credits: 3, grade: 'A' },
        { courseCode: 'HIST210', courseName: 'Renaissance Europe', credits: 3, grade: 'A' },
        { courseCode: 'FREN101', courseName: 'Elementary French', credits: 4, grade: 'B' },
        { courseCode: 'LIT202', courseName: 'Mythology', credits: 3, grade: 'A' },
      ],
      cumulativeGPA: 3.77,
    },
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana.p@university.edu',
    major: 'CSIT (Computer Science & Information Technology)',
    studentId: 'S24680',
    avatarUrl: DEFAULT_AVATAR_URL,
    sectionId: 'sec-tt',
    transcript: {
      courses: [
        { courseCode: 'POLI101', courseName: 'American Government', credits: 3, grade: 'A' },
        { courseCode: 'ECON201', courseName: 'Microeconomics', credits: 3, grade: 'B' },
        { courseCode: 'INTL300', courseName: 'International Relations', credits: 3, grade: 'A' },
        { courseCode: 'STAT200', courseName: 'Introductory Statistics', credits: 4, grade: 'C' },
      ],
      cumulativeGPA: 3.25,
    },
  },
];