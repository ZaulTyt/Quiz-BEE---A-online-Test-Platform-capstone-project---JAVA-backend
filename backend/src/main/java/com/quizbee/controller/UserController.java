package com.quizbee.controller;

import com.itextpdf.text.DocumentException;
import com.quizbee.dto.ResultResponse;
import com.quizbee.dto.SubmitAnswerRequest;
import com.quizbee.model.Result;
import com.quizbee.model.Test;
import com.quizbee.service.LeaderboardService;
import com.quizbee.service.ResultService;
import com.quizbee.service.TestService;
import com.quizbee.service.UserService;
import com.quizbee.util.PdfGeneratorUtil;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/user")
@PreAuthorize("hasRole('USER')")
@CrossOrigin(origins = "http://localhost:5500")
public class UserController {

    @Autowired
    private TestService testService;

    @Autowired
    private ResultService resultService;

    @Autowired
    private UserService userService;

    @Autowired
    private LeaderboardService leaderboardService;

    @Autowired
    private PdfGeneratorUtil pdfGeneratorUtil;

    @GetMapping("/tests")
    public List<Test> getAvailableTests() {
        return testService.getAllTests();
    }

    @GetMapping("/tests/{testId}")
    public Test getTest(@PathVariable String testId) {
        return testService.getTestById(testId);
    }

    @PostMapping("/tests/{testId}/submit")
    public Result submitTest(@PathVariable String testId, 
                             @Valid @RequestBody SubmitAnswerRequest request,
                             @AuthenticationPrincipal UserDetails userDetails) {
        String userEmail = userDetails.getUsername();
        com.quizbee.model.User user = userService.findByEmail(userEmail);
        return resultService.calculateAndSaveResult(user.getId(), testId, request);
    }

    @GetMapping("/results")
    public List<ResultResponse> getUserResults(@AuthenticationPrincipal UserDetails userDetails) {
        String userEmail = userDetails.getUsername();
        com.quizbee.model.User user = userService.findByEmail(userEmail);
        return resultService.getUserResults(user.getId()).stream()
                .map(ResultResponse::new)
                .collect(Collectors.toList());
    }

    @GetMapping("/results/export/pdf")
    public void exportUserResultsToPdf(HttpServletResponse response,
                                        @AuthenticationPrincipal UserDetails userDetails) throws IOException, DocumentException {
        String userEmail = userDetails.getUsername();
        com.quizbee.model.User user = userService.findByEmail(userEmail);
        List<Result> results = resultService.getUserResults(user.getId());
        byte[] pdfBytes = pdfGeneratorUtil.generateUserResultsReport(results, user.getName());
        
        response.setContentType(MediaType.APPLICATION_PDF_VALUE);
        response.setHeader(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=my_quiz_results.pdf");
        response.getOutputStream().write(pdfBytes);
    }

    @GetMapping("/leaderboard/position")
    public int getUserRank(@AuthenticationPrincipal UserDetails userDetails) {
        String userEmail = userDetails.getUsername();
        com.quizbee.model.User user = userService.findByEmail(userEmail);
        return leaderboardService.getUserRank(user.getId());
    }

    @GetMapping("/leaderboard/top/{limit}")
    public List<?> getTopUsers(@PathVariable int limit) {
        return leaderboardService.getTopUsers(limit);
    }
}