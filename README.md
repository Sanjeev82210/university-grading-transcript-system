# University Grading & Transcript System

A full-stack web application for managing university transcripts, student records, and academic data.

## 🏗️ Architecture

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Spring Boot + Java 17 + JPA/Hibernate  
- **Database**: H2 (in-memory for development)

## 📁 Project Structure

```
university_grading_transcript_system/
├── backend/                 # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/university/transcript/
│   │       │       ├── TranscriptApplication.java
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── models/
│   │       │       ├── repository/
│   │       │       └── service/
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   └── mvnw.cmd
├── frontend/                # React frontend
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.tsx
│   ├── index.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Java 17** or higher
- **Node.js** (v16 or higher)
- **Git**

### 1. Clone the Repository

```bash
git clone <repository-url>
cd university_grading_transcript_system
```

### 2. Set Environment Variables

Make sure `JAVA_HOME` is set to Java 17:

**Windows:**
```powershell
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Java\jdk-17", "Machine")
```

**Linux/Mac:**
```bash
export JAVA_HOME=/path/to/java-17
```

### 3. Start the Backend

```bash
cd backend
./mvnw spring-boot:run
# Windows: .\mvnw.cmd spring-boot:run
```

The backend will start on `http://localhost:8080`

### 4. Start the Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🌐 Access the Application

- **Frontend UI**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **H2 Database Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:transcriptdb`
  - Username: `sa`
  - Password: (leave empty)

## 🔐 Demo Accounts

- **Admin**: `admin@university.com` / `admin123`
- **Teacher**: `teacher@university.com` / `teacher123`
- **Student**: `alice.j@university.edu` / `student123`

## 📚 Features

- **User Authentication** with role-based access
- **Student Management** - Add, edit, view student records
- **Transcript Management** - Create and manage academic transcripts
- **Course Management** - Handle course information and grades
- **GPA Calculation** - Automatic cumulative GPA computation
- **Analytics Dashboard** - View academic statistics
- **Responsive Design** - Works on desktop and mobile

## 🛠️ API Endpoints

### Transcripts
- `GET /api/transcripts` - Get all transcripts
- `GET /api/transcripts/{id}` - Get transcript by ID
- `POST /api/transcripts` - Create new transcript

## 📦 Built With

### Frontend
- [React](https://reactjs.org/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Styling

### Backend
- [Spring Boot](https://spring.io/projects/spring-boot) - Java framework
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa) - Data persistence
- [H2 Database](https://www.h2database.com/) - In-memory database
- [Maven](https://maven.apache.org/) - Dependency management

## 🔧 Development

### Backend Development
- Uses Spring Boot DevTools for hot reload
- H2 console available for database inspection
- JPA entities with automatic schema generation

### Frontend Development
- Hot module replacement (HMR) enabled
- TypeScript for type safety
- Tailwind CSS for responsive design
- Component-based architecture

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🐛 Issues

If you encounter any issues, please [create an issue](../../issues) on GitHub.

## 📞 Support

For support and questions, please contact the development team.
