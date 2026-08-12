package com.quizbee.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class QuestionRequest {
    @NotNull(message = "Question text is required")
    private String questionText;

    @Size(min = 4, max = 4, message = "Exactly 4 options required")
    private String[] options;

    @NotNull(message = "Correct answer is required")
    private Integer correctAnswer;

    // Getters and Setters
    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }
    public String[] getOptions() { return options; }
    public void setOptions(String[] options) { this.options = options; }
    public Integer getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(Integer correctAnswer) { this.correctAnswer = correctAnswer; }
}