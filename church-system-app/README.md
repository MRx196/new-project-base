# Church System Management

## Overview
The Church System Management application is designed to help manage church members, attendance records, and generate reports. It provides an admin interface for full access and a user interface for limited access to specific functionalities.

## Features
- **Authentication**: 
  - Admin login for full access to manage users and settings.
  - User login for limited access to add members, take attendance, and view data.

- **Members Management**:
  - Add members with a form that includes picture upload, full name, date of birth, auto-calculated age, location, and church group.
  - View member data.

- **Attendance Tracking**:
  - Mark attendance and save records.

- **Reports Generation**:
  - Custom reports for admin users with filters for weekly/monthly data.
  - Downloadable reports with church details and logo.

- **Data Export**:
  - Export all members and records to a spreadsheet or downloadable file.

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd church-system-app
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage
1. Start the application:
   ```
   npm start
   ```
2. Access the application in your browser at `http://localhost:3000`.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.