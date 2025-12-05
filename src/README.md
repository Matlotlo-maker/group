# Career Guidance and Employment Integration Platform

A comprehensive web application platform designed to assist high school students in discovering higher learning institutions in Lesotho, applying for courses, and connecting with employment opportunities upon graduation.

## 🎯 Project Overview

This platform serves four main user types:
- **Students**: Discover institutions, apply for courses, and find job opportunities
- **Institutions**: Manage courses, process applications, and publish admissions
- **Companies**: Post job openings and find qualified graduates
- **Admin**: Overall platform management and oversight

## 🚀 Features

### Admin Module
- ✅ Login and authentication
- ✅ Manage higher learning institutions (add, update, delete, approve)
- ✅ Manage partner companies (approve, suspend, delete)
- ✅ View system reports and analytics
- ✅ Monitor all registered users
- ✅ Comprehensive dashboard with statistics

### Institute Module
- ✅ Registration with email verification
- ✅ Login and authentication
- ✅ Add and manage faculties
- ✅ Add and manage courses
- ✅ View student applications
- ✅ Process admissions (admit, reject, waitlist)
- ✅ Publish admission results
- ✅ Update institution profile

### Student Module
- ✅ Registration with email verification
- ✅ Login and authentication
- ✅ Browse institutions and courses
- ✅ Apply for courses (max 2 per institution)
- ✅ View application status
- ✅ View admission results
- ✅ Select institution upon multiple admissions
- ✅ Upload academic transcripts and certificates
- ✅ Browse and apply for job opportunities
- ✅ Receive job notifications based on qualifications
- ✅ Update profile

### Company Module
- ✅ Registration with email verification
- ✅ Login and authentication
- ✅ Post job opportunities
- ✅ View qualified applicants (auto-filtered)
- ✅ Filter based on academic performance, certificates, and experience
- ✅ Update company profile

## 🛠️ Technology Stack

- **Frontend**: React.js with JSX
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Notifications**: Sonner

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd career-gateway-lesotho
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable the following services:
   - **Authentication** (Email/Password)
   - **Firestore Database**
   - **Storage**

4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Click on Web app and copy the config

5. Update `/config/firebase.js` with your credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Firestore Database Setup

Create the following collections in Firestore:
- `users` - User profiles for all roles
- `courses` - Course offerings
- `applications` - Student course applications
- `jobs` - Job postings
- `jobApplications` - Job applications from students

### 5. Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == userId || 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      allow delete: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Courses collection
    match /courses/{courseId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && 
                                       (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'institute' ||
                                        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    
    // Applications collection
    match /applications/{applicationId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'student';
      allow update, delete: if request.auth != null;
    }
    
    // Jobs collection
    match /jobs/{jobId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && 
                                       (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'company' ||
                                        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    
    // Job Applications collection
    match /jobApplications/{applicationId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'student';
      allow update, delete: if request.auth != null;
    }
  }
}
```

### 6. Create Admin User

After setting up Firebase, you'll need to create an admin user manually:

1. Register a user through the app
2. Go to Firestore Console
3. Find the user document in the `users` collection
4. Add/update the `role` field to `"admin"`

### 7. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
/
├── config/
│   └── firebase.js                 # Firebase configuration
├── services/
│   ├── authService.js             # Authentication services
│   ├── courseService.js           # Course & application services
│   └── jobService.js              # Job services
├── pages/
│   ├── LandingPage.jsx            # Public landing page
│   ├── auth/
│   │   ├── Login.jsx              # Login page
│   │   └── Register.jsx           # Registration page
│   ├── admin/
│   │   └── AdminDashboard.jsx     # Admin dashboard
│   ├── institute/
│   │   └── InstituteDashboard.jsx # Institute dashboard
│   ├── student/
│   │   └── StudentDashboard.jsx   # Student dashboard
│   └── company/
│       └── CompanyDashboard.jsx   # Company dashboard
├── components/
│   ├── admin/                     # Admin components
│   ├── institute/                 # Institute components
│   ├── student/                   # Student components
│   ├── company/                   # Company components
│   └── ui/                        # Reusable UI components
├── App.jsx                        # Main application component
└── README.md                      # This file
```

## 🎨 Key Business Rules

1. **Student Applications**
   - Maximum 2 applications per institution
   - Cannot apply to courses they don't qualify for
   - Cannot reapply to the same course

2. **Admissions**
   - Institutions cannot admit the same student to multiple programs
   - Students must select one institution if admitted to multiple
   - Automatic waitlist management

3. **Job Applications**
   - Only qualified students receive job notifications
   - Automatic filtering based on:
     - Academic performance
     - Extra certificates
     - Work experience
     - Relevance to job requirements

4. **Account Approval**
   - Institute and company registrations require admin approval
   - Email verification required for all users

## 🚀 Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase:
```bash
firebase init
```
- Select Hosting
- Choose your project
- Set build directory to `dist`
- Configure as single-page app: Yes

4. Build the project:
```bash
npm run build
```

5. Deploy:
```bash
firebase deploy
```

### Alternative Deployment Options

- **Vercel**: Connect your GitHub repository to Vercel
- **Netlify**: Connect your GitHub repository to Netlify
- **AWS Amplify**: Deploy through AWS Console

## 📊 Database Schema

### Users Collection
```javascript
{
  email: string,
  role: 'student' | 'institute' | 'company' | 'admin',
  status: 'active' | 'pending' | 'suspended' | 'rejected',
  createdAt: timestamp,
  
  // Student fields
  firstName: string,
  lastName: string,
  idNumber: string,
  phone: string,
  address: string,
  
  // Institute fields
  instituteName: string,
  registrationNumber: string,
  website: string,
  
  // Company fields
  companyName: string,
  industry: string
}
```

### Courses Collection
```javascript
{
  institutionId: string,
  courseName: string,
  faculty: string,
  description: string,
  duration: string,
  requirements: object,
  capacity: number,
  createdAt: timestamp
}
```

### Applications Collection
```javascript
{
  studentId: string,
  courseId: string,
  institutionId: string,
  status: 'pending' | 'admitted' | 'rejected' | 'waitlist',
  submittedAt: timestamp,
  documents: array
}
```

### Jobs Collection
```javascript
{
  companyId: string,
  title: string,
  description: string,
  requirements: object,
  salary: string,
  location: string,
  status: 'active' | 'closed',
  createdAt: timestamp
}
```

## 👥 Contributing

This is a student project. For any questions or contributions, please contact the development team.

## 📝 License

This project is developed as part of the B/DIWA2110 Web Application Development course.

## 📧 Support

For support and questions:
- Email: support@careergateway.ls (example)
- Documentation: See this README

## 🎓 Credits

Developed by Group [Your Group Number]
- Student 1 Name
- Student 2 Name
- Student 3 Name

Course: B/DIWA2110 Web Application Development
Institution: [Your Institution Name]
Year: 2025
