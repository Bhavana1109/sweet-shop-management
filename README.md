#  Sweet Shop Management System

A full-stack web application for managing a sweet shop with role-based access for Admins and Users.

---

##  Features

###  User
- Register and Login
- View available sweets
- Search and filter sweets by name
- Purchase sweets with quantity selection (toast notifications for confirmation)
- Purchase button disabled if stock is zero
- Logout

###  Admin
- Add new sweets (popup form)
- Edit sweets (popup form)
- Delete sweets
- Restock sweets (Quick +10 stock at a time)
- Dashboard view of all sweets
- Toast notifications for Create, Update, Delete, and Restock
- Logout

---

##  Technologies

- **Frontend**: React (Vite)  
- **Backend**: Node.js, Express  
- **Database**: MongoDB Atlas  
- **Authentication**: JWT  
- **Styling**: Plain CSS / inline styles  
- **Notifications**: React Toastify  

---

##  Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/Bhavana1109/sweet-shop-management.git
cd sweet-shop-management
```

### 2. Setup Backend (Server)
```bash
cd server
npm install
```

Create a `.env` file inside `server/`:
```
PORT=5000
MONGODB_URI=mongodb+srv://bhavanayelagandala:12345@ad745.ykzu4bc.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=ad745
JWT_SECRET=supersecret123
NODE_ENV=development
VITE_API_URL=http://localhost:5000

```

Run backend:
```bash
npm run dev
```

### 3. Setup Frontend (Client)
```bash
C:\sweet-shop-project\client
npm install
```

Create a `.env` file inside `client/`:
```
VITE_API_URL=http://localhost:5000
```

Run frontend:
```bash
npm run dev
```

Frontend runs on `http://localhost:3000` (or `5173` depending on Vite setup).  

---

## Local Deployment

- **Backend**: Node.js service, `server/` root directory.  
- **Frontend**: React project, `client/` root directory.  
- **Database**: MongoDB Atlas (cloud).  

---

---

## Testing & TDD

This project uses **Jest** and **Supertest** to test backend APIs with a TDD (Test-Driven Development) approach.  

###  Setup

From the project root:

```bash
cd server
npm install --save-dev jest supertest
npm test
npm test -- --coverage

```

### Results
                                                                                                                                                                                               
Test Suites: 1 failed, 1 passed, 2 total                                                                                                                                                       
Tests:       2 passed, 2 total                                                                                                                                                                 
Snapshots:   0 total                                                                                                                                                                           
Time:        6.647 s, estimated 9 s                                                                                                                                                            
Ran all test suites.                                                                                                                                                                           

Watch Usage: Press w to show more.

C:\sweet-shop-project\server>npm test -- --coverage

> sweet-shop-server@1.0.0 test
> jest --watchAll --coverage
 FAIL  tests/sweets.test.js
  ● Test suite failed to run

    Cannot find module '../models/Sweet' from 'tests/sweets.test.js'

      23 | const mongoose = require("mongoose");
      24 | const app = require("../index"); // make sure index.js exports the Express app
    > 25 | const Sweet = require("../models/Sweet");
         |               ^
      26 |
      27 | let server;
      28 | let authToken = "test_admin_token"; // replace with actual token logic if required

      at Resolver._throwModNotFoundError (node_modules/jest-resolve/build/resolver.js:427:11)
      at Object.require (tests/sweets.test.js:25:15)

 FAIL  tests/auth.test.js (6.508 s)
  ● Console

    console.log
      MongoDB connected

      at log (src/config/db.js:11:13)

  ● Auth › should register a new user
                                                                                                                                                                                               
    listen EADDRINUSE: address already in use :::5000                                                                                                                                          
                                                                                                                                                                                               
      19 | app.get('/', (req, res) => res.send('Sweet Shop API is running'));                                                                                                                  
      20 |                                                                                                                                                                                     
    > 21 | app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
         |     ^
      22 |
      23 | module.exports = app; // exported for testing
      24 |

      at Function.listen (node_modules/express/lib/application.js:635:24)
      at Object.listen (index.js:21:5)
      at Object.require (tests/auth.test.js:2:13)

A worker process has failed to exit gracefully and has been force exited. This is likely caused by tests leaking due to improper teardown. Try running with --detectOpenHandles to find leaks. Active timers can also cause this, ensure that .unref() was called on them.
------------------------|---------|----------|---------|---------|-----------------------------------------                                                                                    
File                    | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                                                                                                           
------------------------|---------|----------|---------|---------|-----------------------------------------                                                                                    
All files               |   46.44 |    22.05 |      25 |   53.12 |                                                                                                                             
 server                 |   78.94 |       25 |       0 |   88.23 |                                                                                                                             
  index.js              |   78.94 |       25 |       0 |   88.23 | 26-27                                   
 server/src/config      |   72.72 |       50 |     100 |      80 |                                        
  db.js                 |   72.72 |       50 |     100 |      80 | 13-14                                  
 server/src/controllers |   31.19 |       25 |      30 |   36.95 |                                        
  authController.js     |   74.28 |    70.58 |     100 |   86.66 | 23-24,42-43                            
  sweetController.js    |   10.81 |        0 |       0 |    12.9 | 4-8,13-25,30-36,41-47,52-58,63-74,79-89
 server/src/middleware  |      20 |        0 |       0 |   23.52 |                                        
  auth.js               |      20 |        0 |       0 |   23.52 | 5-17,22-24                             
 server/src/models      |     100 |      100 |     100 |     100 |                                        
  Sweet.js              |     100 |      100 |     100 |     100 |                                        
  User.js               |     100 |      100 |     100 |     100 |                                        
 server/src/routes      |     100 |      100 |     100 |     100 |                                        
  auth.js               |     100 |      100 |     100 |     100 |                                        
  sweets.js             |     100 |      100 |     100 |     100 |                                        
