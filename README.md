# Todo Project

Simple TODO application with a Spring Boot backend and a React + Vite frontend.

- Backend: Java Spring Boot
  - Main: [`com.ram.todo.todo.TodoApplication`](todo/src/main/java/com/ram/todo/todo/TodoApplication.java)
  - REST controller: [`com.ram.todo.todo.TodoController`](todo/src/main/java/com/ram/todo/todo/TodoController.java)
  - Service: [`com.ram.todo.todo.TodoService`](todo/src/main/java/com/ram/todo/todo/TodoService.java)
  - JPA repository: [`com.ram.todo.todo.TodoRepository`](todo/src/main/java/com/ram/todo/todo/TodoRepository.java)
  - Entity: [`com.ram.todo.todo.Todo`](todo/src/main/java/com/ram/todo/todo/Todo.java)
  - Maven config: [todo/pom.xml](todo/pom.xml)
  - Maven wrapper props: [todo/.mvn/wrapper/maven-wrapper.properties](todo/.mvn/wrapper/maven-wrapper.properties)

- Frontend: React + Vite
  - App entry: [frontend/todo/src/main.jsx](frontend/todo/src/main.jsx)
  - Main component: [frontend/todo/src/TodoList.jsx](frontend/todo/src/TodoList.jsx)
  - Project README: [frontend/todo/README.md](frontend/todo/README.md)
  - Package config: [frontend/todo/package.json](frontend/todo/package.json)

Getting started

1. Run backend
   - Linux / macOS:
     - cd todo
     - ./mvnw spring-boot:run
   - Windows:
     - cd todo
     - mvnw.cmd spring-boot:run
   - Or with local Maven:
     - cd todo
     - mvn spring-boot:run

   API base: http://localhost:8080/api/todos  
   See controller: [`com.ram.todo.todo.TodoController`](todo/src/main/java/com/ram/todo/todo/TodoController.java)

2. Run frontend (dev)
   - cd frontend/todo
   - npm install
   - npm run dev
   - Frontend dev server (default): http://localhost:5173

Useful commands
- Build backend jar: cd todo && ./mvnw package
- Run tests: cd todo && ./mvnw test
- Build frontend: cd frontend/todo && npm run build

Notes
- The backend uses an in-memory H2 DB at runtime (see [todo/pom.xml](todo/pom.xml)).
- CORS is enabled for the frontend origin in the controller: see [`com.ram.todo.todo.TodoController`](todo/src/main/java/com/ram/todo/todo/TodoController.java).
# Todo App Frontend

This project is a modern **Todo List** frontend built with ReactJS. It allows users to add, edit, delete, search, filter, and paginate todos with a stylish and interactive user interface.

## Features

- **Add Todo:** Create new todos with title and description.
- **Edit Todo:** Update existing todos.
- **Delete Todo:** Remove todos from the list.
- **Search:** Filter todos by title.
- **Filter:** Filter todos by completed status, created date, and updated date.
- **Pagination:** View todos page by page.
- **Responsive UI:** Clean and modern design.

## Design & Styling

The app uses the following libraries for design and UI:

- **Styled Components:** For custom CSS-in-JS styling of all UI elements.
- **Framer Motion:** For smooth animations when adding, editing, or removing todos.
- **React Icons:** For calendar, clock, filter, and close icons.
- **React DatePicker:** For selecting created and updated dates in filters.

### Main Styled Components

- **Container:** Main page wrapper with background and padding.
- **Title:** Page heading style.
- **FormBox:** Box for adding new todos.
- **BigInput & BigTextarea:** Large input fields for todo title and description.
- **CharCount:** Shows character count for inputs.
- **BigButton:** Button for adding todos.
- **SearchBar:** Container for search and filter controls.
- **CheckboxGroup & DatePickerGroup:** Grouping for filter controls.
- **SearchInput:** Input for searching todos.
- **FilterButton:** Button to clear all filters.
- **StatusLabel:** Label for filter controls.
- **List & ListItem:** Todo list and individual todo styling.
- **EditButton:** Button for editing todos.
- **DateRow:** Row for displaying created and updated dates.
- **DeleteButton:** Button for deleting todos.
- **ActionButton:** Save and cancel buttons in edit mode.
- **TitleBox & DescriptionBox:** Styles for todo title and description.

## Tech Stack

- **ReactJS**
- **Styled Components**
- **Framer Motion**
- **Axios**
- **React DatePicker**
- **React Icons**

## Getting Started

1. **Clone the repository:**
   ```
   git clone <repo-url>
   cd frontend/todo
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Start the frontend:**
   ```
   npm start
   ```

4. **Backend API:**  
   The frontend expects a backend running at `http://localhost:8080/api/todos`. Make sure to start the backend server separately.


## Contributing

- Fork the repo, create a new branch, and submit a pull request.
- Keep code clean and well-commented

## Snapshot

<img width="842" height="703" alt="image" src="https://github.com/user-attachments/assets/67c29192-0f02-4714-90e2-4ed58b53ca07" />

<img width="845" height="720" alt="image" src="https://github.com/user-attachments/assets/e82441ee-0dc6-4292-8e34-042fc806629c" />

<img width="827" height="587" alt="image" src="https://github.com/user-attachments/assets/d11e950c-5f2f-4caf-8f1c-afe10e35d436" />

<img width="817" height="470" alt="image" src="https://github.com/user-attachments/assets/aa0184f1-6627-41eb-adcd-7e4cedbb9730" />

<img width="786" height="521" alt="image" src="https://github.com/user-attachments/assets/624925c0-0267-411d-8524-84d624391e7d" />

<img width="283" height="696" alt="image" src="https://github.com/user-attachments/assets/d41799ed-9bf2-4ce1-9a82-f1136e7113ed" />






