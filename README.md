# SpendWise 💸
**A full-stack personal finance management application for tracking expenses, managing budgets, and analysing spending habits.**

🌐 [Live Application](https://spend-wise-red-nine.vercel.app/) | 📂 [GitHub Repository](https://github.com/DhruvTripathi07/SpendWise)

## Overview
SpendWise allows users to manage their personal finances through expense tracking, monthly budgeting, and financial analytics. It features a React frontend, a Spring Boot REST API, and a MySQL database.

## Technology Stack
| Technology | Purpose |
|---|---|
| React, JavaScript | Frontend development and user interface |
| HTML5, CSS3 | Structure and styling |
| Vite, React Router | Frontend build tooling and navigation |
| Axios | Frontend-backend communication |
| Chart.js | Financial data visualisation |
| Java 17, Spring Boot | Backend development and REST APIs |
| Spring Security, JWT, BCrypt | Authentication, authorisation and password hashing |
| Spring Data JPA, Hibernate | ORM and database operations |
| MySQL | Relational database |
| Maven | Dependency management and build automation |

## Key Features
- **Authentication:** User registration and login with JWT-based authentication.
- **Expense Management:** Create, view, update and delete expenses.
- **Expense Filtering:** Filter expenses by month and category.
- **Pagination:** Paginated expense listings.
- **Budget Management:** Set and monitor monthly category-wise budgets.
- **Dashboard:** Overview of personal financial activity.
- **Analytics:** Visualise spending patterns and expense breakdowns.
- **Monthly Insights:** Rule-based insights into spending habits.
- **Data Isolation:** Users can access only their own financial data.

## Architecture

`React → Axios → REST API → Controller → Service → Repository → MySQL`

The frontend communicates with the Spring Boot backend through REST endpoints. The backend handles business logic, authentication and database operations.
## Deployment
| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Railway |
| Database | Railway (MySQL) |

**Live Application:** https://spend-wise-red-nine.vercel.app/
