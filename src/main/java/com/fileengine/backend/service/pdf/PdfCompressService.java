package com.fileengine.backend.service.pdf;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;

@Service
public class PdfCompressService {

    public byte[] compress(InputStream inputStream) throws IOException {

        try (PDDocument document = PDDocument.load(inputStream)) {

            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

            // PDFBox 2.x automatically applies compression
            document.save(outputStream);

            return outputStream.toByteArray();
        }
    }
}
