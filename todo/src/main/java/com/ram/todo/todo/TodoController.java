package com.ram.todo.todo;

import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173") // Allow requests from React app
public class TodoController {

    @Autowired
    private TodoService todoService;

 @GetMapping
public ResponseEntity<?> getAllTodos() {
    List<Todo> todos = todoService.getAllTodos();
    if (todos == null || todos.isEmpty()) {
        return ResponseEntity.ok("No todos found. Please add a new todo!");
    }
    return ResponseEntity.ok(todos);
}

    @GetMapping("/{id}")
    public ResponseEntity<?> getTodoById(@PathVariable Long id) {
        try {
            Todo todo = todoService.getTodoById(id);
            if (todo == null) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(todo);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PostMapping
    public ResponseEntity<?> createTodo(@RequestBody Todo todo) {
        try {
            Todo created = todoService.createTodo(todo);
            return ResponseEntity.ok(created);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTodo(@PathVariable Long id, @RequestBody Todo todo) {
        try {
            Todo updated = todoService.updateTodo(id, todo);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTodo(@PathVariable Long id) {
        try {
            todoService.deleteTodo(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    //get todo by title or description
    @GetMapping("/search/titleOrDescription")
    public ResponseEntity<?> getTodosByTitleOrDescription(@RequestParam String query) {
        try {
            List<Todo> todos = todoService.getTodosByTitleOrDescription(query);
            return ResponseEntity.ok(todos);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @GetMapping("/search/completed")
    public ResponseEntity<List<Todo>> getTodosByCompletedStatus(@RequestParam boolean completed) {
        return ResponseEntity.ok(todoService.getTodosByCompletedStatus(completed));
    }

    @GetMapping("/search/createdDate")
    public ResponseEntity<?> getTodosByCreatedDate(@RequestParam Date createdDate) {
        try {
            List<Todo> todos = todoService.getTodosByCreatedDate(createdDate);
            return ResponseEntity.ok(todos);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @GetMapping("/search/updatedDate")
    public ResponseEntity<?> getTodosByUpdatedDate(@RequestParam Date updatedDate) {
        try {
            List<Todo> todos = todoService.getTodosByUpdatedDate(updatedDate);
            return ResponseEntity.ok(todos);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
    //pending todo list api
    @GetMapping("/pending")
    public ResponseEntity<List<Todo>> getPendingTodos() {
        return ResponseEntity.ok(todoService.getPendingTodos());
    }
}
