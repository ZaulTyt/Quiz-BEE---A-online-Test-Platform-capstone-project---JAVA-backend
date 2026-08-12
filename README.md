# Quiz Bee – Full Stack Web Application

## 📖 Project Overview
**Quiz Bee** is a comprehensive full-stack web application developed as a **Java Capstone Project** during the second semester of the **MCA (Hons.) in Artificial Intelligence and Machine Learning** program at **Lovely Professional University (LPU)**. The project was created between **March and May 2025** by a team of three members under my leadership.  

The application was formally **verified at the institute** as part of our academic journey. It was designed to strengthen our practical skills in Java, full-stack development, and secure application design. Our goal was to build a platform superior to existing quiz applications by emphasizing **security, fairness, and usability**, while also incorporating features to detect vulnerabilities and prevent cheating.

## 🎯 Key Features
- **Role-based Access Control** with distinct Admin and User dashboards.  
- **JWT Authentication** for secure login and session management.  
- **BCrypt Password Encryption** to safeguard user credentials.  
- **Responsive UI** designed with student preferences in mind, optimized for desktop, tablet, and mobile.  
- **Admin Panel**:
  - Create, update, and delete tests.  
  - Add, edit, and delete questions.  
  - View all user results with sorting and search functionality.  
- **User Panel**:
  - Attempt available tests.  
  - View personal results.  
  - Prevent duplicate submissions.  
- **Test Interface**:
  - One-question-at-a-time navigation.  
  - Countdown timer with auto-submit.  
  - Progress tracking and refresh protection.  
- **Result Management**:
  - Score calculation and percentage display.  
  - Leaderboard and PDF result download (extended feature).  
- **Modern UI Enhancements**:
  - Google Fonts (Poppins/Inter).  
  - Font Awesome icons.  
  - Toast notifications and loading spinners.  

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript  
- **Backend**: Java Spring Boot (REST APIs)  
- **Database**: MongoDB (Spring Data MongoDB, MongoRepository)  
- **Authentication**: JWT with BCrypt password encoding  

## 📂 Project Structure
### Backend
```
backend/
 ├── controller/
 ├── service/
 ├── repository/
 ├── model/
 ├── dto/
 ├── config/
 ├── security/
 ├── exception/
 └── util/
```

### Frontend
```
frontend/
 ├── pages/
 ├── css/
 ├── js/
 ├── assets/
 └── components/
```

## ⚙️ Configuration
- **MongoDB Connection**: `mongodb://localhost:27017/quizbee`  
- **Ports**:  
  - Frontend → `localhost:5500`  
  - Backend → `localhost:8080`  
- **CORS Enabled** for secure API communication.  

## 👥 Default Data on Startup
- **Admin User**  
  - Email: `admin@quizbee.com`  
  - Password: `admin123`  
  - Role: ADMIN  

- **Demo User**  
  - Email: `user@quizbee.com`  
  - Password: `user123`  
  - Role: USER  

- **Sample Tests**: At least 2 tests with 3 questions each.  

## 🚀 Getting Started
To run the project locally:

1. **Start MongoDB**  
   mongod
   
3. **Run the Backend**  
   mvn spring-boot:run
   
4. **Run the Frontend**  
   python -m http.server 5500
  
5. **Open the Application**  
   http://localhost:5500/index.html
   
## 📚 Academic Context
This project was an integral part of our **academic journey**. It was verified at the institute and contributed significantly to our learning outcomes. We gained hands-on experience in:  
- Secure backend development with **Java Spring Boot**.  
- Designing a **responsive and modern frontend** tailored to student preferences.  
- Implementing **real-world authentication and authorization mechanisms**.  
- Managing data effectively with **MongoDB**.  
- Strengthening teamwork, leadership, and problem-solving skills.  

The project not only enhanced our technical expertise but also prepared us for building scalable, secure, and user-centric applications in professional environments.
