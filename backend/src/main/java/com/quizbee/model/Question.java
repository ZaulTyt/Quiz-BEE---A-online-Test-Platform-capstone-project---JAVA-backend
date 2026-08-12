package com.quizbee.model;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class Question {
    private String id;
    @NotNull(message = "Question text is required")
    private String questionText;
    @Size(min = 4, max = 4, message = "Exactly 4 options required")
    private String[] options;
    @NotNull(message = "Correct answer is required")
    private int correctAnswer; // 0-3 index

    public Question() {}

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }
    public String[] getOptions() { return options; }
    public void setOptions(String[] options) { this.options = options; }
    public int getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(int correctAnswer) { this.correctAnswer = correctAnswer; }
}