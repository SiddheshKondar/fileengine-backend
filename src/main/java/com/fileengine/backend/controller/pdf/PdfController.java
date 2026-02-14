package com.fileengine.backend.controller.pdf;

import com.fileengine.backend.service.pdf.PdfCompressService;
import com.fileengine.backend.service.pdf.PdfResizeService;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;


@RestController
@RequestMapping("/api/pdf")
public class PdfController {

    private final PdfResizeService pdfResizeService;
    private final PdfCompressService pdfCompressService;


    public PdfController(PdfResizeService pdfResizeService,
                         PdfCompressService pdfCompressService) {
        this.pdfResizeService = pdfResizeService;
        this.pdfCompressService = pdfCompressService;
    }

    @PostMapping("/resize")
    public ResponseEntity<byte[]> resizePdf(
            @RequestParam("file") MultipartFile file,
            @RequestParam("size") String size
    ) throws IOException {

        System.out.println("File: " + file.getOriginalFilename());
        System.out.println("Size: " + size);

        PDRectangle targetSize = getPageSize(size);

        byte[] resizedPdf = pdfResizeService.resize(
                file.getInputStream(),
                targetSize
        );

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"resized_" + file.getOriginalFilename() + "\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(resizedPdf);
    }

    @PostMapping("/compress")
    public ResponseEntity<byte[]> compressPdf(
            @RequestParam("file") MultipartFile file
    ) throws IOException {

        byte[] compressedPdf = pdfCompressService.compress(
                file.getInputStream()
        );

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"compressed_" + file.getOriginalFilename() + "\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(compressedPdf);
    }

    private PDRectangle getPageSize(String size) {
        return switch (size.toUpperCase()) {
            case "A5" -> PDRectangle.A5;
            case "A4" -> PDRectangle.A4;
            default -> PDRectangle.A4;
        };
    }
}
