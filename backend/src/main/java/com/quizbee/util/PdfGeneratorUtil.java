package com.quizbee.util;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import com.quizbee.model.Result;
import org.springframework.stereotype.Component;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Component
public class PdfGeneratorUtil {

    public byte[] generateResultsReport(List<Result> results) throws DocumentException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4.rotate());
        PdfWriter.getInstance(document, out);
        
        document.open();
        
        // Title
        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
        Paragraph title = new Paragraph("Quiz Bee - All Results Report", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);
        document.add(new Paragraph(" "));
        
        // Date
        Font dateFont = FontFactory.getFont(FontFactory.HELVETICA, 10);
        Paragraph date = new Paragraph("Generated on: " + new java.util.Date(), dateFont);
        document.add(date);
        document.add(new Paragraph(" "));
        
        // Table
        PdfPTable table = new PdfPTable(8);
        table.setWidthPercentage(100);
        
        // Headers
        String[] headers = {"User", "Test Name", "Total Qs", "Attempted", "Correct", "Score %", "Time Spent", "Date"};
        for (String header : headers) {
            PdfPCell cell = new PdfPCell(new Phrase(header, FontFactory.getFont(FontFactory.HELVETICA_BOLD)));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            table.addCell(cell);
        }
        
        // Data
        for (Result result : results) {
            table.addCell(result.getUserName());
            table.addCell(result.getTestName());
            table.addCell(String.valueOf(result.getTotalQuestions()));
            table.addCell(String.valueOf(result.getAttemptedQuestions()));
            table.addCell(String.valueOf(result.getCorrectAnswers()));
            table.addCell(String.format("%.1f%%", result.getScore()));
            table.addCell(result.getTimeSpent() / 60 + " min " + result.getTimeSpent() % 60 + " sec");
            table.addCell(result.getDateTaken().toString());
        }
        
        document.add(table);
        document.close();
        
        return out.toByteArray();
    }

    public byte[] generateUserResultsReport(List<Result> results, String userName) throws DocumentException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);
        
        document.open();
        
        // Title
        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
        Paragraph title = new Paragraph("Quiz Bee - My Results", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);
        document.add(new Paragraph(" "));
        
        // User info
        Font userFont = FontFactory.getFont(FontFactory.HELVETICA, 12);
        document.add(new Paragraph("User: " + userName, userFont));
        document.add(new Paragraph("Generated on: " + new java.util.Date(), userFont));
        document.add(new Paragraph(" "));
        
        // Results table
        PdfPTable table = new PdfPTable(6);
        table.setWidthPercentage(100);
        
        String[] headers = {"Test Name", "Total Qs", "Correct", "Score %", "Time Spent", "Date"};
        for (String header : headers) {
            PdfPCell cell = new PdfPCell(new Phrase(header, FontFactory.getFont(FontFactory.HELVETICA_BOLD)));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            table.addCell(cell);
        }
        
        for (Result result : results) {
            table.addCell(result.getTestName());
            table.addCell(String.valueOf(result.getTotalQuestions()));
            table.addCell(String.valueOf(result.getCorrectAnswers()));
            table.addCell(String.format("%.1f%%", result.getScore()));
            table.addCell(result.getTimeSpent() / 60 + " min");
            table.addCell(result.getDateTaken().toString());
        }
        
        document.add(table);
        document.close();
        
        return out.toByteArray();
    }
}