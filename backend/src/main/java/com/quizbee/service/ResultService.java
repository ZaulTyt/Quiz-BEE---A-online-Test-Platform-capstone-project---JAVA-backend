package com.quizbee.service;

import com.quizbee.dto.SubmitAnswerRequest;
import com.quizbee.model.Question;
import com.quizbee.model.Result;
import com.quizbee.model.Test;
import com.quizbee.model.User;
import com.quizbee.repository.ResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
public class ResultService {

    @Autowired
    private ResultRepository resultRepository;

    @Autowired
    private TestService testService;

    @Autowired
    private UserService userService;

    public Result calculateAndSaveResult(String userId, String testId, SubmitAnswerRequest request) {
        // Check if already attempted
        if (resultRepository.existsByUserIdAndTestId(userId, testId)) {
            throw new RuntimeException("Test already attempted");
        }

        Test test = testService.getTestById(testId);
        User user = userService.findById(userId);
        Map<String, Integer> answers = request.getAnswers();

        int correctCount = 0;
        int attemptedCount = answers.size();

        // Calculate correct answers
        for (Question question : test.getQuestions()) {
            Integer userAnswer = answers.get(question.getId());
            if (userAnswer != null && userAnswer.equals(question.getCorrectAnswer())) {
                correctCount++;
            }
        }

        double score = (double) correctCount / test.getQuestions().size() * 100;

        // Create result
        Result result = new Result();
        result.setUserId(userId);
        result.setUserName(user.getName());
        result.setTestId(testId);
        result.setTestName(test.getName());
        result.setTotalQuestions(test.getQuestions().size());
        result.setAttemptedQuestions(attemptedCount);
        result.setCorrectAnswers(correctCount);
        result.setScore(score);
        result.setTimeSpent(request.getTimeSpent());

        Result savedResult = resultRepository.save(result);
        
        // Update test attempts
        testService.incrementAttempts(testId);
        
        // Update user stats
        userService.updateUserStats(userId, (int) score);

        return savedResult;
    }

    public List<Result> getUserResults(String userId) {
        return resultRepository.findByUserId(userId);
    }

    public List<Result> getAllResults() {
        return resultRepository.findAllByOrderByDateTakenDesc();
    }

    public boolean hasAttempted(String userId, String testId) {
        return resultRepository.existsByUserIdAndTestId(userId, testId);
    }
}