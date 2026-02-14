package com.fileengine.backend.service.pdf;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;

@Service
public class PdfResizeService {

    public byte[] resize(InputStream inputStream, PDRectangle targetSize) throws IOException {

        try (PDDocument document = PDDocument.load(inputStream)) {

            for (PDPage page : document.getPages()) {
                page.setMediaBox(targetSize);
                page.setCropBox(targetSize);
            }

            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            document.save(outputStream);

            return outputStream.toByteArray();
        }
    }
}
