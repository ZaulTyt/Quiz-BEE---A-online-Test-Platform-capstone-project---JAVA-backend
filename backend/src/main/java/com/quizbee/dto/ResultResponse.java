package com.quizbee.dto;

import com.quizbee.model.Result;
import java.util.Date;

public class ResultResponse {
    private String id;
    private String testId;
    private String testName;
    private int totalQuestions;
    private int attemptedQuestions;
    private int correctAnswers;
    private double score;
    private int timeSpent;
    private Date dateTaken;

    public ResultResponse(Result result) {
        this.id = result.getId();
        this.testId = result.getTestId();
        this.testName = result.getTestName();
        this.totalQuestions = result.getTotalQuestions();
        this.attemptedQuestions = result.getAttemptedQuestions();
        this.correctAnswers = result.getCorrectAnswers();
        this.score = result.getScore();
        this.timeSpent = result.getTimeSpent();
        this.dateTaken = result.getDateTaken();
    }

    // Getters
    public String getId() { return id; }
    public String getTestId() { return testId; }
    public String getTestName() { return testName; }
    public int getTotalQuestions() { return totalQuestions; }
    public int getAttemptedQuestions() { return attemptedQuestions; }
    public int getCorrectAnswers() { return correctAnswers; }
    public double getScore() { return score; }
    public int getTimeSpent() { return timeSpent; }
    public Date getDateTaken() { return dateTaken; }
}