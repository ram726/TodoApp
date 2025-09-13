package com.ram.todo.todo;

import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY )
    private Long id;
    private String title;
    private String description; 
    private boolean completed;
    private Date createdDate;
    private Date updatedDate;

    public Todo(boolean completed, Date createdDate, String description, Long id, String title, Date updatedDate) {
        this.completed = completed;
        this.createdDate = createdDate;
        this.description = description;
        this.id = id;
        this.title = title;
        this.updatedDate = updatedDate;
    }


    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public boolean isCompleted() {
        return completed;
    }
    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
    public Date getCreatedDate() {
        return createdDate;
    }
    public void setCreatedDate(Date createdDate) {
        this.createdDate = createdDate;
    }
    public Date getUpdatedDate() {
        return updatedDate;
    }
    public void setUpdatedDate(Date updatedDate) {
        this.updatedDate = updatedDate;
    }
    public Todo(Long id, String title, boolean completed, Date createdDate, Date updatedDate) {
        this.id = id;
        this.title = title;
        this.completed = completed;
        this.createdDate = createdDate;
        this.updatedDate = updatedDate;
    }

        public Todo( String title, boolean completed, Date createdDate, Date updatedDate) {
      
        this.title = title;
        this.completed = completed;
        this.createdDate = createdDate;
        this.updatedDate = updatedDate;
    }
        public Todo() {
        }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    
    


}
