
import { Student, SectionAnalytics } from '../types';

// These are loaded from the CDN in index.html, so we declare them globally for TypeScript.
declare const window: any;

/**
 * Generates a PDF report card for a single student.
 * @param student The student object containing transcript data.
 * @param sectionName The name of the student's section.
 */
export const generateReportCardPDF = (student: Student, sectionName: string) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('University Transcript Report', 105, 20, { align: 'center' });
    doc.setLineWidth(0.5);
    doc.line(14, 25, 196, 25);


    // Student Info
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Student Name: ${student.name}`, 14, 40);
    doc.text(`Student ID: ${student.studentId}`, 14, 47);
    doc.text(`Major: ${student.major}`, 14, 54);
    doc.text(`Section: ${sectionName}`, 14, 61);

    // Courses Table
    const tableColumn = ["Course Code", "Course Name", "Credits", "Grade"];
    const tableRows = student.transcript.courses.map(course => [
        course.courseCode,
        course.courseName,
        course.credits,
        course.grade
    ]);

    doc.autoTable({
        startY: 75,
        head: [tableColumn],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [88, 80, 236] }, // Violet color
    });

    // GPA Summary
    const finalY = (doc as any).lastAutoTable.finalY || 100;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Cumulative GPA: ${student.transcript.cumulativeGPA.toFixed(2)}`, 14, finalY + 15);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(`Report generated on: ${new Date().toLocaleDateString()}`, 105, 285, { align: 'center' });

    doc.save(`Report-Card-${student.name.replace(/\s/g, '_')}.pdf`);
};


/**
 * Generates a PDF summary of section analytics.
 * @param analytics The analytics data object.
 * @param sectionName The name of the section.
 */
export const generateAnalyticsReportPDF = (analytics: SectionAnalytics, sectionName: string) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(`Analytics Summary`, 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(sectionName, 105, 28, { align: 'center' });
    doc.setLineWidth(0.5);
    doc.line(14, 35, 196, 35);


    // Key Metrics in a table for better alignment
    doc.autoTable({
        startY: 45,
        body: [
            [{ content: 'Key Metrics', styles: { fontStyle: 'bold', fontSize: 14, halign: 'center' } }],
            [`Average GPA: ${analytics.averageGpa.toFixed(2)}`],
            [`Total Students: ${analytics.topPerformers.length}`] // Assuming top performers list includes all for count
        ],
        theme: 'plain',
        columnStyles: { 0: { cellWidth: 182 } },
    });

    let finalY = (doc as any).lastAutoTable.finalY;

    // Grade Distribution
    const gradeDistColumn = ["Grade", "Count"];
    const gradeDistRows = analytics.gradeDistribution.map(g => [g.grade, g.count]);
    doc.autoTable({
        startY: finalY + 5,
        head: [gradeDistColumn],
        body: gradeDistRows,
        theme: 'striped',
        headStyles: { fillColor: [88, 80, 236] },
        didDrawPage: (data) => {
            // Add title for this table
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text("Grade Distribution", data.settings.margin.left, finalY + 0);
        }
    });

    finalY = (doc as any).lastAutoTable.finalY;

    // Top Performers
    const topPerformersColumn = ["Student Name", "Student ID", "Major", "GPA"];
    const topPerformersRows = analytics.topPerformers.map(s => [
        s.name,
        s.studentId,
        s.major,
        s.transcript.cumulativeGPA.toFixed(2)
    ]);
     doc.autoTable({
        startY: finalY + 15,
        head: [topPerformersColumn],
        body: topPerformersRows,
        theme: 'striped',
        headStyles: { fillColor: [88, 80, 236] },
        didDrawPage: (data) => {
            // Add title for this table
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text("Top Performing Students", data.settings.margin.left, finalY + 10);
        }
    });
    
    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(`Report generated on: ${new Date().toLocaleDateString()}`, 105, 285, { align: 'center' });

    doc.save(`Analytics-Summary-${sectionName.replace(/\s/g, '_')}.pdf`);
};
