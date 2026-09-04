# Ecommerce API

A TypeScript, Express, and MongoDB backend for an ecommerce application. The API supports user registration, product catalog management, image uploads, and order processing.

## Technology

- Node.js
- TypeScript
- Express 5
- MongoDB with Mongoose
- Multer for product image uploads
- Node Cache for in-memory response caching

## Requirements

- Node.js 20 or newer
- npm
- A MongoDB deployment, local or hosted

## Quick Start

```bash
npm install
npm run build
npm start
```

The server listens on `http://localhost:4000` by default.

For development, compile TypeScript in one terminal and run the compiled application with Nodemon in another:

```bash
npm run watch
npm run dev
```

`npm run dev` expects `dist/app.js` to exist, so run `npm run build` or start `npm run watch` first.

## Configuration

Create a `.env` file in the project root:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017
PRODUCT_PER_PAGE=8
```

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | HTTP port. Defaults to `4000`. |
| `MONGO_URI` | Yes | MongoDB connection string. |
| `PRODUCT_PER_PAGE` | No | Products returned per catalog page. Defaults to `8`. |

Do not commit `.env`, database credentials, or uploaded files to source control.

## API

The API is served under three versioned prefixes:

- `/api/v1/user`
- `/api/v2/product`
- `/api/v3/order`

All JSON requests must use `Content-Type: application/json`. Product create and update requests use `multipart/form-data` with the file field named `photo`.

### Users

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/user/new` | Public | Register or welcome an existing user |
| `GET` | `/api/v1/user/:id` | Public | Get one user |
| `GET` | `/api/v1/user/all?id=<adminId>` | Admin | Get all users |
| `DELETE` | `/api/v1/user/:id?id=<adminId>` | Admin | Delete a user |

Registration body:

```json
{
  "_id": "provider-user-id",
  "name": "Alex Doe",
  "email": "alex@example.com",
  "photo": "https://example.com/avatar.jpg",
  "gender": "male",
  "dob": "1995-06-15"
}
```

### Products

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/v2/product/latest` | Public | Get the five newest products |
| `GET` | `/api/v2/product/category` | Public | Get available categories |
| `GET` | `/api/v2/product/all` | Public | Search and paginate products |
| `GET` | `/api/v2/product/:id` | Public | Get one product |
| `POST` | `/api/v2/product/new?id=<adminId>` | Admin | Create a product with a `photo` upload |
| `GET` | `/api/v2/product/admin-product?id=<adminId>` | Admin | Get all products |
| `PUT` | `/api/v2/product/:id?id=<adminId>` | Admin | Update a product, optionally replacing its photo |
| `DELETE` | `/api/v2/product/:id?id=<adminId>` | Admin | Delete a product |

Product form fields:

```text
name     required string
price    required number
category required string
stock    required number
photo    required file
```

Catalog query parameters for `/api/v2/product/all`:

- `search`: case-insensitive product name search
- `category`: exact category filter
- `price`: maximum price
- `sort`: `asc` or `desc` by price
- `page`: 1-based page number

Example:

```text
GET /api/v2/product/all?search=shoe&category=footwear&price=100&page=1&sort=asc
```

Uploaded files are stored in `upload/` and are available at `/upload/<filename>`.

### Orders

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v3/order/new` | Public | Place an order and reduce product stock |
| `GET` | `/api/v3/order/my?id=<userId>` | User | Get orders for a user |
| `GET` | `/api/v3/order/all?id=<adminId>` | Admin | Get all orders |
| `GET` | `/api/v3/order/:id` | Public | Get one order |
| `PUT` | `/api/v3/order/:id?id=<adminId>` | Admin | Advance order status |
| `DELETE` | `/api/v3/order/:id?id=<adminId>` | Admin | Delete an order |

Order body:

```json
{
  "user": "provider-user-id",
  "shoppingInfo": {
    "address": "10 Main Street",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "pinCode": 10001
  },
  "subtotal": 80,
  "tax": 8,
  "shoppingCharges": 5,
  "discount": 0,
  "total": 93,
  "orderItems": [
    {
      "name": "Running Shoe",
      "photo": "/upload/product-image.jpg",
      "price": 80,
      "quantity": 1,
      "productId": "product-object-id"
    }
  ]
}
```

Order statuses progress from `Proccessing` to `Shipped` to `Delivered`.

## Response Format

Successful responses generally include `success: true` and a resource or message:

```json
{
  "success": true,
  "message": "Product Created Successfully",
  "product": {}
}
```

Errors generally use this shape:

```json
{
  "success": false,
  "message": "Error description"
}
```

## Project Structure

```text
src/
  app.ts                 Application entry point
  config/db.ts           MongoDB connection
  controller/            Request handlers
  middlewares/           Authentication, errors, and uploads
  models/                Mongoose schemas
  routes/                API routes
  types/                 TypeScript request types
  utils/                 Cache and shared utilities
upload/                  Runtime product uploads
dist/                    Compiled output, generated by npm run build
```

## Production Checklist

Before exposing this API publicly:

- Replace the query-string `id` admin check with signed authentication such as a session or JWT. The current `adminOnly` middleware trusts a user ID supplied by the request.
- Add authorization checks so users can only read their own orders and protected resources.
- Validate and sanitize request bodies, query parameters, ObjectIds, prices, quantities, and upload file types/sizes.
- Add security middleware such as Helmet, configure CORS explicitly, and add rate limiting.
- Use a persistent/shared cache instead of process-local Node Cache when running multiple instances.
- Store uploads in durable object storage or a managed volume, and serve them through a CDN where appropriate.
- Configure structured logging, health checks, graceful shutdown, monitoring, and backups.
- Set production environment variables through the hosting platform, never in committed files.
- Add automated unit, integration, and API tests before deployment.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run build` | Compile `src/` to `dist/` |
| `npm start` | Run the compiled production application |
| `npm run watch` | Watch and recompile TypeScript |
| `npm run dev` | Run compiled output with Nodemon |
| `npm test` | Placeholder; tests are not configured yet |

## License

This project currently uses the ISC license declared in `package.json`.
