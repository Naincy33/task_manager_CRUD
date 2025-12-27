# Task Manager

A simple yet powerful task manager application built with Node.js and Express. Create, view, edit, and delete tasks with ease. Data is persisted locally using the filesystem (fs) module.

## Features

- ✅ Create new tasks with title and description
- 📖 View all tasks in an organized list
- 👁️ View individual task details
- ✏️ Edit task title and description
- 🗑️ Delete tasks
- 💾 Data persistence using file system storage
- 🎨 Clean and user-friendly interface with EJS templates

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **EJS** - Templating engine
- **File System (fs)** - Data storage
- **HTML/CSS** - Frontend styling

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Backend_mini_project

2. Install dependencies
   npm install


usage

1. start the server:
    node index.js

2. Open your browser and navigate to http://localhost:3000

   Use the application to:

  Add a new task by entering a title and  description
  Click on a task to view its details
  Edit a task to update its title or description
  Delete a task when it's complete


Project structure

    Backend_mini_project/
│
├── [index.js](http://_vscodecontentref_/1)              # Main application file with all routes
├── [package.json](http://_vscodecontentref_/2)          # Project dependencies
├── [readme.md](http://_vscodecontentref_/3)             # This file
│
├── files/                # Task storage directory
│
├── public/               # Static assets
│   ├── images/           # Image files
│   ├── javascripts/
│   │   └── script.js     # Frontend JavaScript
│   └── stylesheets/
│       └── style.css     # Styling
│
└── views/                # EJS Templates
    ├── index.ejs         # Homepage - list all tasks
    ├── show.ejs          # View task details
    └── edit.ejs          # Edit task page


| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| GET    | `/`                 | Display all tasks         |
| POST   | `/create`           | Create a new task         |
| GET    | `/file/:filename`   | View a specific task      |
| GET    | `/edit/:filename`   | Load edit page for a task |
| POST   | `/edit/:filename`   | Update a task             |
| POST   | `/delete/:filename` | Delete a task             |


--How It Works

Each task is stored as a .txt file inside the files/ directory

The file name represents the task title

The file content stores the task description

Express routes handle all CRUD operations

EJS templates dynamically render task data to the frontend

🌱 Future Enhancements

Prevent duplicate task names

Add success/error messages

Add timestamps for tasks

Search and filter tasks

Migrate storage from filesystem to MongoDB

Add user authentication

🎯 Learning Outcome

This project helped in understanding:

Express routing (GET, POST)

CRUD operations

Server-side rendering with EJS

File handling using Node.js

Full backend workflow from UI to storage