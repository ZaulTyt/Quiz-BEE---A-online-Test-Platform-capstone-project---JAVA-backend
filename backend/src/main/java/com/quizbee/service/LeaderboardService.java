package com.quizbee.service;

import com.quizbee.dto.LeaderboardEntryDTO;
import com.quizbee.model.User;
import com.quizbee.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LeaderboardService {

    @Autowired
    private UserRepository userRepository;

    public List<LeaderboardEntryDTO> getGlobalLeaderboard() {
        List<User> users = userRepository.findAll();
        
        List<LeaderboardEntryDTO> leaderboard = new ArrayList<>();
        
        for (User user : users) {
            double avgScore = user.getTestsAttempted() > 0 ? 
                (double) user.getTotalScore() / user.getTestsAttempted() : 0;
            
            leaderboard.add(new LeaderboardEntryDTO(
                0, // rank will be set after sorting
                user.getId(),
                user.getName(),
                user.getTestsAttempted(),
                avgScore,
                user.getTotalScore()
            ));
        }
        
        // Sort by average score descending
        leaderboard.sort((a, b) -> Double.compare(b.getAverageScore(), a.getAverageScore()));
        
        // Assign ranks
        for (int i = 0; i < leaderboard.size(); i++) {
            leaderboard.get(i).setRank(i + 1);
        }
        
        return leaderboard;
    }

    public List<LeaderboardEntryDTO> getTopUsers(int limit) {
        return getGlobalLeaderboard().stream()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public int getUserRank(String userId) {
        List<LeaderboardEntryDTO> leaderboard = getGlobalLeaderboard();
        for (LeaderboardEntryDTO entry : leaderboard) {
            if (entry.getUserId().equals(userId)) {
                return entry.getRank();
            }
        }
        return -1;
    }

    public List<LeaderboardEntryDTO> getUsersAroundRank(String userId, int range) {
        int userRank = getUserRank(userId);
        if (userRank == -1) return new ArrayList<>();
        
        List<LeaderboardEntryDTO> leaderboard = getGlobalLeaderboard();
        int start = Math.max(0, userRank - range - 1);
        int end = Math.min(leaderboard.size(), userRank + range);
        
        return leaderboard.subList(start, end);
    }
}