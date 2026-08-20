import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { EvaluatedScheme, Language, UserProfile } from '../types';
import { getLocalizedScheme } from './schemeTranslator';
import { UI_TRANSLATIONS } from './translations';

export interface GeneratePdfOptions {
  profile: UserProfile;
  results: EvaluatedScheme[];
  language: Language;
  aiAnalysis?: string;
}

export function generateEligibilityReportPdf({
  profile,
  results,
  language,
  aiAnalysis,
}: GeneratePdfOptions): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;

  // Colors
  const primaryNavy = [15, 23, 42]; // #0f172a
  const saffronOrange = [234, 88, 12]; // #ea580c
  const emeraldGreen = [5, 150, 105]; // #059669
  const slateGray = [100, 116, 139]; // #64748b
  const lightBg = [248, 250, 252]; // #f8fafc

  let currentY = margin;

  // 1. Top Accent Bar (Saffron & Green Indian Tri-color spirit)
  doc.setFillColor(saffronOrange[0], saffronOrange[1], saffronOrange[2]);
  doc.rect(margin, currentY, contentWidth / 2, 4, 'F');
  doc.setFillColor(emeraldGreen[0], emeraldGreen[1], emeraldGreen[2]);
  doc.rect(margin + contentWidth / 2, currentY, contentWidth / 2, 4, 'F');
  currentY += 14;

  // 2. Header Banner
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text('Scheme Finder — Citizen Welfare Assessment Report', margin, currentY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  doc.text(`Generated: ${dateStr}`, pageWidth - margin, currentY, { align: 'right' });
  currentY += 14;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(saffronOrange[0], saffronOrange[1], saffronOrange[2]);
  doc.text('Citizen Welfare Scheme Eligibility & Advisory Report', margin, currentY);
  currentY += 12;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.text(
    'Official rules-based evaluation & grounded AI recommendations for Indian citizens.',
    margin,
    currentY
  );
  currentY += 16;

  // Horizontal separator
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(1);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 14;

  // 3. User Profile Summary Box
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(margin, currentY, contentWidth, 76, 6, 6, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, currentY, contentWidth, 76, 6, 6, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text('CITIZEN BENEFICIARY PROFILE', margin + 12, currentY + 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);

  const col1X = margin + 12;
  const col2X = margin + 180;
  const col3X = margin + 350;
  const row1Y = currentY + 30;
  const row2Y = currentY + 46;
  const row3Y = currentY + 62;

  // Col 1
  doc.text(`State: ${profile.state || 'All India'}`, col1X, row1Y);
  doc.text(`District: ${profile.district || 'Not specified'}`, col1X, row2Y);
  doc.text(`Area Type: ${profile.areaType === 'rural' ? 'Rural (Gram Panchayat)' : 'Urban (City/Municipality)'}`, col1X, row3Y);

  // Col 2
  doc.text(`Age: ${profile.age ? `${profile.age} Years` : 'Not specified'} | Gender: ${profile.gender ? profile.gender.toUpperCase() : 'Any'}`, col2X, row1Y);
  doc.text(`Annual Income: Rs. ${profile.annualFamilyIncome ? profile.annualFamilyIncome.toLocaleString('en-IN') : '0'}`, col2X, row2Y);
  doc.text(`Social Category: ${profile.socialCategory || 'General'}`, col2X, row3Y);

  // Col 3
  const occLabel = (profile.occupation || 'General').replace(/_/g, ' ');
  doc.text(`Occupation: ${occLabel.charAt(0).toUpperCase() + occLabel.slice(1)}`, col3X, row1Y);
  doc.text(`BPL Card: ${profile.hasBplCard ? 'Yes' : 'No'} | Bank A/c: ${profile.hasBankAccount ? 'Yes' : 'No'}`, col3X, row2Y);
  doc.text(`Aadhaar NPCI Linked: ${profile.isAadhaarLinked ? 'Yes (Ready for DBT)' : 'Pending / Not Linked'}`, col3X, row3Y);

  currentY += 88;

  // 4. Summary Metric Badges
  const likelySchemes = results.filter(r => r.verdict === 'LIKELY_ELIGIBLE');
  const possibleSchemes = results.filter(r => r.verdict === 'POSSIBLY_ELIGIBLE');
  const notEligibleSchemes = results.filter(r => r.verdict === 'NOT_ELIGIBLE');

  const badgeWidth = (contentWidth - 20) / 3;

  // Badge 1: Likely Eligible
  doc.setFillColor(236, 253, 245);
  doc.roundedRect(margin, currentY, badgeWidth, 34, 4, 4, 'F');
  doc.setDrawColor(167, 243, 208);
  doc.roundedRect(margin, currentY, badgeWidth, 34, 4, 4, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(6, 95, 70);
  doc.text(`${likelySchemes.length} Likely Eligible`, margin + 8, currentY + 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(4, 120, 87);
  doc.text('High priority — criteria matched', margin + 8, currentY + 26);

  // Badge 2: Possibly Eligible
  const badge2X = margin + badgeWidth + 10;
  doc.setFillColor(254, 243, 199);
  doc.roundedRect(badge2X, currentY, badgeWidth, 34, 4, 4, 'F');
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(badge2X, currentY, badgeWidth, 34, 4, 4, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(146, 64, 14);
  doc.text(`${possibleSchemes.length} Possibly Eligible`, badge2X + 8, currentY + 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(180, 83, 9);
  doc.text('Verify 1-2 documentation criteria', badge2X + 8, currentY + 26);

  // Badge 3: Evaluated Total
  const badge3X = margin + (badgeWidth + 10) * 2;
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(badge3X, currentY, badgeWidth, 34, 4, 4, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(badge3X, currentY, badgeWidth, 34, 4, 4, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(`${results.length} Total Evaluated`, badge3X + 8, currentY + 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${notEligibleSchemes.length} criteria unmet for other schemes`, badge3X + 8, currentY + 26);

  currentY += 44;

  // 5. Eligible Schemes Table using autoTable
  // We sort results so Likely are first, then Possible, then Not Eligible
  const sortedSchemes = [...results].sort((a, b) => {
    const order: Record<string, number> = { LIKELY_ELIGIBLE: 1, POSSIBLY_ELIGIBLE: 2, NOT_ELIGIBLE: 3 };
    if (order[a.verdict] !== order[b.verdict]) return order[a.verdict] - order[b.verdict];
    return b.matchScore - a.matchScore;
  });

  const tableRows = sortedSchemes.map((item, idx) => {
    const loc = getLocalizedScheme(item.scheme, 'en');
    const verdictText =
      item.verdict === 'LIKELY_ELIGIBLE'
        ? `LIKELY ELIGIBLE (${item.matchScore}%)`
        : item.verdict === 'POSSIBLY_ELIGIBLE'
        ? `POSSIBLY ELIGIBLE (${item.matchScore}%)`
        : `NOT ELIGIBLE (${item.matchScore}%)`;

    const benefitSummary = item.scheme.benefitsEn.amount
      ? `${item.scheme.benefitsEn.title}\nAmount: ${item.scheme.benefitsEn.amount}`
      : item.scheme.benefitsEn.title;

    const docs = (item.scheme.requiredDocumentsEn || []).slice(0, 4).join(', ');
    const portal = item.scheme.officialSourceUrl || item.scheme.applicationProcessEn?.onlineUrl || 'myscheme.gov.in';

    return [
      (idx + 1).toString(),
      `${item.scheme.nameEn} (${item.scheme.code})\n${item.scheme.ministryEn}`,
      `${item.scheme.category}\n\n${verdictText}`,
      `${benefitSummary}\n\nReason: ${item.verdictReasonEn}`,
      `Documents:\n${docs}\n\nOfficial Portal:\n${portal}`,
    ];
  });

  autoTable(doc, {
    startY: currentY,
    head: [['#', 'Scheme & Ministry', 'Category & Verdict', 'Benefits & Eligibility Breakdown', 'Documents & Portal']],
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
      halign: 'left',
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: [30, 41, 59],
      cellPadding: 6,
      lineColor: [226, 232, 240],
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { cellWidth: 20, halign: 'center' },
      1: { cellWidth: 120, fontStyle: 'bold' },
      2: { cellWidth: 95 },
      3: { cellWidth: 155 },
      4: { cellWidth: 135 },
    },
    margin: { left: margin, right: margin, bottom: 45 },
    didParseCell: function (data) {
      if (data.section === 'body' && data.column.index === 2) {
        const text = data.cell.raw as string;
        if (text.includes('LIKELY ELIGIBLE')) {
          data.cell.styles.textColor = [5, 150, 105];
          data.cell.styles.fontStyle = 'bold';
        } else if (text.includes('POSSIBLY ELIGIBLE')) {
          data.cell.styles.textColor = [180, 83, 9];
          data.cell.styles.fontStyle = 'bold';
        } else if (text.includes('NOT ELIGIBLE')) {
          data.cell.styles.textColor = [148, 163, 184];
        }
      }
    },
  });

  // 6. Footer & Page Numbers Callback
  const totalPages = (doc.internal as any).getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);

    // Bottom border line
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 32, pageWidth - margin, pageHeight - 32);

    // Advisory note
    doc.text(
      'YojnaSetu Advisory — Free Citizen Service | Verify final rules at myScheme.gov.in or CSC centre.',
      margin,
      pageHeight - 20
    );

    // Page number
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 20, { align: 'right' });
  }

  // Save the generated PDF
  const sanitizedDistrict = (profile.district || profile.state || 'India').replace(/[^a-zA-Z0-9]/g, '_');
  const filename = `YojnaSetu_Scheme_Report_${sanitizedDistrict}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename);
}
