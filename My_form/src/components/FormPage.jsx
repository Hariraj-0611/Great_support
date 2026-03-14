import React, { useState } from 'react';
import CommitteeTable from './CommitteeTable';
import { generatePDF } from '../utils/pdfGenerator';

const FormPage = () => {
  const [attachments, setAttachments] = useState([]);

  // Initial state with empty values
  const [formData, setFormData] = useState({
    header: {
      programName: '',
      factoryName: '',
      jobNo: '',
      auditDate: '',
      leadAuditor: '',
      supportAuditors: '',
    },
    factoryLicense: {
      legalName: '',
      licenseNumber: '',
      validFrom: '',
      manpower: '',
      address: '',
    },
    buildingLayout: {
      approval: '',
      date: '',
    },
    taxIDs: {
      gst: '',
      gstDate: '',
      pan: '',
      panDate: '',
      iec: '',
    },
    buildingStability: {
      issueDate: '',
      validUpto: '',
      issuedBy: '',
      regNo: '',
    },
    companyPolicies: '',
    principalEmployer: '',
    contractorsLicense: '',
    agreements: {
      security: '',
      canteen: '',
      houseKeeping: '',
    },
    interstateMigrant: {
      approvalNo: '',
      workers: '',
      issueDate: '',
    },
    standingOrders: {
      english: false,
      localLanguage: false,
      certifyNo: '',
      date: '',
    },
    safetyCommittee: {
      members: '',
      workers: '',
      management: '',
      date1: '',
      date2: '',
      date3: '',
    },
    worksCommittee: {
      members: '',
      workers: '',
      management: '',
      date1: '',
      date2: '',
      date3: '',
    },
    canteenCommittee: {
      members: '',
      workers: '',
      management: '',
      date1: '',
      date2: '',
      date3: '',
    },
    icc: {
      members: '',
      workers: '',
      management: '',
      date1: '',
      date2: '',
      date3: '',
    },
    iccExternal: {
      ngoName: '',
      regNo: '',
      validity: '',
    },
    grievanceCommittee: {
      members: '',
      workers: '',
      management: '',
      date1: '',
      date2: '',
      date3: '',
    },
    exemptions: '',
    inspectionRecords: '',
    unions: '',
    statutory: {
      medicalName: '',
      medicalDoj: '',
      nurseName: '',
      nurseDoj: '',
      welfareName: '',
      welfareDoj: '',
      safetyName: '',
      safetyDoj: '',
      crecheName: '',
      crecheDoj: '',
    },
  });

  // Generic change handler for nested objects
  const handleNestedChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generatePDF(formData);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Audit Form</h1>
      <form onSubmit={handleSubmit}>
        {/* Header Section */}
        <div className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label>Program Name</label>
              <input
                type="text"
                placeholder="Enter the program name"
                value={formData.header.programName}
                onChange={(e) => handleNestedChange('header', 'programName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Factory Name</label>
              <input
                type="text"
                placeholder="Enter the factory name"
                value={formData.header.factoryName}
                onChange={(e) => handleNestedChange('header', 'factoryName', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Job no.</label>
              <input
                type="text"
                placeholder="Enter the job number"
                value={formData.header.jobNo}
                onChange={(e) => handleNestedChange('header', 'jobNo', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Audit Date(s)</label>
              <input
                type="date"
                placeholder="Enter the audit date(s)"
                value={formData.header.auditDate}
                onChange={(e) => handleNestedChange('header', 'auditDate', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Lead Auditor</label>
              <input
                type="text"
                placeholder="Enter the lead auditor"
                value={formData.header.leadAuditor}
                onChange={(e) => handleNestedChange('header', 'leadAuditor', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Support Auditor(s)</label>
              <input
                type="text"
                placeholder="Enter the support auditor(s)"
                value={formData.header.supportAuditors}
                onChange={(e) => handleNestedChange('header', 'supportAuditors', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Factory License */}
        <div className="form-section">
          <h2>Factory License / Establishment License Details</h2>
          <div className="form-group">
            <label>Legal name</label>
            <input
              type="text"
              placeholder="Enter the legal name"
              value={formData.factoryLicense.legalName}
              onChange={(e) => handleNestedChange('factoryLicense', 'legalName', e.target.value)}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>License number</label>
              <input
                type="text"
                placeholder="Enter the license number"
                value={formData.factoryLicense.licenseNumber}
                onChange={(e) => handleNestedChange('factoryLicense', 'licenseNumber', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Valid from</label>
              <input
                type="date"
                placeholder="Enter the valid from date"
                value={formData.factoryLicense.validFrom}
                onChange={(e) => handleNestedChange('factoryLicense', 'validFrom', e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Granted manpower / power (HP)</label>
            <input
              type="text"
              placeholder="Enter the granted manpower"
              value={formData.factoryLicense.manpower}
              onChange={(e) => handleNestedChange('factoryLicense', 'manpower', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea
              placeholder="Enter the address"
              value={formData.factoryLicense.address}
              onChange={(e) => handleNestedChange('factoryLicense', 'address', e.target.value)}
            />
          </div>
        </div>

        {/* Approved Building Layout */}
        <div className="form-section">
          <h2>Approved Building Layout Plan</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Approval #</label>
              <input
                type="text"
                placeholder="Enter the approval number"
                value={formData.buildingLayout.approval}
                onChange={(e) => handleNestedChange('buildingLayout', 'approval', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                placeholder="Enter the date"
                value={formData.buildingLayout.date}
                onChange={(e) => handleNestedChange('buildingLayout', 'date', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Tax IDs */}
        <div className="form-section">
          <h2>Tax ID name / number</h2>
          <div className="form-group">
            <label>GST #</label>
            <input
              type="text"
              placeholder="Enter the GST number"
              value={formData.taxIDs.gst}
              onChange={(e) => handleNestedChange('taxIDs', 'gst', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>GST Date</label>
            <input
              type="date"
              placeholder="Enter the GST date"
              value={formData.taxIDs.gstDate}
              onChange={(e) => handleNestedChange('taxIDs', 'gstDate', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>PAN #</label>
            <input
              type="text"
              placeholder="Enter the PAN number"
              value={formData.taxIDs.pan}
              onChange={(e) => handleNestedChange('taxIDs', 'pan', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>PAN Date</label>
            <input
              type="date"
              placeholder="Enter the PAN date"
              value={formData.taxIDs.panDate}
              onChange={(e) => handleNestedChange('taxIDs', 'panDate', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>IEC #</label>
            <input
              type="text"
              placeholder="Enter the IEC number"
              value={formData.taxIDs.iec}
              onChange={(e) => handleNestedChange('taxIDs', 'iec', e.target.value)}
            />
          </div>
        </div>

        {/* Building Stability Certificate */}
        <div className="form-section">
          <h2>Building Stability Certificate</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Issue Date</label>
              <input
                type="date"
                placeholder="Enter the issue date"
                value={formData.buildingStability.issueDate}
                onChange={(e) => handleNestedChange('buildingStability', 'issueDate', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Valid Up-to</label>
              <input
                type="date"
                placeholder="Enter the valid up-to date"
                value={formData.buildingStability.validUpto}
                onChange={(e) => handleNestedChange('buildingStability', 'validUpto', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Issued By</label>
              <input
                type="text"
                placeholder="Enter the issued by"
                value={formData.buildingStability.issuedBy}
                onChange={(e) => handleNestedChange('buildingStability', 'issuedBy', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Reg. No & Date</label>
              <input
                type="text"
                placeholder="Enter the registration number and date"
                value={formData.buildingStability.regNo}
                onChange={(e) => handleNestedChange('buildingStability', 'regNo', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Company Policies */}
        <div className="form-section">
          <h2>Company Policies</h2>
          <div className="form-group">
            <label>Notes</label>
            <textarea
              placeholder="Enter the notes"
              value={formData.companyPolicies}
              onChange={(e) => setFormData({ ...formData, companyPolicies: e.target.value })}
            />
          </div>
        </div>

        {/* Principal Employer Registration */}
        <div className="form-section">
          <h2>Principal Employer Registration</h2>
          <div className="form-group">
            <label>Certificate of Registration</label>
            <input
              type="text"
              placeholder="Enter the certificate of registration"
              value={formData.principalEmployer}
              onChange={(e) => setFormData({ ...formData, principalEmployer: e.target.value })}
            />
          </div>
        </div>

        {/* Contractors' License */}
        <div className="form-section">
          <h2>Contractors' License</h2>
          <div className="form-group">
            <label>License (attach list if many)</label>
            <textarea
              placeholder="Enter the license"
              value={formData.contractorsLicense}
              onChange={(e) => setFormData({ ...formData, contractorsLicense: e.target.value })}
            />
          </div>
        </div>

        {/* Agreements with Contractors */}
        <div className="form-section">
          <h2>Agreements with Contractors</h2>
          <div className="form-group">
            <label>Security Agencies</label>
            <input
              type="text"
              placeholder="Enter the security agencies"
              value={formData.agreements.security}
              onChange={(e) => handleNestedChange('agreements', 'security', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Canteen</label>
            <input
              type="text"
              placeholder="Enter the canteen"
              value={formData.agreements.canteen}
              onChange={(e) => handleNestedChange('agreements', 'canteen', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>House Keeping</label>
            <input
              type="text"
              placeholder="Enter the house keeping"
              value={formData.agreements.houseKeeping}
              onChange={(e) => handleNestedChange('agreements', 'houseKeeping', e.target.value)}
            />
          </div>
        </div>

        {/* Interstate Migrant License */}
        <div className="form-section">
          <h2>Interstate Migrant License</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Approval #</label>
              <input
                type="text"
                placeholder="Enter the approval number"
                value={formData.interstateMigrant.approvalNo}
                onChange={(e) => handleNestedChange('interstateMigrant', 'approvalNo', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>No of Workers</label>
              <input
                type="text"
                placeholder="Enter the number of workers"
                value={formData.interstateMigrant.workers}
                onChange={(e) => handleNestedChange('interstateMigrant', 'workers', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Issue Date</label>
              <input
                type="date"
                placeholder="Enter the issue date"
                value={formData.interstateMigrant.issueDate}
                onChange={(e) => handleNestedChange('interstateMigrant', 'issueDate', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Certified Standing Orders */}
        <div className="form-section">
          <h2>Certified Standing Orders</h2>
          <div className="form-row">
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.standingOrders.english}
                  onChange={(e) => handleNestedChange('standingOrders', 'english', e.target.checked)}
                />
                English
              </label>
            </div>
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.standingOrders.localLanguage}
                  onChange={(e) => handleNestedChange('standingOrders', 'localLanguage', e.target.checked)}
                />
                Local Language
              </label>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Certify No.</label>
              <input
                type="text"
                placeholder="Enter the certify number"
                value={formData.standingOrders.certifyNo}
                onChange={(e) => handleNestedChange('standingOrders', 'certifyNo', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                placeholder="Enter the date"
                value={formData.standingOrders.date}
                onChange={(e) => handleNestedChange('standingOrders', 'date', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Committees */}
        <CommitteeTable
          title="Safety Committee"
          data={formData.safetyCommittee}
          onChange={(field, value) => handleNestedChange('safetyCommittee', field, value)}
        />
        <CommitteeTable
          title="Works Committee"
          data={formData.worksCommittee}
          onChange={(field, value) => handleNestedChange('worksCommittee', field, value)}
        />
        <CommitteeTable
          title="Canteen Committee"
          data={formData.canteenCommittee}
          onChange={(field, value) => handleNestedChange('canteenCommittee', field, value)}
        />
        <CommitteeTable
          title="Internal Complaint Committee (ICC)"
          data={formData.icc}
          onChange={(field, value) => handleNestedChange('icc', field, value)}
        />

        {/* ICC External NGO */}
        <div className="form-section">
          <h2>ICC External Member/NGO</h2>
          <div className="form-group">
            <label>NGO Name</label>
            <input
              type="text"
              placeholder="Enter the NGO name"
              value={formData.iccExternal.ngoName}
              onChange={(e) => handleNestedChange('iccExternal', 'ngoName', e.target.value)}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Reg. No.</label>
              <input
                type="text"
                placeholder="Enter the registration number"
                value={formData.iccExternal.regNo}
                onChange={(e) => handleNestedChange('iccExternal', 'regNo', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Validity</label>
              <input
                type="date"
                placeholder="Enter the validity"
                value={formData.iccExternal.validity}
                onChange={(e) => handleNestedChange('iccExternal', 'validity', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Grievance Committee */}
        <CommitteeTable
          title="Grievance Redressal Committee"
          data={formData.grievanceCommittee}
          onChange={(field, value) => handleNestedChange('grievanceCommittee', field, value)}
        />

        {/* Exemptions */}
        <div className="form-section">
          <h2>Exemptions from the authority</h2>
          <div className="form-group">
            <input
              type="text"
              placeholder="Enter the exemptions"
              value={formData.exemptions}
              onChange={(e) => setFormData({ ...formData, exemptions: e.target.value })}
            />
          </div>
        </div>

        {/* Government inspection records */}
        <div className="form-section">
          <h2>Government inspection records</h2>
          <div className="form-group">
            <textarea
              placeholder="Enter the government inspection records"
              value={formData.inspectionRecords}
              onChange={(e) => setFormData({ ...formData, inspectionRecords: e.target.value })}
            />
          </div>
        </div>

        {/* Registered Unions */}
        <div className="form-section">
          <h2>Registered Unions & Collective Bargaining Agreement</h2>
          <div className="form-group">
            <input
              type="text"
              placeholder="Enter the registered unions"
              value={formData.unions}
              onChange={(e) => setFormData({ ...formData, unions: e.target.value })}
            />
          </div>
        </div>

        {/* Statutory requirements */}
        <div className="form-section">
          <h2>Statutory requirements</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Medical Practitioner Name</label>
              <input
                type="text"
                placeholder="Enter the medical practitioner name"
                value={formData.statutory.medicalName}
                onChange={(e) => handleNestedChange('statutory', 'medicalName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>DOJ</label>
              <input
                type="date"
                placeholder="Enter the DOJ"
                value={formData.statutory.medicalDoj}
                onChange={(e) => handleNestedChange('statutory', 'medicalDoj', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Nurse Name</label>
              <input
                type="text"
                placeholder="Enter the nurse name"
                value={formData.statutory.nurseName}
                onChange={(e) => handleNestedChange('statutory', 'nurseName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>DOJ</label>
              <input
                type="date"
                placeholder="Enter the DOJ"
                value={formData.statutory.nurseDoj}
                onChange={(e) => handleNestedChange('statutory', 'nurseDoj', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Welfare Officer Name</label>
              <input
                type="text"
                placeholder="Enter the welfare officer name"
                value={formData.statutory.welfareName}
                onChange={(e) => handleNestedChange('statutory', 'welfareName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>DOJ</label>
              <input
                type="date"
                placeholder="Enter the DOJ"
                value={formData.statutory.welfareDoj}
                onChange={(e) => handleNestedChange('statutory', 'welfareDoj', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Safety Officer Name</label>
              <input
                type="text"
                placeholder="Enter the safety officer name"
                value={formData.statutory.safetyName}
                onChange={(e) => handleNestedChange('statutory', 'safetyName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>DOJ</label>
              <input
                type="date"
                placeholder="Enter the DOJ"
                value={formData.statutory.safetyDoj}
                onChange={(e) => handleNestedChange('statutory', 'safetyDoj', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Creche attendant Name</label>
              <input
                type="text"
                placeholder="Enter the creche attendant name"
                value={formData.statutory.crecheName}
                onChange={(e) => handleNestedChange('statutory', 'crecheName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>DOJ</label>
              <input
                type="date"
                placeholder="Enter the DOJ"
                value={formData.statutory.crecheDoj}
                onChange={(e) => handleNestedChange('statutory', 'crecheDoj', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Attachments Section */}
        <div className="form-section">
          <h2>Attachments</h2>
          <div className="form-group">
            <label>Upload Documents</label>
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            />
          </div>
          {attachments.length > 0 && (
            <div className="attachments-list">
              <h3>Attached Files:</h3>
              <ul>
                {attachments.map((file, index) => (
                  <li key={index}>
                    {file.name}
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button type="submit" className="download-btn">Download PDF</button>
      </form>
    </div>
  );
};

export default FormPage;