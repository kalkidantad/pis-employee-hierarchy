

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

### Backend Flow
- **Root Enforcer**: Logic ensures only the "CEO" can exist as a root node.
- **Safe Deletion**: Prevents "Orphaned Nodes" by blocking the deletion of any position that still has active subordinates.
- **Swagger Documentation**: Interactive API docs available at `/api`.


## Project setup

```bash
$ npm install
```

## To run the project

# watch mode
$ npm run start:dev


## Run tests

```bash
# unit tests
$ npm run test

# Employee Hierarchy Backend

This is the backend service for the Employee Hierarchy application.  
It provides REST APIs for managing organizational positions and their hierarchical relationships.

## Key Features

- Create positions
- Update positions
- Delete positions
- Retrieve hierarchical organization tree
- Input validation using DTOs
- Tree queries using TypeORM

---

## Tech Stack

- **NestJS** – Backend framework
- **TypeORM** – ORM for database interaction
- **PostgreSQL** – Database
- **Swagger** – API documentation
- **Jest** – Testing framework

## Future Improvements

- Pagination and filtering
