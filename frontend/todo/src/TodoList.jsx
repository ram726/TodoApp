import React, { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarAlt, FaClock, FaFilter, FaTimes } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// =======================
// Styled Components (UI ke liye custom styles)
// =======================

// Main container for the page
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
  border-radius: 16px;
  background: #2c2a2aff;
  min-height: 100vh;
`;

// Page title style
const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
  background: #333;
  padding: 10px 40px;
  border-radius: 8px;
  margin-bottom: 20px;
`;

// Form box for adding new todos
const FormBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 30px;
  width: 600px;
  background: #181818;
  border-radius: 16px;
  box-shadow: 0 2px 16px #000a;
  padding: 32px;
`;

// Input for todo title
const BigInput = styled.input`
  font-size: 1.2rem;
  padding: 12px 15px;
  border-radius: 8px;
  border: 2px solid #888;
  width: 100%;
  background: #222;
  color: #ccc;
  margin-bottom: 10px;
  box-sizing: border-box;
`;

// Textarea for todo description
const BigTextarea = styled.textarea`
  font-size: 1.2rem;
  padding: 15px;
  border-radius: 15px;
  border: 3px solid #888;
  width: 95%;
  background: #222;
  color: #ccc;
  margin-bottom: 10px;
  resize: vertical;
  min-height: 80px;
  max-height: 200px;
`;

// Character count display
const CharCount = styled.div`
  color: #aaa;
  font-size: 1rem;
  margin-bottom: 5px;
  align-self: flex-end;
`;

// Button for adding todo
const BigButton = styled.button`
  font-size: 1rem;
  padding: 10px 30px;
  border-radius: 5px;
  border: 2px solid #888;
  background: #333;
  color: #fff;
  cursor: pointer;
  margin-top: 15px;
  transition: background 0.2s;
  &:hover {
    background: #0bf313ff;
    color: #3f3d3dce;
  }
`;

// Search and filter bar container
const SearchBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin: 30px 0;
  width: 600px;
  background: #181818;
  padding: 20px;
  border-radius: 12px;
`;

// Checkbox group for completed/pending filter
const CheckboxGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

// Date picker group for created/updated date filter
const DatePickerGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

// Search input for filtering todos by title
const SearchInput = styled.input`
  font-size: 1rem;
  padding: 10px;
  border-radius: 8px;
  border: 2px solid #888;
  background: #222;
  color: #ccc;
  width: 200px;
`;

// Button to clear filters
const FilterButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 1.2rem;
  padding: 10px 14px;
  border-radius: 12px;
  border: 2px solid #888;
  background: #333;
  color: #ccc;
  cursor: pointer;
  &:hover {
    background: #555;
  }
`;

// Label for status and date filters
const StatusLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #ccc;
  font-size: 1rem;
`;

// List container for todos
const List = styled.ul`
  list-style-type: none;
  padding: 0;
  width: 600px;
`;

// List item style for each todo
const ListItem = styled(motion.li)`
  background: #222;
  color: #fff;
  margin-bottom: 30px;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  font-size: 1.5rem;
  position: relative;
  border-left: 12px solid ${(props) => (props.completed ? "#2ecc40" : "#ff9800")};
`;

// Edit button style
const EditButton = styled.button`
  position: absolute;
  top: 25px;
  right: 25px;
  font-size: 1rem;
  background: #444;
  color: #fff;
  border: 2px solid #888;
  border-radius: 8px;
  padding: 5px 15px;
  cursor: pointer;
  &:hover {
    background: #eead08ff;
  }
`;

// Row for displaying created/updated dates
const DateRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 10px;
  font-size: 1rem;
  color: #bbb;
`;

// Delete button style
const DeleteButton = styled.button`
  font-size: 1.2rem;
  padding: 10px 30px;
  border-radius: 8px;
  border: 2px solid #888;
  background: #333;
  color: #fff;
  cursor: pointer;
  margin-top: 15px;
  &:hover {
    background: #c0392b;
    border-color: #c0392b;
  }
