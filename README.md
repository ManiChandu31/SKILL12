# Full-Stack Student Management System - Skill 12

A complete full-stack CRUD application built with **React** (Frontend) and **Spring Boot** (Backend), managing student records with real-time UI updates.

## 🎯 Project Overview

This project demonstrates the integration of a modern React frontend with a Spring Boot REST API backend. The Student Management System allows users to:
- ✅ **Create** new student records
- ✅ **Read** and display all students in a table
- ✅ **Update** existing student information
- ✅ **Delete** student records
- ✅ **Real-time updates** without page reloads

## 📁 Project Structure

```
skill-12/
├── backend/                              # Spring Boot REST API
│   ├── src/main/java/
│   │   ├── com/example/retailordermanagement/
│   │   │   ├── Skill12Application.java   # Main Spring Boot app
│   │   │   ├── JpaConfig.java            # JPA configuration
│   │   │   └── Student.java              # Student entity (JPA)
│   │   └── com/skill12/
│   │       ├── config/WebConfig.java     # CORS configuration
│   │       ├── controller/StudentController.java  # REST endpoints
│   │       ├── service/StudentService.java        # Business logic
│   │       └── repository/StudentRepository.java  # Data access
│   ├── src/main/resources/
│   │   └── application.properties        # Database & server config
│   ├── pom.xml                           # Maven dependencies
│   └── mvnw/mvnw.cmd                     # Maven wrapper scripts
│
└── frontend/                              # React + Vite + Bootstrap
    ├── src/
    │   ├── App.jsx                       # Root component with state
    │   ├── main.jsx                      # React entry point
    │   └── components/
    │       ├── StudentList.jsx           # Display & delete students
    │       └── AddStudent.jsx            # Form to add/edit students
    ├── package.json                      # npm dependencies
    ├── vite.config.js                    # Vite configuration
    └── index.html                        # HTML template
```

## 🛠️ tech Stack

### Backend
- **Java 21** - Latest LTS version
- **Spring Boot 4.0.3** - RESTful web framework
- **Spring Data JPA** - ORM & data persistence
- **H2 Database** - In-memory SQL database
- **Maven** - Build & dependency management

### Frontend
- **React 19.2.4** - UI library
- **Vite 8.0.0** - Fast development server
- **Bootstrap 5.3.8** - Responsive styling
- **Axios 1.13.6** - HTTP client for API calls
- **npm** - Package manager

## 🚀 Getting Started

### Prerequisites
- **Java 21** or higher
- **Node.js** 18+ and npm 10+
- Git

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Build the project:**
   ```bash
   mvnw clean package -DskipTests
   ```

3. **Run the backend server:**
   ```bash
   # Using Maven wrapper
   mvnw spring-boot:run
   
   # OR run the JAR directly
   java -jar target/skill-12-4.0.1.jar
   ```

   Backend will start on: **http://localhost:8080**

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   Frontend will start on: **http://localhost:5173**

### Access the Application

Open your browser and visit: **http://localhost:5173**

## 📝 API Endpoints

### Base URL: `http://localhost:8080/students`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Retrieve all students |
| POST | `/students` | Create a new student |
| PUT | `/students/{id}` | Update a student |
| DELETE | `/students/{id}` | Delete a student |

### Example Requests

**GET All Students:**
```bash
curl http://localhost:8080/students
```

**Create Student:**
```bash
curl -X POST http://localhost:8080/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "course": "Java"
  }'
```

**Update Student:**
```bash
curl -X PUT http://localhost:8080/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "course": "React"
  }'
```

**Delete Student:**
```bash
curl -X DELETE http://localhost:8080/students/1
```

## 🎨 Frontend Features

### StudentList Component
- Displays all students in a Bootstrap table
- Shows ID, Name, Email, Course columns
- **Edit** button - loads student data into form
- **Delete** button - removes student with confirmation

### AddStudent Component
- Responsive form for adding/editing students
- Form inputs: Name (text), Email (email), Course (text)
- **Submit button** - Changes text based on mode (Save/Update)
- **Cancel button** - Clears form and exits edit mode
- Auto-clears form after successful submission
- Bootstrap styling for professional appearance

## 🔄 Data Flow

```
Frontend (React)
    ↓
  Axios HTTP Request
    ↓
Backend API (Spring Boot)
    ↓
  Service Layer (Business Logic)
    ↓
  Repository (Data Access)
    ↓
    H2 Database
    ↓
(Response flows back through layers)
    ↓
Frontend State Update
    ↓
UI Re-renders (Real-time update)
```

## ✨ Key Implementation Details

### REST Controller
- Uses `@RestController` and `@RequestMapping("/students")`
- Proper HTTP methods: GET, POST, PUT, DELETE
- Returns `ResponseEntity` with appropriate status codes
- Exception handling for not-found scenarios

