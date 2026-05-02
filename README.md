# AffordMed

AffordMed is a Node.js-based API application designed to manage medical supplies, depots, vehicles, and notifications for an affordable medicine distribution system. It provides RESTful endpoints for handling products, depots, vehicles, and user notifications, with real-time capabilities using WebSockets.

## Features

- **Product Management**: CRUD operations for medical products.
- **Depot Management**: Handle depot locations and inventory.
- **Vehicle Management**: Manage fleet for distribution.
- **Authentication**: Secure API access with Bearer tokens.
- **Notifications**: Fetch, mark as read, and real-time notifications for users.
- **Real-Time Updates**: WebSocket support for instant notifications.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd afford_med
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following:
   ```
   PORT=3000
   DATABASE_URL=your_database_url
   JWT_SECRET=your_jwt_secret
   API_KEY=your_api_key
   ```

4. Start the server:
   ```bash
   npm start
   ```

## Usage

The server will run on `http://localhost:3000`. Use tools like Postman or curl to interact with the API endpoints.

### API Endpoints

#### Products
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create a new product
- `GET /api/products/:id` - Get product by ID
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

#### Depots
- `GET /api/depots` - Fetch all depots
- `POST /api/depots` - Create a new depot
- `GET /api/depots/:id` - Get depot by ID
- `PUT /api/depots/:id` - Update depot
- `DELETE /api/depots/:id` - Delete depot

#### Vehicles
- `GET /api/vehicles` - Fetch all vehicles
- `POST /api/vehicles` - Create a new vehicle
- `GET /api/vehicles/:id` - Get vehicle by ID
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle

#### Notifications
- `GET /api/v1/notifications` - Fetch all notifications (requires Authorization header)
- `PATCH /api/v1/notifications/:id/read` - Mark notification as read

## Notification System Design

For detailed design of the notification system, including database schema, optimization strategies, and real-time mechanisms, refer to [notification_system_design.md](notification_system_design.md).

## Screenshots

### Priority Inbox Output
![Priority Inbox Output](screenshots/priority_inbox.png)

This screenshot shows the top 10 priority inbox display, with notifications sorted by type and timestamp. It highlights the priority order for placement notifications and how the data is presented in the console.

### Depot API Response
![Depot API Response](screenshots/depots_response.png)

A successful `GET /depots` response from the API. The screenshot includes the request details in the client and the returned depot list with `ID` and `MechanicHours` values.

### Vehicle API Response (Part 1)
![Vehicle API Response Part 1](screenshots/vehicles_response_part1.png)

The first portion of the `GET /vehicles` response, showing a sample of vehicle task objects with `TaskID`, `Duration`, and `Impact` fields.

### Vehicle API Response (Part 2)
![Vehicle API Response Part 2](screenshots/vehicles_response_part2.png)

The second portion of the `GET /vehicles` response, continuing the list of tasks returned by the API.

## Dependencies

- Express.js: Web framework
- Axios: HTTP client
- Dotenv: Environment variable management
- UUID: Unique identifier generation

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push to the branch.
5. Open a Pull Request.

## License

This project is licensed under the ISC License.