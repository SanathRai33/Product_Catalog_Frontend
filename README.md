# Hardik Herbals Product Catalog

A full-stack product catalog for browsing, adding, updating, and deleting herbal products. The project has a React frontend and a Spring Boot REST API backed by MongoDB.

This repository contains the React application used for the Hardik Herbals storefront and administration pages.

## Technology Stack

- React 18
- React Router 6
- Font Awesome and React Icons
- Context API
- Axios and browser Fetch API
- Spring Boot 3.1
- Spring Data MongoDB
- MongoDB
- Maven
- Java 17

## Application Features

### Storefront

- Home page with herbal product highlights
- Product catalog with price sorting
- Product details with description, ingredients, price, and quantity
- About and contact pages
- Responsive navigation

### Administration

- Protected `/admin` routes
- Environment-configured administrator login
- Five-minute local admin session
- Search products
- Add products with name, ID, price, quantity, description, ingredients, and image
- Edit product name and price
- Delete products

## Project Structure

```text
projbackprod/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.js
│   │   ├── Form.js
│   │   ├── FormNav.js
│   │   └── Navbar.js
│   ├── contexts/
│   │   ├── AuthContext.js
│   │   └── ProductContext.js
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Frontend Routes

| Route | Purpose |
| --- | --- |
| `/` and `/home` | Store home page |
| `/products` | Product catalog |
| `/product-details` | Selected product details |
| `/about` | About page |
| `/contact` | Contact page |
| `/login` | Administrator login |
| `/admin` | Protected product management dashboard |
| `/admin/form` | Protected add-product form |

## Prerequisites

- Java 17
- Maven 3.6 or newer
- MongoDB running locally
- Node.js and npm

## MongoDB Configuration

The backend is configured with this MongoDB connection in `../productcatalog/src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/product_catalog
```

Products are stored in the `products` collection. Start MongoDB before starting the backend.

## Backend Setup

From the project directory:

```bash
cd ../productcatalog
mvn clean install
mvn spring-boot:run
```

The API runs at `http://localhost:8080`. CORS is allowed for `http://localhost:3000`.

## Frontend Setup

Create a `.env` file in the `projbackprod` directory:

```env
REACT_APP_AUTH_USERNAME=your-admin-username
REACT_APP_AUTH_PASSWORD=your-admin-password
```

Then install and start the React application:

```bash
npm install
npm start
```

The storefront runs at `http://localhost:3000`.

Do not commit real administrator credentials to source control. Restart the React development server after changing `.env`.

## API Endpoints

The backend exposes product operations under `/api/products`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/products` | Return all products |
| `GET` | `/api/products/{id}` | Return a product by MongoDB ID |
| `POST` | `/api/products` | Create a product |
| `PUT` | `/api/products/{id}` | Update a product |
| `DELETE` | `/api/products/{id}` | Delete a product |

Product fields:

```json
{
  "id": "HH001",
  "name": "Satvam Herbal Bathing Bar",
  "photo": "Data URL or image URL",
  "price": 45,
  "quantity": 100,
  "description": "Product description",
  "ingredients": "Product ingredients"
}
```

The MongoDB `_id` value is returned by the API as `id`.

## Authentication Behavior

The current frontend compares login input with `REACT_APP_AUTH_USERNAME` and `REACT_APP_AUTH_PASSWORD`. A successful login:

- Assigns the `admin` role
- Stores the session in `localStorage`
- Expires the session after five minutes
- Grants access to `/admin` and `/admin/form`

This is a front-end demonstration session, not server-side JWT authentication.

## Testing

Run backend tests:

```bash
cd ../productcatalog
mvn test
```

Run frontend tests:

```bash
npm test
```

Create a production frontend build with:

```bash
npm run build
```

## Important Implementation Notes

- Product API requests are configured for `http://localhost:8080`.
- The frontend requires the backend and MongoDB to be running.
- Uploaded product images are stored as image data URLs in the product document.
- The CORS configuration allows the React development server on port 3000.

## Project Status

Active development and educational full-stack project.
