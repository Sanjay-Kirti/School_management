# School Management System

A complete full-stack school management system built with Next.js, React, and MySQL. This application allows you to add schools with detailed information and images, and display them in a responsive grid layout.

## 🚀 Features

- **Add Schools**: Complete form with validation for school details
- **View Schools**: Responsive grid layout displaying all schools
- **Image Upload**: Local image storage with preview functionality
- **Form Validation**: Comprehensive client-side and server-side validation
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Error Handling**: Robust error handling throughout the application
- **Loading States**: User-friendly loading indicators

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MySQL with mysql2
- **Form Handling**: react-hook-form
- **File Upload**: Formidable
- **Styling**: Tailwind CSS with custom components

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- MySQL server running
- npm or yarn package manager

## 🗄️ Database Setup

1. **Create MySQL Database**:
```sql
CREATE DATABASE school_management;
USE school_management;
```

2. **Create Schools Table**:
```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(15) NOT NULL,
  image TEXT,
  email_id TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

3. **Verify Table Structure**:
```sql
DESCRIBE schools;
```

## ⚙️ Installation & Setup

1. **Clone or Download the Project**:
```bash
# If using git
git clone <repository-url>
cd school-management-system

# Or extract the project files to a directory
```

2. **Install Dependencies**:
```bash
npm install
# or
yarn install
```

3. **Environment Configuration**:
   
   Update the `.env.local` file with your database credentials:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=school_management

# Next.js Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. **Create Upload Directory**:
```bash
mkdir -p public/schoolImages
```

5. **Test Database Connection**:
   
   You can test the database connection by running the development server and checking the console logs.

## 🚀 Running the Application

1. **Start Development Server**:
```bash
npm run dev
# or
yarn dev
```

2. **Open in Browser**:
   
   Navigate to `http://localhost:3000`

3. **Build for Production**:
```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 📱 Application Usage

### Adding a School

1. Navigate to `/addSchool` or click "Add School" in the navigation
2. Fill in all required fields:
   - **School Name**: Minimum 2 characters
   - **Address**: Minimum 5 characters
   - **City**: Minimum 2 characters
   - **State**: Minimum 2 characters
   - **Contact**: 10-15 digit phone number
   - **Email**: Valid email format
   - **Image**: JPG, JPEG, or PNG (max 5MB)
3. Preview the image before submission
4. Click "Add School" to submit
5. Success message will appear, and form will reset

### Viewing Schools

1. Navigate to `/showSchools` or click "View Schools"
2. Browse schools in a responsive grid layout
3. Each card displays:
   - School image
   - School name
   - Complete address
   - City and state
   - Contact info (on desktop)
4. Use "Refresh" button to reload data

## 🏗️ Project Structure

```
school-management-system/
├── components/
│   ├── SchoolForm.jsx          # Form component with validation
│   └── SchoolCard.jsx          # School display card component
├── lib/
│   └── db.js                   # Database connection and queries
├── pages/
│   ├── api/
│   │   ├── schools.js          # Schools API endpoints (GET/POST)
│   │   └── upload.js           # Image upload API
│   ├── _app.js                 # Next.js app wrapper
│   ├── index.js                # Home page (redirects to showSchools)
│   ├── addSchool.jsx           # Add school page
│   └── showSchools.jsx         # View schools page
├── public/
│   └── schoolImages/           # Uploaded school images
├── styles/
│   └── globals.css             # Global styles and Tailwind
├── utils/
│   └── validation.js           # Validation utilities
├── .env.local                  # Environment variables
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies and scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── README.md                   # This file
```

## 🔧 API Endpoints

### Schools API (`/api/schools`)

- **GET**: Fetch all schools
  ```json
  {
    "success": true,
    "data": [...schools],
    "message": "Schools fetched successfully"
  }
  ```

- **POST**: Add new school
  ```json
  {
    "name": "School Name",
    "address": "Complete Address",
    "city": "City Name",
    "state": "State Name",
    "contact": "1234567890",
    "email_id": "school@example.com",
    "image": "/schoolImages/school_1234567890.jpg"
  }
  ```

### Upload API (`/api/upload`)

- **POST**: Upload school image
  - Accepts multipart/form-data
  - Returns image path for database storage

## ✅ Validation Rules

### Form Validation

- **Name**: Required, 2-100 characters
- **Address**: Required, 5-200 characters
- **City**: Required, 2-50 characters
- **State**: Required, 2-50 characters
- **Contact**: Required, 10-15 digits
- **Email**: Required, valid email format
- **Image**: Required, JPG/JPEG/PNG, max 5MB

### Server-side Validation

- All client validations are repeated on server
- SQL injection prevention with prepared statements
- File type and size validation for uploads

## 🎨 Styling & Responsive Design

### Breakpoints

- **Mobile**: < 768px (single column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: 1024px - 1280px (3 columns)
- **Large**: > 1280px (4 columns)

### Custom CSS Classes

- `.btn-primary`: Primary button styling
- `.btn-secondary`: Secondary button styling
- `.form-input`: Input field styling
- `.form-label`: Label styling
- `.form-error`: Error message styling

## 🔒 Security Features

- **SQL Injection Prevention**: Prepared statements
- **File Upload Security**: Type and size validation
- **Input Sanitization**: Server-side validation
- **Error Handling**: No sensitive data exposure

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Failed**:
   - Check MySQL server is running
   - Verify credentials in `.env.local`
   - Ensure database exists

2. **Image Upload Not Working**:
   - Check `public/schoolImages/` directory exists
   - Verify file permissions
   - Check file size and type

3. **Styles Not Loading**:
   - Run `npm run dev` to ensure Tailwind is compiled
   - Check `tailwind.config.js` paths

4. **API Errors**:
   - Check browser console for detailed errors
   - Verify API endpoints are accessible
   - Check server logs

### Development Tips

- Use browser dev tools to debug API calls
- Check MySQL logs for database issues
- Monitor Next.js console for server errors
- Test responsive design on different screen sizes

## 📝 Environment Variables

Required environment variables in `.env.local`:

```env
# Database
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=school_management

# Application
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## 🔄 Future Enhancements

Potential improvements for the system:

- User authentication and authorization
- School editing and deletion functionality
- Advanced search and filtering
- Bulk school import/export
- Image optimization and CDN integration
- Email notifications
- Admin dashboard with analytics
- Multi-language support

## 📞 Support

If you encounter any issues:

1. Check this README for troubleshooting steps
2. Verify all prerequisites are met
3. Check the browser console for errors
4. Ensure database is properly configured

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

---

**Built with ❤️ using Next.js and MySQL**
