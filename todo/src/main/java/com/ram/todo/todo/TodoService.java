package com.ram.todo.todo;

import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class TodoService {

    @Autowired
    private TodoRepository todoRepository;

    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    
    public Todo getTodoById(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Todo ID must be a positive number.");
        }
        return todoRepository.findById(id).orElse(null);
    }

    public Todo createTodo(Todo todo) {
        if (todo == null) {
            throw new IllegalArgumentException("Todo object cannot be null.");
        }
        if (!StringUtils.hasText(todo.getTitle())) {
            throw new IllegalArgumentException("Todo title cannot be empty.");
        }
        todo.setCreatedDate(new Date()); // Set system date/time
        return todoRepository.save(todo);
    }

    public Todo updateTodo(Long id, Todo todo) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Todo ID must be a positive number.");
        }
        if (todo == null) {
            throw new IllegalArgumentException("Todo object cannot be null.");
        }
        if (!todoRepository.existsById(id)) {
            throw new IllegalArgumentException("Todo with given ID does not exist.");
        }
        if (!StringUtils.hasText(todo.getTitle())) {
            throw new IllegalArgumentException("Todo title cannot be empty.");
        }
        todo.setId(id);
        todo.setUpdatedDate(new Date()); // Set system date/time
        return todoRepository.save(todo);
    }

    public void deleteTodo(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Todo ID must be a positive number.");
        }
        if (!todoRepository.existsById(id)) {
            throw new IllegalArgumentException("Todo with given ID does not exist.");
        }
        todoRepository.deleteById(id);
    }

    //get to do by completed status
    public List<Todo> getTodosByCompletedStatus(boolean completed) {
        return todoRepository.findByCompleted(completed);
    }

    //get todo by title or description
    public List<Todo> getTodosByTitleOrDescription(String query) {
        if (!StringUtils.hasText(query)) {
            throw new IllegalArgumentException("Search query cannot be empty.");
        }
        List<Todo> titleResults = todoRepository.findByTitleContaining(query);
        if (titleResults != null && !titleResults.isEmpty()) {
            return titleResults;
        }
        return todoRepository.findByDescriptionContaining(query);
    }

    //get to do by created date
    public List<Todo> getTodosByCreatedDate(Date createdDate) {
        if (createdDate == null) {
            throw new IllegalArgumentException("Created date cannot be null.");
        }
        return todoRepository.findByCreatedDate(createdDate);
    }

    //get to do by updated date
    public List<Todo> getTodosByUpdatedDate(Date updatedDate) {
        if (updatedDate == null) {
            throw new IllegalArgumentException("Updated date cannot be null.");
        }
        return todoRepository.findByUpdatedDate(updatedDate);
    }

    //get pending to do list
    public List<Todo> getPendingTodos() {
        return todoRepository.findByCompleted(false);
    }


}