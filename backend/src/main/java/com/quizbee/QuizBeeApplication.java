package com.quizbee;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class QuizBeeApplication {
    public static void main(String[] args) {
        SpringApplication.run(QuizBeeApplication.class, args);
        System.out.println("Quiz Bee Backend Started on http://localhost:8080");
    }
}