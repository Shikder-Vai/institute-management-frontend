# Institute Management System - Frontend

A comprehensive React-based frontend application for managing educational institutions with role-based access control and modern UI components.

## 🚀 Features

### Authentication & Authorization
- **Multi-role Login System**: Admin, Teacher, Student, Parent
- **Protected Routes**: Role-based access control
- **Demo Credentials**: Pre-configured test accounts
- **Responsive Design**: Works on desktop and mobile devices

### Admin Dashboard
- **Overview Statistics**: Student count, teacher count, course metrics
- **Quick Actions**: Add students, teachers, courses
- **Recent Activities**: Latest system activities
- **System Analytics**: Charts and graphs for insights

### Management Modules

#### 📚 Student Management
- Add, edit, delete student records
- Student profiles with personal information
- Class and section assignments
- Search and filter functionality
- Export student data

#### 👨‍🏫 Teacher Management
- Teacher profiles and qualifications
- Subject assignments
- Contact information management
- Performance tracking
- Bulk operations

#### 📖 Course Management
- Course creation and management
- Subject assignments
- Prerequisites and descriptions
- Credit hours and duration
- Course scheduling

#### 🗓️ Timetable Management
- Interactive timetable creation
- Class scheduling
- Teacher assignments
- Room allocations
- Conflict detection

#### ✅ Attendance Management
- Daily attendance marking
- Attendance reports and analytics
- Student attendance history
- Bulk attendance operations
- Export attendance data

#### 📝 Examination Management
- Exam scheduling and management
- Result entry and management
- Grade calculations
- Report card generation
- Performance analytics

#### 💰 Fee Management
- Fee structure management
- Payment tracking
- Fee collection reports
- Payment reminders
- Financial analytics

#### 📢 Communication Center
- Announcements system
- Message broadcasting
- Parent-teacher communication
- Notification management
- Communication history

### Role-Specific Dashboards

#### Admin Dashboard
- Complete system overview
- All management modules access
- System configuration
- User management
- Reports and analytics

#### Teacher Dashboard
- Class management
- Student attendance
- Grade management
- Communication tools
- Schedule overview

#### Student Dashboard
- Personal information
- Attendance records
- Grades and results
- Timetable view
- Announcements

#### Parent Dashboard
- Child's progress tracking
- Attendance monitoring
- Fee payment status
- Communication with teachers
- School announcements

## 🛠️ Technology Stack

- **Frontend Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **HTTP Client**: Axios

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Setup Instructions

1. **Extract the project files**
   ```bash
   unzip institute-management-system-complete.zip
   cd institute-management-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🔐 Demo Credentials

### Admin Access
- **Email**: admin@institute.com
- **Password**: admin123

### Teacher Access
- **Email**: teacher@institute.com
- **Password**: teacher123

### Student Access
- **Email**: student@institute.com
- **Password**: student123

### Parent Access
- **Email**: parent@institute.com
- **Password**: parent123

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── layout/             # Layout components (Navbar, Sidebar)
│   ├── forms/              # Form components
│   └── tables/             # Table components
├── pages/                  # Main application pages
│   ├── StudentManagement.jsx
│   ├── TeacherManagement.jsx
│   ├── CourseManagement.jsx
│   ├── TimetableManagement.jsx
│   ├── AttendanceManagement.jsx
│   ├── ExaminationManagement.jsx
│   ├── FeeManagement.jsx
│   └── Communication.jsx
├── dashboard/              # Role-specific dashboards
│   ├── AdminDashboard.jsx
│   ├── TeacherDashboard.jsx
│   ├── StudentDashboard.jsx
│   └── ParentDashboard.jsx
├── auth/                   # Authentication components
│   ├── Login.jsx
│   └── Register.jsx
├── contexts/               # React contexts
│   └── AuthContext.jsx
├── services/               # API services
│   └── authService.js
├── hooks/                  # Custom React hooks
├── utils/                  # Utility functions
└── lib/                    # Library configurations
```

## 🎨 UI Components

The application uses a comprehensive set of custom UI components built with Tailwind CSS:

- **Cards**: Information display containers
- **Buttons**: Various button styles and sizes
- **Forms**: Input fields, selects, textareas
- **Tables**: Data display with sorting and filtering
- **Dialogs**: Modal windows for forms and confirmations
- **Tabs**: Tabbed content organization
- **Badges**: Status indicators
- **Calendar**: Date selection component
- **Charts**: Data visualization (ready for integration)

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Institute Management System
```

### Backend Integration
The frontend is designed to work with a REST API backend. Update the API endpoints in:
- `src/services/authService.js`
- Individual page components for data fetching

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full feature access with sidebar navigation
- **Tablet**: Optimized layout with collapsible sidebar
- **Mobile**: Touch-friendly interface with mobile navigation

## 🚀 Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Deploy to Static Hosting
The built files in the `dist/` directory can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

## 🔮 Future Enhancements

- **Real-time Notifications**: WebSocket integration
- **Advanced Analytics**: More detailed charts and reports
- **Mobile App**: React Native version
- **Offline Support**: PWA capabilities
- **Multi-language Support**: Internationalization
- **Advanced Search**: Global search functionality
- **File Management**: Document upload and management
- **Calendar Integration**: Google Calendar sync
- **Email Integration**: Automated email notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Radix UI for accessible component primitives
- Lucide for beautiful icons
- All contributors and testers

---

**Note**: This is a frontend-only application. For full functionality, integrate with a backend API that provides the necessary endpoints for data management and authentication.