------------------------|---------|----------|---------|---------|-----------------------------------------
Test Suites: 2 failed, 2 total
Tests:       1 failed, 1 passed, 2 total
Snapshots:   0 total
Time:        7.794 s
Ran all test suites.

Watch Usage
 › Press f to run only failed tests.
 › Press o to only run tests related to changed files.
 › Press p to filter by a filename regex pattern.
 › Press t to filter by a test name regex pattern.
 › Press q to quit watch mode.
 › Press i to run failing tests interactively.
 › Press Enter to trigger a test run.
 FAIL  tests/sweets.test.js
  ● Test suite failed to run

    Cannot find module '../models/Sweet' from 'tests/sweets.test.js'

      23 | const mongoose = require("mongoose");
      24 | const app = require("../index"); // make sure index.js exports the Express app
    > 25 | const Sweet = require("../models/Sweet");
         |               ^
      26 |
      27 | let server;
      28 | let authToken = "test_admin_token"; // replace with actual token logic if required

      at Resolver._throwModNotFoundError (node_modules/jest-resolve/build/resolver.js:427:11)
      at Object.require (tests/sweets.test.js:25:15)

 PASS  tests/auth.test.js (7.939 s)
  ● Console

    console.log
      Server running on port 5000

      at Server.log (index.js:21:32)

    console.log
      MongoDB connected

      at log (src/config/db.js:11:13)

A worker process has failed to exit gracefully and has been force exited. This is likely caused by tests leaking due to improper teardown. Try running with --detectOpenHandles to find leaks. Active timers can also cause this, ensure that .unref() was called on them.
------------------------|---------|----------|---------|---------|-----------------------------------------                                                                                    
File                    | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                                                                                                           
------------------------|---------|----------|---------|---------|-----------------------------------------                                                                                    
All files               |   46.99 |    22.05 |   31.25 |   53.12 |                                                                                                                             
 server                 |   84.21 |       25 |   33.33 |   88.23 |                                                                                                                             
  index.js              |   84.21 |       25 |   33.33 |   88.23 | 26-27                                  
 server/src/config      |   72.72 |       50 |     100 |      80 |                                        
  db.js                 |   72.72 |       50 |     100 |      80 | 13-14                                  
 server/src/controllers |   31.19 |       25 |      30 |   36.95 |                                        
  authController.js     |   74.28 |    70.58 |     100 |   86.66 | 23-24,42-43                             
  sweetController.js    |   10.81 |        0 |       0 |    12.9 | 4-8,13-25,30-36,41-47,52-58,63-74,79-89
 server/src/middleware  |      20 |        0 |       0 |   23.52 |                                        
  auth.js               |      20 |        0 |       0 |   23.52 | 5-17,22-24                             
 server/src/models      |     100 |      100 |     100 |     100 |                                        
  Sweet.js              |     100 |      100 |     100 |     100 |                                        
  User.js               |     100 |      100 |     100 |     100 |                                        
 server/src/routes      |     100 |      100 |     100 |     100 |                                        
  auth.js               |     100 |      100 |     100 |     100 |                                        
  sweets.js             |     100 |      100 |     100 |     100 |                                        
------------------------|---------|----------|---------|---------|-----------------------------------------

Test Suites: 1 failed, 1 passed, 2 total
Tests:       2 passed, 2 total
Snapshots:   0 total
Time:        9.131 s
Ran all test suites.

````
#  Screenshots

![Home Page](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/home-page.png)
![Register Page](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/register.png)
![Login Page](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/login-page.png)

## Admin Dashboard View
![Admin Login](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/admin-login.png)
![Admin Dashboard](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/admin-dashboard.png)
![Add New Sweet](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/add-new-sweet.png)
![Sweet Created](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/sweet-created.png)
![Delete Popup](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/delete-popup.png)
![Sweet Deleted](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/sweet-deleted.png)
![Sweet Restocked](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/sweet-restocked.png)
![Update Form](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/update-form.png)
![Updated Sweet](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/updated-sweet.png)

## User Dashboard View
![User Page](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/user-page.png)
![Search](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/search.png)
![Purchase Button](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/puchase-button.png)
![Purchase](https://github.com/Bhavana1109/sweet-shop-management/blob/a57ecfcb338b30cd7a59c58626748387d7911810/screenshots/purchase.png)

---

## 🤖 My AI Usage

In building this project, I used AI tools to assist and accelerate development:

- **Tools Used**:  
  - ChatGPT 

- **How I Used Them**:  
  - Asked ChatGPT to scaffold the project structure (server/client separation).     
  - Asked for debugging help when facing errors (MongoDB connection issues, toast notifications).  
  - Got guidance on best practices (FormData for file uploads, modularizing code, environment variable setup).  
  - Requested improvements for UI/UX (adding modals, purchase quantity buttons, toast notifications).  

- **Reflection on AI’s Impact**:  
  Using AI greatly reduced the time I spent on debugging issues. Instead of searching documentation for every detail, I could focus on how features should work and ask AI to generate or refine the code.  
  - **Pros**: Faster prototyping, quick fixes for errors, learning better practices through explanations.  
  - **Cons**: Sometimes AI gave too much/unnecessary code. I had to filter what was actually useful.  
  Overall, AI acted like a coding partner: it accelerated my workflow, gave me confidence when I stuck, and allowed me to focus more on design and functionality.

---

## Author

- [Bhavana Yelagandala](https://github.com/Bhavana1109)
