# E-Learning Backend

A Spring Boot backend for the E-Learning platform with REST APIs, JWT authentication, and JPA database operations.

## Features

- User authentication and authorization (Admin, Teacher, Student)
- Course management with teacher assignments
- Student enrollment and course tracking
- Lesson management
- Certificate generation
- JWT token-based security
- CORS configuration for frontend integration
- MySQL database with JPA ORM

## Project Structure

```
src/main/java/com/elearning/
├── controller/          # REST controllers
├── service/            # Business logic
├── entity/            # JPA entities
├── repository/        # Data access layer
├── dto/              # Data transfer objects
├── config/           # Configuration classes
└── ELearningApplication.java  # Main application class
```

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher
- IDE (IntelliJ IDEA, Eclipse, or VSCode)

## Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Setup MySQL Database**
   ```sql
   CREATE DATABASE elearning_db;
   ```

3. **Update database configuration**
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/elearning_db
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

4. **Build the project**
   ```bash
   mvn clean install
   ```

5. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

The server will start at `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/user/{id}` - Get user details
- `PUT /api/auth/user/{id}` - Update user details

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/{id}` - Get course by ID
- `GET /api/courses/category/{category}` - Get courses by category
- `GET /api/courses/search?keyword=` - Search courses
- `GET /api/courses/teacher/{teacherId}` - Get teacher's courses
- `POST /api/courses` - Create new course (Teacher)
- `PUT /api/courses/{id}` - Update course (Teacher)
- `DELETE /api/courses/{id}` - Delete course (Teacher)
- `POST /api/courses/{courseId}/enroll/{studentId}` - Enroll student
- `DELETE /api/courses/{courseId}/unenroll/{studentId}` - Unenroll student

## Database Schema

### Users Table
- `id` - Primary key
- `email` - Unique email
- `password` - Encrypted password
- `first_name` - User's first name
- `last_name` - User's last name
- `role` - User role (ADMIN, TEACHER, STUDENT)
- `is_active` - Account status
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Courses Table
- `id` - Primary key
- `title` - Course title
- `description` - Course description
- `teacher_id` - Foreign key to Users
- `category` - Course category
- `course_image_url` - Image URL
- `course_price` - Course price
- `duration_hours` - Course duration
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Additional Tables
- `Lessons` - Course lessons with video and content
- `Certificates` - Student certificates
- `Course_Enrollment` - Many-to-many enrollment tracking

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. 

1. Call `/api/auth/login` with credentials
2. Receive JWT token in response
3. Include token in Authorization header for protected endpoints:
   ```
   Authorization: Bearer <your_jwt_token>
   ```

## Configuration

Key properties in `application.properties`:
- `server.port` - Server port (default: 8080)
- `spring.datasource.url` - Database URL
- `jwt.secret` - JWT signing secret
- `jwt.expiration` - Token expiration time in milliseconds

## Development

### Running Tests
```bash
mvn test
```

### Building for Production
```bash
mvn clean package
```

This creates a JAR file in the `target` directory that can be deployed.

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:5173` (Vite development)
- `http://localhost:3000` (React development)

Update the CORS configuration in `ELearningApplication.java` for production URLs.

## Troubleshooting

**Issue**: "Connection refused" when starting
- Check if MySQL is running
- Verify database URL and credentials

**Issue**: Port 8080 already in use
- Change port in `application.properties`
- Or kill the process using port 8080

**Issue**: JWT token not working
- Verify token format: `Bearer <token>`
- Check token expiration time
- Ensure JWT secret matches configuration

## Future Enhancements

- Payment integration
- Email notifications
- Progress tracking
- Quiz and assessment system
- File upload for course materials
- WebSocket for real-time features

## License

MIT License - Feel free to use this project for learning and development.
