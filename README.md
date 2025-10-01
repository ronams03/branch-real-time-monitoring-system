
# BranchSync - Real-Time Activity Monitor

BranchSync is a comprehensive, multi-branch real-time activity monitoring system designed to provide a centralized platform for managing staff, clients, and their activities. It features a robust role-based access control system, an analytics-driven admin dashboard, activity logging, and payroll management functionalities.

The application is built with a modern, responsive interface featuring a dark mode, ensuring a great user experience across all devices.

## Features

- **Role-Based Access Control (RBAC):** Three distinct user roles (Admin, Staff, Client) with granular, configurable permissions.
- **Admin Dashboard & Analytics:** A powerful dashboard for administrators featuring:
    - Real-time charts for activity trends and branch performance.
    - Quick actions for common administrative tasks.
    - A staff leaderboard to track productivity.
- **User Management:** Admins can perform full CRUD (Create, Read, Update, Delete) operations on staff and client records.
- **Activity Log:** A comprehensive and filterable log of all activities across all branches, providing a clear historical record.
- **Payroll System:** Automatically calculates staff pay based on logged hours and configurable hourly rates.
- **Dynamic Permission Settings:** Admins can enable or disable specific features for Admin and Staff roles directly from the settings panel.
- **Modern UI/UX:** A clean, responsive design built with Tailwind CSS, featuring a collapsible sidebar (app drawer) and a dark mode theme.

## User Roles

The application is designed to serve three different user types, each with a tailored experience:

### 1. Admin
The Admin has full, unrestricted access to the entire system.
- **Dashboard:** Views the full analytics dashboard with charts, quick actions, and leaderboards.
- **User Management:** Can add, edit, and delete Staff and Client profiles.
- **Payroll:** Can view and manage the payroll for all staff members.
- **Activity Log:** Has access to the complete activity history across all branches.
- **Settings:** Can configure permissions for both Admin and Staff roles.

### 2. Staff
Staff members have access to tools relevant to their daily tasks. Their access can be customized by an Admin.
- **Dashboard:** Views a general dashboard with key stats and a list of recent activities.
- **Activity Log:** Can view the activity log (permission-dependent).
- **Client Management:** Can view client information (permission-dependent).

### 3. Client
Clients have the most restricted view, designed to give them an overview of relevant information without exposing sensitive company data.
- **Dashboard:** Views a simple welcome screen and a summary of their own relevant activities (if applicable).
- **Limited Access:** Cannot access payroll, user management, settings, or the full activity log.

## How to Use

1.  **Login:** Start at the login screen and select a role (Admin, Staff, or Client) to simulate logging in as that user type.
2.  **Explore as Admin:**
    - Navigate to the **Dashboard** to see the analytics charts and quick actions.
    - Go to **User Management** -> **Staff** or **Clients** to add, edit, or delete users.
    - Visit the **Payroll** page to see calculated earnings.
    - Go to **Settings** to toggle permissions for Staff and Admin roles and see the changes reflect in the UI.
3.  **Explore as Staff:**
    - Log out and log back in as a **Staff** user.
    - Notice the simplified dashboard.
    - Try to access restricted pages like **Payroll** or **Settings** to see the "Access Denied" message.
    - Have an Admin disable a permission (e.g., "View Activity Log") and see the navigation item disappear from the sidebar.
4.  **Explore as Client:**
    - Log out and log back in as a **Client** user.
    - Observe the highly restricted view with limited navigation options.

## Tech Stack

- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context API
- **Icons:** Custom SVG components

## File Structure

The project is organized into a logical and scalable structure:

```
/
├── public/
├── src/
│   ├── components/       # Reusable React components
│   │   ├── icons/        # SVG icon components
│   │   ├── ActivityLog.tsx
│   │   ├── AdminSettings.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   ├── Login.tsx
│   │   ├── ManageClients.tsx
│   │   ├── ManageStaff.tsx
│   │   ├── Payroll.tsx
│   │   └── Sidebar.tsx
│   ├── context/
│   │   └── AppContext.tsx # Global state management
│   ├── App.tsx           # Main application component
│   ├── constants.ts      # Mock data and permission configs
│   ├── index.html        # Main HTML entry point
│   ├── index.tsx         # React root renderer
│   └── types.ts          # TypeScript type definitions
└── README.md
```
