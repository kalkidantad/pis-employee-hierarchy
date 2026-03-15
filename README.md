# Perago Information System - Employee Hierarchy Management

A professional-grade Single Page Application (SPA) built to manage complex organizational structures. This project demonstrates a full-stack implementation using a decoupled architecture, focusing on hierarchical data structures and clean code principles.

---

## System Architecture & Design Patterns

### 1. Separation of Concerns (SoC)
The project is split into a **Next.js Frontend** and a **NestJS Backend**. 
- **Modular Design**: The frontend is organized into distinct layers: UI Components, Custom Hooks (Logic Layer), and API Repositories (Data Access Layer). 
- **Data Mapper Pattern**: Implemented in `src/api/positions.ts` to bridge the gap between backend naming conventions (`name`) and frontend UI requirements (`title`).

### 2. Other 
- **Hierarchical Tree Processing**: The system manages an N-level deep tree. 
- **Server-Side Tree Generation**: Instead of fetching thousands of rows and building a tree on the client, the backend utilizes a **Closure Table** strategy via TypeORM to return a pre-nested JSON structure. This ensures O(1) or O(log n) efficiency for complex hierarchy retrievals.
- **Cycle Detection**: The service layer implements recursive checks to prevent "Logic Paradoxes" (e.g., ensuring a manager cannot report to their own subordinate).

---

## Tech Stack

| Layer | Technology | Purpose |
|:---|:---|:---|
| **Framework** | Next.js (App Router) | High-performance React framework with built-in routing. |
| **UI Library** | Mantine + TailwindCSS | Accessible components with utility-first styling for a modern UX. |
| **State Management** | Redux Toolkit | Centralized "Single Source of Truth" for global application state. |
| **Form Handling** | React Hook Form | Optimized, non-re-rendering form state management. |
| **Validation** | Yup | Schema-based validation for robust client-side data integrity. |
| **Backend** | NestJS | Node.js framework for scalable, server-side applications (OOP/SOLID). |
| **Database** | PostgreSQL | Relational database to ensure ACID compliance. |
| **ORM** | TypeORM | Object-Relational Mapping with specialized Tree-Repository support. |

---

## Features

- Create new positions
- View organizational hierarchy
- Update positions
- Delete positions
- Form validation
- State management with Redux

### Frontend Flow
- **Custom Hooks**: 
    - `usePositions`: Retrieves a **Flat List** for O(n) efficiency in dropdown selections.
    - `usePositionsTree`: Retrieves a **Nested Tree** for recursive rendering of the Org Chart.
- **Defensive Programming**: API clients map backend UUIDs and handle null-checks to prevent UI crashes.


---

## Getting Started

### 1. Backend Setup (NestJS + PostgreSQL)
```bash
# 1. Create the database
createdb orga_structure

# 2. Setup Environment
cd backend
cp .env.example .env 

# 3. Install & Start
npm install
npm run start:dev



## Future Improvements

- drag-and-drop hierarchy editing
- search within org tree
- deploy


     

