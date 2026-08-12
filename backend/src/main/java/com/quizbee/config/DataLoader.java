package com.quizbee.config;

import com.quizbee.model.*;
import com.quizbee.repository.TestRepository;
import com.quizbee.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.Arrays;
import java.util.UUID;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create default admin
        if (!userRepository.existsByEmail("admin@quizbee.com")) {
            User admin = new User();
            admin.setName("Super Admin");
            admin.setEmail("admin@quizbee.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("Admin user created");
        }

        // Create default user
        if (!userRepository.existsByEmail("user@quizbee.com")) {
            User user = new User();
            user.setName("Demo User");
            user.setEmail("user@quizbee.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole("USER");
            userRepository.save(user);
            System.out.println("Demo user created");
        }

        // Create sample tests
        if (testRepository.count() == 0) {
            // Test 1: Java Programming Basics
            Test test1 = new Test();
            test1.setName("Java Programming Basics");
            test1.setDescription("Test your knowledge of Java programming fundamentals");
            test1.setTimeLimit(30);
            test1.setCreatedBy("admin@quizbee.com");
            
            Question q1 = new Question();
            q1.setId(UUID.randomUUID().toString());
            q1.setQuestionText("What is the size of int variable in Java?");
            q1.setOptions(new String[]{"16 bits", "32 bits", "64 bits", "Depends on platform"});
            q1.setCorrectAnswer(1);
            
            Question q2 = new Question();
            q2.setId(UUID.randomUUID().toString());
            q2.setQuestionText("Which of these is not a Java keyword?");
            q2.setOptions(new String[]{"static", "Boolean", "void", "private"});
            q2.setCorrectAnswer(1);
            
            Question q3 = new Question();
            q3.setId(UUID.randomUUID().toString());
            q3.setQuestionText("What does JVM stand for?");
            q3.setOptions(new String[]{"Java Variable Machine", "Java Virtual Machine", "Java Visual Machine", "None of the above"});
            q3.setCorrectAnswer(1);
            
            test1.setQuestions(Arrays.asList(q1, q2, q3));
            testRepository.save(test1);
            
            // Test 2: Web Development
            Test test2 = new Test();
            test2.setName("Web Development Fundamentals");
            test2.setDescription("Test your knowledge of HTML, CSS, and JavaScript");
            test2.setTimeLimit(45);
            test2.setCreatedBy("admin@quizbee.com");
            
            Question q4 = new Question();
            q4.setId(UUID.randomUUID().toString());
            q4.setQuestionText("What does HTML stand for?");
            q4.setOptions(new String[]{"Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"});
            q4.setCorrectAnswer(0);
            
            Question q5 = new Question();
            q5.setId(UUID.randomUUID().toString());
            q5.setQuestionText("Which CSS property is used to change the text color?");
            q5.setOptions(new String[]{"text-color", "font-color", "color", "text-style"});
            q5.setCorrectAnswer(2);
            
            Question q6 = new Question();
            q6.setId(UUID.randomUUID().toString());
            q6.setQuestionText("Which JavaScript keyword is used to declare a variable?");
            q6.setOptions(new String[]{"var", "let", "const", "All of the above"});
            q6.setCorrectAnswer(3);
            
            test2.setQuestions(Arrays.asList(q4, q5, q6));
            testRepository.save(test2);
            
            System.out.println("Sample tests created");
        }
    }
}