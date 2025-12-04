# Secret Santa Assignment

Developed by: Ria

This is a simple full-stack web application that generates Secret Santa pairings from an employee list uploaded as a CSV file.

## Features

- Upload CSV with employee names and emails
- Generates Secret Santa pairs for each employee
- Prevents assigning an employee to themselves
- Downloads the result as a new CSV file
- Basic validations and a simple UI

## Tech Stack

- Frontend: React (Vite), Tailwind CSS
- Backend: Node.js, Express.js
- File Upload: Multer
- CSV Handling: csv-parser, csv-writer

## How to Run the Project

### Backend

```bash
cd backend
npm install
npm run dev
```
### Frontend
```bash
cd frontend
npm install
npm run dev
```
### CSV Format Required - The CSV file should have the following columns:
- Employee_Name
- Employee_EmailID

### Example:
Employee_Name,Employee_EmailID
John,john@example.com
Sara,sara@example.com

## Minimum 2 employees are required.
