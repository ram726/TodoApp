package com.ram.todo.todo;

import java.util.Date;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    List<Todo> findByCompleted(boolean completed);
    List<Todo> findByTitleContaining(String title);
    List<Todo> findByCreatedDate(Date createdDate);
    List<Todo> findByUpdatedDate(Date updatedDate);
    List<Todo> findByDescriptionContaining(String description);
    

}
