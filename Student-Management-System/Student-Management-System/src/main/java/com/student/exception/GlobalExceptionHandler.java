package com.student.exception;

//File: GlobalExceptionHandler.java


import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@ControllerAdvice
public class GlobalExceptionHandler {
 private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

 @ExceptionHandler(Exception.class)
 public ResponseEntity<String> handleAll(Exception ex) {
     log.error("Server Exception: {}", ex.getMessage(), ex);
     return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                          .body("Internal Server Error: " + ex.getMessage());
 }
}
