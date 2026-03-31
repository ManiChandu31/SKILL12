# Setup Guide - Student Management System

## Quick Start

### Option 1: Running Locally (Development)

#### Step 1: Start Backend

```bash
cd backend
mvnw spring-boot:run
```

Backend starts on: **http://localhost:8080**

#### Step 2: Start Frontend (in a new terminal)

```bash
cd frontend
npm run dev
```

Frontend starts on: **http://localhost:5173**

#### Step 3: Open Application

Visit: **http://localhost:5173** in your web browser

---

### Option 2: Building & Running JAR Files (Production-like)

#### Build Backend
```bash
cd backend
mvnw clean package
java -jar target/skill-12-4.0.1.jar
```

#### Build Frontend
```bash
cd frontend
npm run build
npm run preview  # Preview the production build
```

---

## Deploying to GitHub

### 1. Initialize Git Repository

#### If starting from scratch:
```bash
# Navigate to project root
cd skill-12

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Full-stack CRUD application with React and Spring Boot"
```

#### If repository already exists:
```bash
# Check existing remote
git remote -v

# Add/update remote if needed
git remote add origin https://github.com/YOUR_USERNAME/skill-12.git
# or
git remote set-url origin https://github.com/YOUR_USERNAME/skill-12.git
```

### 2. Create `.gitignore`

Already configured to exclude:
- `backend/target/` - Maven build artifacts
- `backend/.mvn/` - Maven wrapper cache
- `frontend/node_modules/` - npm dependencies
- `frontend/dist/` - Build output
- `.DS_Store`, `.env` - System & environment files
- IDE files (`.idea/`, `.vscode/`, `*.swp`)

### 3. Push to GitHub

```bash
# Add files
git add .

# Commit
git commit -m "Your commit message"

# Push to main branch
git push -u origin main
# or
git push -u origin master
```

### 4. GitHub Actions (Optional - For CI/CD)

Create `.github/workflows/build.yml`:

```yaml
name: Build and Test

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Set up JDK 21
        uses: actions/setup-java@v2
        with:
          java-version: '21'
      - name: Build with Maven
        run: cd backend && ./mvnw clean package

  build-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Set up Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: cd frontend && npm install
      - name: Build
        run: cd frontend && npm run build
```

---

## Environment Setup

### Java Installation

**Windows:**
```bash
# Check if Java is installed
java -version

# If not installed, download from:
# https://www.oracle.com/java/technologies/downloads/#java21
```

**macOS:**
```bash
brew install openjdk@21
```

**Linux:**
```bash
sudo apt-get install openjdk-21-jdk
```

### Node.js Installation

**Windows/macOS:**
- Download from: https://nodejs.org/
- Select LTS version (18+ or 20+)

**Linux:**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

## Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
mvnw test

# Run specific test
mvnw test -Dtest=StudentServiceTest
```

### Frontend Tests

```bash
cd frontend

# Run linting
npm run lint

# Run tests (if configured)
npm test
```

---

## Common Issues & Solutions

### Issue: Port 8080 already in use

```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8080
kill -9 <PID>
```

### Issue: Port 5173 already in use

```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5173
kill -9 <PID>
```

### Issue: CORS Error in Frontend

**Solution:** Ensure backend is running and CORS is configured in `backend/src/main/java/com/skill12/config/WebConfig.java`:

```java
registry.addMapping("/**")
    .allowedOrigins("http://localhost:5173")
    .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
    .allowedHeaders("*")
    .allowCredentials(true);
```

### Issue: Backend fails to start

**Solution:** Clear Maven cache and rebuild:
```bash
cd backend
mvnw clean install -DskipTests
java -jar target/skill-12-4.0.1.jar
```

### Issue: npm install fails

**Solution:** Clear npm cache:
```bash
npm cache clean --force
npm install
```

---

## Production Deployment

### Backend (Any Java Hosting)

1. Build production JAR:
   ```bash
   mvnw clean package
   ```

2. Deploy to server:
   ```bash
   scp target/skill-12-4.0.1.jar user@server:/path/to/app
   ssh user@server "java -jar /path/to/app/skill-12-4.0.1.jar"
   ```

### Frontend (Any Static Hosting)

1. Build for production:
   ```bash
   npm run build
   ```

2. Upload `dist/` folder to:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3
   - Any web server

### Docker Deployment

**Backend Dockerfile:**
```dockerfile
FROM openjdk:21-slim
WORKDIR /app
COPY target/skill-12-4.0.1.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## Database Configuration

### Using H2 (Current - In-Memory)

```properties
spring.datasource.url=jdbc:h2:mem:studentdb
spring.datasource.driverClassName=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
```

### Switching to MySQL

1. Add MySQL dependency to `pom.xml`:
```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

2. Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_db
spring.datasource.driverClassName=com.mysql.cj.jdbc.Driver
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

### Switching to PostgreSQL

1. Add PostgreSQL dependency to `pom.xml`:
```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.7.0</version>
</dependency>
```

2. Update `application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/student_db
spring.datasource.driverClassName=org.postgresql.Driver
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

---

## IDE Setup

### VS Code

1. Install extensions:
   - Extension Pack for Java (Microsoft)
   - Spring Boot Extension Pack (Microsoft)
   - ES7+ React/Redux/React-Native snippets (dsznajder)

2. Open workspace:
   ```bash
   code .
   ```

### IntelliJ IDEA

1. Open project:
   - File → Open → Select `skill-12` folder
   - Mark `backend` and `frontend` as modules

2. Configure Java SDK:
   - Settings → Project Structure → SDK → Set to JDK 21

3. Run configurations:
   - Add Spring Boot run configuration
   - Add npm run configuration for frontend

### Eclipse

1. Import Maven Project:
   - File → Import → Maven → Existing Maven Projects
   - Select `backend` folder

2. Install Node.js support:
   - Help → Eclipse Marketplace
   - Search for "Node.js"

---

## Performance Tips

### Backend

- Enable database connection pooling (HikariCP)
- Implement caching with Redis
- Use pagination for large datasets
- Add database indexes

### Frontend

- Implement code splitting (Vite does this automatically)
- Optimize images and assets
- Enable gzip compression
- Cache API responses locally

---

## Security Checklist

- [ ] Change default database credentials
- [ ] Enable HTTPS in production
- [ ] Implement input validation
- [ ] Add authentication/authorization
- [ ] Set up rate limiting
- [ ] Enable CORS only for trusted origins
- [ ] Use environment variables for sensitive data
- [ ] Keep dependencies updated
- [ ] Implement logging and monitoring
- [ ] Set up database backups

---

## Support & Documentation

- Spring Boot: https://spring.io/projects/spring-boot
- React: https://react.dev/
- Vite: https://vitejs.dev/
- Bootstrap: https://getbootstrap.com/
- Axios: https://axios-http.com/

---

## Next Steps

1. **Customize:** Modify Student model and add more fields
2. **Enhance:** Add search, filter, and pagination
3. **Secure:** Add authentication and authorization
4. **Deploy:** Push to cloud (Heroku, AWS, Azure, GCP)
5. **Scale:** Add caching, optimize database queries
6. **Monitor:** Set up logging and monitoring

---

**Happy Coding! 🚀**
