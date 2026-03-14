import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generatePDF = (formData) => {
  const doc = new jsPDF();
  let yOffset = 20;

  // Title
  doc.setFontSize(16);
  doc.text('Audit Form Summary', 14, yOffset);
  yOffset += 10;

  // Helper to add section
  const addSection = (title, data) => {
    doc.setFontSize(12);
    doc.text(title, 14, yOffset);
    yOffset += 6;
    doc.setFontSize(10);
    Object.entries(data).forEach(([key, value]) => {
      if (value && typeof value === 'object') {
        doc.text(`${key}:`, 14, yOffset);
        yOffset += 5;
        Object.entries(value).forEach(([subKey, subVal]) => {
          doc.text(`  ${subKey}: ${subVal || 'N/A'}`, 18, yOffset);
          yOffset += 5;
        });
      } else {
        doc.text(`${key}: ${value || 'N/A'}`, 14, yOffset);
        yOffset += 5;
      }
      if (yOffset > 280) {
        doc.addPage();
        yOffset = 20;
      }
    });
    yOffset += 5;
  };

  // Factory Details
  addSection('Factory License Details', formData.factoryLicense);
  addSection('Building Layout', formData.buildingLayout);
  addSection('Tax IDs', formData.taxIDs);
  addSection('Building Stability', formData.buildingStability);
  addSection('Company Policies', { notes: formData.companyPolicies });
  addSection('Principal Employer', { registration: formData.principalEmployer });
  addSection('Contractors License', { license: formData.contractorsLicense });

  // Agreements
  addSection('Agreements with Contractors', formData.agreements);

  // Interstate Migrant License
  addSection('Interstate Migrant License', formData.interstateMigrant);

  // Standing Orders
  addSection('Standing Orders', formData.standingOrders);

  // Committees as tables
  const committees = [
    { title: 'Safety Committee', data: formData.safetyCommittee },
    { title: 'Works Committee', data: formData.worksCommittee },
    { title: 'Canteen Committee', data: formData.canteenCommittee },
    { title: 'ICC', data: formData.icc },
    { title: 'Grievance Committee', data: formData.grievanceCommittee },
  ];

  committees.forEach((committee) => {
    if (yOffset > 250) {
      doc.addPage();
      yOffset = 20;
    }
    doc.setFontSize(12);
    doc.text(committee.title, 14, yOffset);
    yOffset += 6;
    autoTable(doc, {
      startY: yOffset,
      head: [['Field', 'Value']],
      body: [
        ['No. Of Members', committee.data.members],
        ['Workers', committee.data.workers],
        ['Management', committee.data.management],
        ['Date 1', committee.data.date1],
        ['Date 2', committee.data.date2],
        ['Date 3', committee.data.date3],
      ],
    });
    yOffset = doc.lastAutoTable.finalY + 10;
  });

  // ICC External NGO
  addSection('ICC External NGO', formData.iccExternal);

  // Exemptions
  addSection('Exemptions', { details: formData.exemptions });

  // Inspection Records
  addSection('Inspection Records', { records: formData.inspectionRecords });

  // Unions
  addSection('Registered Unions', { details: formData.unions });

  // Statutory Requirements
  addSection('Statutory Requirements', formData.statutory);

  // Save PDF
  doc.save('audit_form.pdf');
};