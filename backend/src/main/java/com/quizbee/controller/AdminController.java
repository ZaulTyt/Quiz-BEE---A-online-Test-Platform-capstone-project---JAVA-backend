package com.quizbee.controller;

import com.itextpdf.text.DocumentException;
import com.quizbee.dto.QuestionRequest;
import com.quizbee.dto.TestRequest;
import com.quizbee.model.Result;
import com.quizbee.model.Test;
import com.quizbee.service.LeaderboardService;
import com.quizbee.service.ResultService;
import com.quizbee.service.TestService;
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

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:5500")
public class AdminController {

    @Autowired
    private TestService testService;

    @Autowired
    private ResultService resultService;

    @Autowired
    private LeaderboardService leaderboardService;

    @Autowired
    private PdfGeneratorUtil pdfGeneratorUtil;

    // Test Management
    @GetMapping("/tests")
    public List<Test> getAllTests() {
        return testService.getAllTests();
    }

    @PostMapping("/tests")
    public Test createTest(@Valid @RequestBody TestRequest request, 
                           @AuthenticationPrincipal UserDetails userDetails) {
        return testService.createTest(request, userDetails.getUsername());
    }

    @PutMapping("/tests/{testId}")
    public Test updateTest(@PathVariable String testId, @Valid @RequestBody TestRequest request) {
        return testService.updateTest(testId, request);
    }

    @DeleteMapping("/tests/{testId}")
    public void deleteTest(@PathVariable String testId) {
        testService.deleteTest(testId);
    }

    // Question Management
    @PostMapping("/tests/{testId}/questions")
    public Test addQuestion(@PathVariable String testId, @Valid @RequestBody QuestionRequest request) {
        return testService.addQuestion(testId, request);
    }

    @PutMapping("/questions/{questionId}")
    public Test updateQuestion(@RequestParam String testId, @PathVariable String questionId, 
                               @Valid @RequestBody QuestionRequest request) {
        return testService.updateQuestion(testId, questionId, request);
    }

    @DeleteMapping("/questions/{questionId}")
    public Test deleteQuestion(@RequestParam String testId, @PathVariable String questionId) {
        return testService.deleteQuestion(testId, questionId);
    }

    // Results Management
    @GetMapping("/results")
    public List<Result> getAllResults() {
        return resultService.getAllResults();
    }

    @GetMapping("/results/export/pdf")
    public void exportResultsToPdf(HttpServletResponse response) throws IOException, DocumentException {
        List<Result> results = resultService.getAllResults();
        byte[] pdfBytes = pdfGeneratorUtil.generateResultsReport(results);
        
        response.setContentType(MediaType.APPLICATION_PDF_VALUE);
        response.setHeader(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=quiz_results.pdf");
        response.getOutputStream().write(pdfBytes);
    }

    // Leaderboard
    @GetMapping("/leaderboard")
    public List<?> getLeaderboard() {
        return leaderboardService.getGlobalLeaderboard();
    }
}