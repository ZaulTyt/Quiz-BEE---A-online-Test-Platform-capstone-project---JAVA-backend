package com.quizbee.service;

import com.quizbee.dto.QuestionRequest;
import com.quizbee.dto.TestRequest;
import com.quizbee.model.Question;
import com.quizbee.model.Test;
import com.quizbee.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    public List<Test> getAllTests() {
        return testRepository.findAllByOrderByCreatedAtDesc();
    }

    public Test getTestById(String id) {
        return testRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Test not found"));
    }

    public Test createTest(TestRequest request, String createdBy) {
        Test test = new Test();
        test.setName(request.getName());
        test.setDescription(request.getDescription());
        test.setTimeLimit(request.getTimeLimit());
        test.setCreatedBy(createdBy);
        return testRepository.save(test);
    }

    public Test updateTest(String id, TestRequest request) {
        Test test = getTestById(id);
        test.setName(request.getName());
        test.setDescription(request.getDescription());
        test.setTimeLimit(request.getTimeLimit());
        return testRepository.save(test);
    }

    public void deleteTest(String id) {
        testRepository.deleteById(id);
    }

    public Test addQuestion(String testId, QuestionRequest request) {
        Test test = getTestById(testId);
        
        Question question = new Question();
        question.setId(UUID.randomUUID().toString());
        question.setQuestionText(request.getQuestionText());
        question.setOptions(request.getOptions());
        question.setCorrectAnswer(request.getCorrectAnswer());
        
        test.getQuestions().add(question);
        return testRepository.save(test);
    }

    public Test updateQuestion(String testId, String questionId, QuestionRequest request) {
        Test test = getTestById(testId);
        
        for (Question q : test.getQuestions()) {
            if (q.getId().equals(questionId)) {
                q.setQuestionText(request.getQuestionText());
                q.setOptions(request.getOptions());
                q.setCorrectAnswer(request.getCorrectAnswer());
                break;
            }
        }
        
        return testRepository.save(test);
    }

    public Test deleteQuestion(String testId, String questionId) {
        Test test = getTestById(testId);
        test.getQuestions().removeIf(q -> q.getId().equals(questionId));
        return testRepository.save(test);
    }

    public void incrementAttempts(String testId) {
        Test test = getTestById(testId);
        test.setTotalAttempts(test.getTotalAttempts() + 1);
        testRepository.save(test);
    }
}