`;

// Action buttons for save/cancel in edit mode
const ActionButton = styled.button`
  font-size: 1.2rem;
  padding: 10px 30px;
  border-radius: 8px;
  border: 2px solid
    ${(props) => (props.save ? "#16f316ff" : props.cancel ? "#e4ad18ff" : "#888")};
  background: ${(props) =>
    props.save ? "#16f316ff" : props.cancel ? "#e4ad18ff" : "#333"};
  color: #fff;
  cursor: pointer;
  margin: 10px 10px 0 0;
  font-weight: bold;
  &:hover {
    background: ${(props) =>
      props.save ? "#0fb20b" : props.cancel ? "#cc8c0f" : "#555"};
    border-color: ${(props) =>
      props.save ? "#0fb20b" : props.cancel ? "#cc8c0f" : "#555"};
  }
`;

// Title box for todo title and edit button
const TitleBox = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #e51e8bff;
`;

// Description box for todo description
const DescriptionBox = styled.div`
  font-size: 1rem;
  text-align: justify;
  color: #ccc;
  margin-bottom: 10px;
  margin-right: 40px;
`;

// =======================
// Main TodoList Component
// =======================
function TodoList() {
  // State variables for todos and form fields
  const [todos, setTodos] = useState([]); // List of todos
  const [title, setTitle] = useState(""); // New todo title
  const [description, setDescription] = useState(""); // New todo description
  const [completed, setCompleted] = useState(false); // New todo completed status
  const [search, setSearch] = useState(""); // Search filter
  const [filterCompleted, setFilterCompleted] = useState(null); // Completed filter
  const [createdDateFilter, setCreatedDateFilter] = useState(null); // Created date filter
  const [updatedDateFilter, setUpdatedDateFilter] = useState(null); // Updated date filter
  const [currentPage, setCurrentPage] = useState(1); // Pagination current page

  // State for editing a todo
  const [editingTodo, setEditingTodo] = useState(null); // Currently editing todo object
  const [editTitle, setEditTitle] = useState(""); // Edit form title
  const [editDescription, setEditDescription] = useState(""); // Edit form description
  const [editCompleted, setEditCompleted] = useState(false); // Edit form completed status

  const todosPerPage = 3; // Number of todos per page

  // Fetch todos from API when component mounts
  useEffect(() => {
    fetchTodos();
  }, []);

  // Function to fetch all todos from backend
  const fetchTodos = () => {
    axios
      .get("http://localhost:8080/api/todos")
      .then((response) => {
        // Set todos from response, handle array or object format
        setTodos(
          Array.isArray(response.data) ? response.data : response.data.todos || []
        );
      })
      .catch((error) => {
        console.error("Error fetching todos:", error);
      });
  };

  // Function to add a new todo
  const addTodo = () => {
    if (!title.trim()) return; // Don't add if title is empty
    axios
      .post("http://localhost:8080/api/todos", {
        title,
        description,
        completed,
      })
      .then((response) => {
        // Add new todo to list and reset form fields
        setTodos([...todos, response.data]);
        setTitle("");
        setDescription("");
        setCompleted(false);
      })
      .catch((error) => {
        console.error("Error adding todo:", error);
      });
  };

  // Function to delete a todo by id
  const deleteTodo = (id) => {
    axios
      .delete(`http://localhost:8080/api/todos/${id}`)
      .then(() => {
        // Remove deleted todo from list
        setTodos(todos.filter((todo) => todo.id !== id));
      })
      .catch((error) => {
        console.error("Error deleting todo:", error);
      });
  };

  // Function to update a todo (edit)
  const updateTodo = (id) => {
    axios
      .put(`http://localhost:8080/api/todos/${id}`, {
        ...editingTodo,
        title: editTitle,
        description: editDescription,
        completed: editCompleted,
      })
      .then((response) => {
        // Update todo in list and exit edit mode
        setTodos(todos.map((todo) => (todo.id === id ? response.data : todo)));
        setEditingTodo(null);
      })
      .catch((error) => console.error("Error updating todo:", error));
  };

  // Function to fetch todos by completed status
  const fetchByCompleted = (completedValue) => {
    axios
      .get(
        `http://localhost:8080/api/todos/search/completed?completed=${completedValue}`
      )
      .then((response) => {
        setTodos(
          Array.isArray(response.data) ? response.data : response.data.todos || []
        );
        setFilterCompleted(completedValue); // Set filter
        setCurrentPage(1); // Reset to first page
      })
      .catch((error) => {
        console.error("Error fetching by completed status:", error);
      });
  };

  // Function to fetch todos by created date
  const fetchByCreatedDate = (date) => {
    if (!date) return;
    axios
      .get(
        `http://localhost:8080/api/todos/search/createdDate?createdDate=${date.toISOString()}`
      )
      .then((response) => {
        setTodos(
          Array.isArray(response.data) ? response.data : response.data.todos || []
        );
        setCurrentPage(1); // Reset to first page
      })
      .catch((error) => {
        console.error("Error fetching by created date:", error);
      });
  };

  // Function to fetch todos by updated date
  const fetchByUpdatedDate = (date) => {
    if (!date) return;
    axios
      .get(
        `http://localhost:8080/api/todos/search/updatedDate?updatedDate=${date.toISOString()}`
      )
      .then((response) => {
        setTodos(
          Array.isArray(response.data) ? response.data : response.data.todos || []
        );
        setCurrentPage(1); // Reset to first page
      })
      .catch((error) => {
        console.error("Error fetching by updated date:", error);
      });
  };

  // Function to clear all filters and show all todos
  const clearFilter = () => {
    setFilterCompleted(null);
    setCreatedDateFilter(null);
    setUpdatedDateFilter(null);
    setCurrentPage(1);
    fetchTodos();
  };

  // Filter todos by search text (title)
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const paginatedTodos = filteredTodos.slice(indexOfFirstTodo, indexOfLastTodo);
  const totalPages = Math.ceil(filteredTodos.length / todosPerPage);

  // =======================
  // Render UI
  // =======================
  return (
    <Container>
      {/* Page Title */}
      <Title>Todo List</Title>

      {/* Form to add new todo */}
      <FormBox>
        <BigInput
          type="text"
          placeholder="Todo Title"
          value={title}
          maxLength={50}
          onChange={(e) => setTitle(e.target.value)}
        />
        <CharCount>{title.length} / 50 characters</CharCount>

        <BigTextarea
          placeholder="Todo Description"
          value={description}
          maxLength={250}
          onChange={(e) => setDescription(e.target.value)}
        />
        <CharCount>{description.length} / 250 characters</CharCount>

        <BigButton onClick={addTodo}>ADD TODO</BigButton>
      </FormBox>

      {/* Search and filter bar */}
      <SearchBar>
        {/* Completed/Pending filter checkboxes */}
        <CheckboxGroup>
          <StatusLabel>
            Completed
            <input
              type="checkbox"
              checked={filterCompleted === true}
              onChange={(e) => {
                if (e.target.checked) fetchByCompleted(true);
                else clearFilter();
              }}
            />
          </StatusLabel>
          <StatusLabel>
            Pending
            <input
              type="checkbox"
              checked={filterCompleted === false}
              onChange={(e) => {
                if (e.target.checked) fetchByCompleted(false);
                else clearFilter();
              }}
            />
          </StatusLabel>
        </CheckboxGroup>

        {/* Date filters for created and updated date */}
        <DatePickerGroup>
          <StatusLabel>
            Created Date <FaCalendarAlt />
            <DatePicker
              selected={createdDateFilter}
              onChange={(date) => {
                setCreatedDateFilter(date);
                fetchByCreatedDate(date);
              }}
              showTimeSelect
              dateFormat="Pp"
              placeholderText="Pick date & time"
              isClearable
            />
          </StatusLabel>

          <StatusLabel>
            Updated Date <FaCalendarAlt />
            <DatePicker
              selected={updatedDateFilter}
              onChange={(date) => {
                setUpdatedDateFilter(date);
                fetchByUpdatedDate(date);
              }}
              showTimeSelect
              dateFormat="Pp"
              placeholderText="Pick date & time"
              isClearable
            />
          </StatusLabel>
        </DatePickerGroup>

        {/* Button to clear all filters */}
        <FilterButton onClick={clearFilter}>
          <FaTimes /> <FaFilter />
        </FilterButton>

        {/* Search input for filtering todos by title */}
        <SearchInput
          type="text"
          placeholder="Search Todos"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </SearchBar>

      {/* List of todos */}
      <List>
        <AnimatePresence>
          {paginatedTodos.map((todo) => (
            <ListItem
              key={todo.id}
              completed={todo.completed}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              {/* If editing, show edit form */}
              {editingTodo?.id === todo.id ? (
                <div>
                  {/* Edit title input */}
                  <BigInput
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  {/* Edit description textarea */}
                  <BigTextarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                  {/* Edit completed checkbox */}
                  <div style={{ margin: "10px 0" }}>
                    <label style={{ color: "#ccc" }}>
                      <input
                        type="checkbox"
                        checked={editCompleted}
                        onChange={(e) => setEditCompleted(e.target.checked)}
                      />{" "}
                      Completed
                    </label>
                  </div>
                  {/* Save and Cancel buttons */}
                  <ActionButton save onClick={() => updateTodo(todo.id)}>
                    Save
                  </ActionButton>
                  <ActionButton cancel onClick={() => setEditingTodo(null)}>
                    Cancel
                  </ActionButton>
                </div>
              ) : (
                <>
                  {/* Todo title and edit button */}
                  <TitleBox>
                    {todo.title}
                    <EditButton
                      onClick={() => {
                        setEditingTodo(todo);
                        setEditTitle(todo.title);
                        setEditDescription(todo.description);
                        setEditCompleted(todo.completed);
                      }}
                    >
                      Edit
                    </EditButton>
                    {/* Completed status display */}
                  <div>
                    <StatusLabel style={{ fontSize: "1rem", marginTop: "10px", color: "#55d9a2ff" }}>
                      Completed: <b>{todo.completed ? "Yes" : "No"}</b>
                    </StatusLabel>
                  </div>
                  </TitleBox>

                  {/* Todo description (if exists) */}
                  {todo.description && (
                    <DescriptionBox>{todo.description}</DescriptionBox>
                  )}        
                  {/* Created and updated date display */}
                  <DateRow>
                    <span style={{ color: "#0d94a0ff" }}>
                      Created:{" "}
                      {todo.createdDate
                        ? new Date(todo.createdDate).toLocaleString()
                        : "N/A"}{" "}
                      <FaCalendarAlt />
                    </span>
                   <span style={{ color: "#8e0ea4ff" }}>
                      Updated:{" "}
                      {todo.updatedDate
                        ? new Date(todo.updatedDate).toLocaleString()
                        : "N/A"}{" "}
                      <FaCalendarAlt />
                    </span>
                  </DateRow>
                  {/* Delete button */}
                  <DeleteButton onClick={() => deleteTodo(todo.id)}>
                    Delete Todo
                  </DeleteButton>
                </>
              )}
            </ListItem>
          ))}
        </AnimatePresence>
      </List>

      {/* Pagination controls for navigating pages */}
      <div
        style={{
          margin: "20px 0",
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span style={{ color: "#fff" }}>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </Container>
  );
}

// Export the TodoList component as default
export default TodoList;
