package com.quizbee.dto;

import java.util.Map;

public class SubmitAnswerRequest {
    private Map<String, Integer> answers; // questionId -> selectedOption (0-3)
    private int timeSpent;

    public Map<String, Integer> getAnswers() { return answers; }
    public void setAnswers(Map<String, Integer> answers) { this.answers = answers; }
    public int getTimeSpent() { return timeSpent; }
    public void setTimeSpent(int timeSpent) { this.timeSpent = timeSpent; }
}