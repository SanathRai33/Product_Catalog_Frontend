# Satvam Product Catalog

A full-stack web application for managing and showcasing herbal products from Satvam, a herbal wellness company. This is a 5th semester college project.

## 📋 Project Overview

Satvam Product Catalog is a modern e-commerce platform built to display, manage, and organize herbal products. The application features user authentication, product management, and an admin dashboard for managing inventory.

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot (Java)
- **Database**: SQL-based (configured in application.properties)
- **Build Tool**: Maven
- **API**: RESTful APIs
- **CORS**: Enabled for cross-origin requests

### Frontend
- **Framework**: React.js
- **Styling**: CSS3
- **State Management**: React Context API
- **Testing**: Jest
- **Build Tool**: Create React App

## 📁 Project Structure

```
Product_Catalog/
├── productcatalog/                 # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/fsd2425/productcatalog/
│   │   │   │   ├── controller/     # REST Controllers
│   │   │   │   ├── service/        # Business Logic
│   │   │   │   ├── repository/     # Data Access Layer
│   │   │   │   ├── Entity/         # JPA Entities
│   │   │   │   ├── CorsConfig.java # CORS Configuration
│   │   │   │   └── ProductcatalogApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/                   # Unit Tests
│   ├── pom.xml                     # Maven Dependencies
│   └── target/                     # Build Output
│
└── projbackprod/                   # React Frontend
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js           # Navigation Component
    │   │   ├── Home.js             # Home Page
    │   │   ├── Product.js          # Product Display
    │   │   ├── Admin.js            # Admin Dashboard
    │   │   ├── Product.js          # Product Listing
    │   │   ├── ProductDetails.js   # Product Details
    │   │   ├── Login.js            # Login Component
    │   │   ├── Form.js             # Product Form
    │   │   ├── About.js            # About Page
    │   │   ├── Contact.js          # Contact Page
    │   │   ├── ProductContext.js   # Product Context
    │   │   ├── Authcontext.js      # Auth Context
    │   │   └── images/             # Component Assets
    │   ├── App.js
    │   └── index.js
    ├── package.json                # Dependencies
    └── README.md
```

## ✨ Features

### User Features
- ✅ User registration and login
- ✅ Browse product catalog
- ✅ Search and filter products
- ✅ View product details
- ✅ User profile management
- ✅ Contact and About pages

### Admin Features
- ✅ Admin dashboard
- ✅ Add/Edit/Delete products
- ✅ View all products
- ✅ User management
- ✅ Product inventory management

### General Features
- ✅ Responsive design
- ✅ Secure authentication
- ✅ RESTful API architecture
- ✅ CORS enabled for frontend-backend communication
- ✅ Protected routes

## 🚀 Getting Started

### Prerequisites
- Java 11 or higher
- Maven 3.6+
- Node.js 14+ and npm
- MySQL or any SQL database

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd productcatalog
   ```

2. **Configure database:**
   - Open `src/main/resources/application.properties`
   - Update database connection details:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/satvam
   spring.datasource.username=root
   spring.datasource.password=your_password
   spring.jpa.hibernate.ddl-auto=update
   ```

3. **Build the project:**
   ```bash
   mvn clean install
   ```

4. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd projbackprod
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The frontend will open on `http://localhost:3000`

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Users
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/users/:id` - Get user details

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Users can register with email and password
- Login returns authentication token
- Token is required for protected endpoints
- Admin routes have special authorization

## 🧪 Testing

### Backend Tests
```bash
cd productcatalog
mvn test
```

### Frontend Tests
```bash
cd projbackprod
npm test
```

## 📝 Environment Variables

Create `.env` file in `projbackprod/` if needed:
```
REACT_APP_API_BASE_URL=http://localhost:8080
```

## 🤝 Contributing

This is an educational project. Feel free to contribute by:
- Reporting bugs
- Suggesting new features
- Improving documentation
- Optimizing code

## 📄 License

This project is created for educational purposes as part of a college curriculum.

## 👥 Project Team

**5th Semester FSD Project**
- Course: Full Stack Development
- Organization: Satvam (Herbal Products)
- Year: 2026

## 📞 Support

For issues or questions, please refer to the project documentation or contact your instructor.

## 🔗 Quick Links

- [Backend Documentation](./productcatalog/HELP.md)
- [Frontend Documentation](./projbackprod/README.md)

---

**Project Status**: ✅ Active Development

Last Updated: March 2026
