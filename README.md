# School Management API

## Overview

This project implements a set of RESTful APIs using Node.js, Express.js, and MySQL to manage school data. It allows users to add new schools and retrieve a list of schools sorted based on proximity to a given location.

---

## Tech Stack

* Node.js
* Express.js
* MySQL (Railway)
* Postman (API Testing)

---

## Features

* Add a new school with validation
* Retrieve all schools sorted by distance from user location
* Deployed backend with live API access

---

## API Endpoints

### 1. Add School

* **Endpoint:** `/addSchool`
* **Method:** POST

#### Request Body

```json
{
  "name": "ABC School",
  "address": "Hyderabad",
  "latitude": 17.3850,
  "longitude": 78.4867
}
```

#### Response

```json
{
  "message": "School added successfully"
}
```

---

### 2. List Schools

* **Endpoint:** `/listSchools`
* **Method:** GET

#### Query Params

* `latitude`
* `longitude`

#### Example

```
/listSchools?latitude=17.4&longitude=78.5
```

#### Response

```json
[
  {
    "id": 1,
    "name": "ABC School",
    "address": "Hyderabad",
    "latitude": 17.385,
    "longitude": 78.4867,
    "distance": 2.3
  }
]
```

---

## Distance Calculation

The API uses the Haversine formula to calculate the geographical distance between user coordinates and school locations, ensuring accurate proximity-based sorting.

---

## Database Schema

```sql
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL
);
```

---

## Live API

Base URL:

```
https://school-db-production.up.railway.app
```

---

## Postman Collection

A Postman collection is provided to test all endpoints:

* Add School API
* List Schools API

(Attach your Postman link here)

---

## Setup Instructions (Local)

1. Clone the repository
2. Install dependencies

```
npm install
```

3. Create `.env` file

```
DATABASE_URL=your_mysql_connection_string
PORT=3000
```

4. Run the server

```
node server.js
```

---

## Deployment

The application is deployed using Railway with a managed MySQL database.

---

## Author

Chandan Kumar
