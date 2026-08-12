package com.quizbee.dto;

public class LeaderboardEntryDTO {
    private int rank;
    private String userId;
    private String userName;
    private int testsAttempted;
    private double averageScore;
    private int totalScore;

    public LeaderboardEntryDTO(int rank, String userId, String userName, 
                                int testsAttempted, double averageScore, int totalScore) {
        this.rank = rank;
        this.userId = userId;
        this.userName = userName;
        this.testsAttempted = testsAttempted;
        this.averageScore = averageScore;
        this.totalScore = totalScore;
    }

    // Getters and Setters
    public int getRank() { return rank; }
    public void setRank(int rank) { this.rank = rank; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    public int getTestsAttempted() { return testsAttempted; }
    public void setTestsAttempted(int testsAttempted) { this.testsAttempted = testsAttempted; }
    public double getAverageScore() { return averageScore; }
    public void setAverageScore(double averageScore) { this.averageScore = averageScore; }
    public int getTotalScore() { return totalScore; }
    public void setTotalScore(int totalScore) { this.totalScore = totalScore; }
}