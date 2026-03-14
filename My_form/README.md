# Audit Form Application

A comprehensive React-based audit form application for factory and establishment compliance documentation. This application allows users to fill out detailed audit information and generate PDF reports.

## Features

- **Header Information**: Program name, factory name, job number, audit dates, and auditor details
- **Factory License Details**: Legal name, license number, validity, manpower, and address
- **Building & Layout Information**: Approved building layout plans and stability certificates
- **Tax IDs**: GST, PAN, and IEC registration details
- **Company Policies**: Policy documentation and notes
- **Contractor Information**: Principal employer registration and contractor licenses
- **Committee Management**: 
  - Safety Committee
  - Works Committee
  - Canteen Committee
  - Internal Complaint Committee (ICC)
  - Grievance Redressal Committee
- **Statutory Requirements**: Medical practitioner, nurse, welfare officer, safety officer, and creche attendant details
- **Document Attachments**: Upload and manage supporting documents
- **PDF Generation**: Download completed forms as PDF

## Tech Stack

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **jsPDF** - PDF generation library
- **CSS3** - Styling

## Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd My_form
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
My_form/
├── src/
│   ├── components/
│   │   ├── FormPage.jsx       # Main form component
│   │   └── CommitteeTable.jsx # Reusable committee table component
│   ├── utils/
│   │   └── pdfGenerator.js    # PDF generation logic
│   ├── App.jsx                # Root component
│   ├── App.css                # Main styles
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
└── vite.config.js            # Vite configuration
```

## Usage

1. Fill in the header information (Program Name, Factory Name, etc.)
2. Complete all required sections of the audit form
3. Upload any supporting documents in the Attachments section
4. Click "Download PDF" to generate and download the completed audit form

## Form Sections

1. **Header** - Basic audit information
2. **Factory License** - Establishment license details
3. **Building Layout** - Approved building plans
4. **Tax IDs** - GST, PAN, IEC numbers
5. **Building Stability** - Stability certificate information
6. **Company Policies** - Policy documentation
7. **Principal Employer** - Registration details
8. **Contractors' License** - Contractor information
9. **Agreements** - Security, canteen, housekeeping agreements
10. **Interstate Migrant License** - Migrant worker details
11. **Standing Orders** - Certified standing orders
12. **Committees** - Various committee compositions and dates
13. **ICC External** - External NGO member details
14. **Exemptions** - Authority exemptions
15. **Inspection Records** - Government inspection documentation
16. **Unions** - Registered unions and collective bargaining
17. **Statutory Requirements** - Required personnel details
18. **Attachments** - Supporting documents

## Dependencies

- react: ^18.3.1
- react-dom: ^18.3.1
- jspdf: ^2.5.2

## Development Dependencies

- @vitejs/plugin-react: ^4.3.4
- vite: ^6.0.5
- eslint: ^9.17.0

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.