### Service Layer
- `@Service` annotated for dependency injection
- Contains all business logic
- Delegates data access to repository

### Repository Pattern
- Extends `JpaRepository<Student, Long>`
- Provides CRUD operations automatically
- Database queries inherited from Spring Data JPA

### CORS Configuration
- Configured to allow requests from `http://localhost:5173`
- Allows all HTTP methods: GET, POST, PUT, DELETE, OPTIONS
- Allows all headers for flexibility

### Real-time Updates
- React state management with `useState` and `useEffect`
- `triggerRefresh` state toggled after each operation
- StudentList refetches data automatically when trigger changes

## 🗄️ Database Schema

**students table:**
```sql
CREATE TABLE student (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  course VARCHAR(255) NOT NULL
);
```

Data persists in-memory (H2) during runtime. Modify `application.properties` to use a persistent database.

## 🧪 Testing the Application

1. **Add a Student:**
   - Fill in the form on the left with name, email, and course
   - Click "Save" button
   - Student appears in the table automatically

2. **View Students:**
   - All students display in the table on the right
   - Table shows ID, Name, Email, and Course

3. **Update a Student:**
   - Click "Edit" button next to any student
   - Form pre-fills with student data
   - Modify the details
   - Click "Update" to save changes
   - Table updates automatically

4. **Delete a Student:**
   - Click "Delete" button next to any student
   - Confirm the deletion in the dialog
   - Student removed from table automatically

## 📦 Dependencies

### Backend (Maven)
- `spring-boot-starter-webmvc` - Web framework
- `spring-boot-starter-data-jpa` - ORM & database
- `h2database` - In-memory database
- JDK 21 compatibility

### Frontend (npm)
- `react` & `react-dom` - UI framework
- `axios` - HTTP client
- `bootstrap` - CSS framework
- `vite` - Build tool

## 🔧 Configuration

### Backend Configuration (`application.properties`)
```properties
spring.datasource.url=jdbc:h2:mem:studentdb
spring.datasource.driverClassName=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
```

### Frontend Configuration (`vite.config.js`)
- Development server configured for React
- Optimized for fast HMR (Hot Module Replacement)

## 🚨 Troubleshooting

**Backend fails to start:**
- Ensure Java 21 is installed: `java -version`
- Check if port 8080 is available
- Run `mvnw clean` to remove cached build files

**Frontend won't load data:**
- Ensure backend is running on port 8080
- Check CORS configuration in `WebConfig.java`
- Check browser console for API errors

**CORS errors:**
- Backend CORS is configured for `http://localhost:5173`
- Ensure frontend is running on port 5173
- Check `WebConfig.java` allows all necessary methods

**Port already in use:**
```bash
# Find and kill process using port 8080 (Windows)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# For port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

## 📚 Building for Production

### Backend
```bash
mvnw clean package
# Generates: target/skill-12-4.0.1.jar
```

### Frontend
```bash
npm run build
# Generates: dist/ folder (deploy to web server)
```

## 🔐 Security Considerations

- H2 console protected (requires authentication for production)
- CORS restricted to localhost (configure for production)
- Input validation recommended before production
- Use HTTPS in production environments
- Implement authentication/authorization

## ✅ Completed Tasks Checklist

- ✅ CRUD REST endpoints (POST, GET, PUT, DELETE)
- ✅ Service layer with business logic
- ✅ Repository layer for data access
- ✅ @RestController with proper annotations
- ✅ ResponseEntity returns with status codes
- ✅ React StudentList component with table display
- ✅ React AddStudent form component
- ✅ Axios API integration (GET, POST, PUT, DELETE)
- ✅ Update and delete features functional
- ✅ Real-time UI updates without page reload
- ✅ CORS configuration for frontend access
- ✅ H2 database integration
- ✅ Bootstrap styling applied
- ✅ Complete project structure organized
- ✅ Full documentation provided

## 📖 Next Steps for Enhancement

1. **Authentication:** Add JWT or OAuth 2.0
2. **Validation:** Server & client-side input validation
3. **Search/Filter:** Add search functionality
4. **Pagination:** Implement paginated student list
5. **Export:** Download student data as CSV/PDF
6. **Notifications:** Toast notifications for user feedback
7. **Testing:** Unit & integration tests
8. **Database:** Switch from H2 to MySQL/PostgreSQL for production
9. **Deployment:** Docker containerization & cloud deployment
10. **Analytics:** Track user actions and system metrics

## 👨‍💻 Author & License

Built as a Full-Stack development learning project (Skill-12).
Created with Spring Boot and React best practices.

---

**Ready to deploy!** Both frontend and backend are fully functional and ready for production deployment with appropriate configuration changes.
