

const { google } = require('googleapis');

const credentials = {
  type: process.env.GOOGLE_TYPE,
  project_id: process.env.GOOGLE_PROJECT_ID,
  private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID,
  private_key: process.env.GOOGLE_PRIVATE_KEY ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n') : '',
  client_email: process.env.GOOGLE_CLIENT_EMAIL,
  client_id: process.env.GOOGLE_CLIENT_ID,
  auth_uri: process.env.GOOGLE_AUTH_URI,
  token_uri: process.env.GOOGLE_TOKEN_URI,
  auth_provider_x509_cert_url: process.env.GOOGLE_AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: process.env.GOOGLE_CLIENT_X509_CERT_URL,
  universe_domain: process.env.GOOGLE_UNIVERSE_DOMAIN,
};

const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive',
  ],
});

const sheets = google.sheets({ version: 'v4', auth });
const drive = google.drive({ version: "v3", auth, supportsAllDrives: true });

const spreadsheetId = process.env.SPREADSHEET_ID;
const SiteExpeseSheetId = process.env.SITEEXPENSES_ID;
const SignatureSheetId = process.env.SIGNATURE_ID;

// ✅ NEW - Signature Project Sheet ID (Heritage Requirement Form ke liye)
const SignatureProjectSheetId = process.env.SIGNATURE_PROJECT_ID;

const OldPurchaseFormSheetId = process.env.OLDPURCHSEFORM_ID; // ✅ NEW - Old Purchase Form Sheet ID

const AdvanceSheetContractorId= process.env.CONTRSCTOR_ADVANCE_SHEET || process.env.CONTRACTOR_ADVANCE_SHEET // ✅ dono spelling chalegi

const CompanyLabourSheetId = process.env.COMPANY_LABOUR_SHEET; // ✅ NEW - Company Labour Sheet ID

const SignatureParadiseSheetId = process.env.SIGNATURE_PAPADISE; // ✅ NEW - Signature Paradise Sheet ID

const AdvanceSalarySheetId = process.env.Advance_Salary; // ✅ NEW - Advance Salary Sheet ID

const AdvancePettyCashExpensesId = process.env.Advance_Petty_Cash_Expenses

const ShivayeraGoldenSheetId = process.env.SIGNATURE_SHIVAYERA_GOLDEN; // ✅ NEW - Shivayera Golden Sheet ID

module.exports = {
  sheets,
  drive,
  spreadsheetId,
  SiteExpeseSheetId,
  SignatureSheetId,
  SignatureProjectSheetId,
  OldPurchaseFormSheetId,
  AdvanceSheetContractorId  ,
  CompanyLabourSheetId, // ✅ NEW export
  SignatureParadiseSheetId ,// ✅ NEW export
  AdvanceSalarySheetId , // ✅ NEW export,
  AdvancePettyCashExpensesId,
  ShivayeraGoldenSheetId, // ✅ NEW export
};