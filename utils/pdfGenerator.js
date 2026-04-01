const PDFDocument = require('pdfkit');

/**
 * Generates a PDF for an internship agreement (Convention de Stage)
 * @param {Object} agreement - The agreement object populated with application, student, and offer details
 * @param {Stream} res - Express response stream
 */
exports.generateConventionPDF = (agreement, res) => {
    const doc = new PDFDocument({ margin: 50 });

    // Pipe the document to the response IMMEDIATELY
    doc.pipe(res);

    // Header
    doc.fontSize(20).text('Internship Agreement', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
    doc.moveDown();

    // Student Information
    doc.fontSize(14).text('Student Information', { underline: true });
    doc.fontSize(12).text(`Full Name: ${agreement.application.student.fullname || 'N/A'}`);
    doc.fontSize(12).text(`Email: ${agreement.application.student.email || 'N/A'}`);
    doc.moveDown();

    // Company Information
    doc.fontSize(14).text('Company Information', { underline: true });
    doc.fontSize(12).text(`Company: ${agreement.application.offre.company.fullname || 'N/A'}`);
    doc.moveDown();

    // Internship Details
    doc.fontSize(14).text('Internship Details', { underline: true });
    doc.fontSize(12).text(`Position Title: ${agreement.application.offre.title || 'N/A'}`);
    doc.fontSize(12).text(`Start Date: ${new Date(agreement.startDate).toLocaleDateString()}`);
    doc.fontSize(12).text(`End Date: ${new Date(agreement.endDate).toLocaleDateString()}`);
    doc.moveDown();

    // Validation Status
    doc.fontSize(14).text('Validation Status', { underline: true });
    doc.fontSize(12).text(`Validated by Administration: ${agreement.validated ? 'YES' : 'NO'}`);
    doc.moveDown();

    // Check if we need a new page for signatures (if near bottom)
    if (doc.y > 600) {
        doc.addPage();
    }

    // Signature Section
    doc.moveDown(3);
    const startY = doc.y;
    const colWidth = 160;

    // Student Signature
    doc.fontSize(10).text('Student Signature', 50, startY);
    doc.moveTo(50, startY + 40).lineTo(50 + colWidth, startY + 40).stroke();
    doc.fontSize(8).text('(Sign and Date)', 50, startY + 45);

    // Company Signature
    doc.fontSize(10).text('Company Signature', 220, startY);
    doc.moveTo(220, startY + 40).lineTo(220 + colWidth, startY + 40).stroke();
    doc.fontSize(8).text('(Stamp, Sign and Date)', 220, startY + 45);

    // Administration Signature
    doc.fontSize(10).text('Administration Signature', 390, startY);
    doc.moveTo(390, startY + 40).lineTo(390 + colWidth, startY + 40).stroke();
    doc.fontSize(8).text('(Official Seal, Sign and Date)', 390, startY + 45);

    // Finalize the PDF
    doc.end();
};
