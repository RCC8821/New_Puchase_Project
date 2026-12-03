// // backend/All_Fms_Api/Paradise/paradiseRoutes.js  
// const express = require('express');
// const { sheets, SignatureParadiseSheetId } = require('../../config/googleSheet');

// const router = express.Router();

// // ─── GET PROJECT DATA (For Form Dropdowns) ───────────────
// router.get('/project-data', async (req, res) => {
//   try {
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'Project_Data!A2:O', 
//     });

//     const rows = response.data.values || [];

//     const projectData = rows
//       .filter(row => row.some(cell => cell && String(cell).trim()))
//       .map((row, index) => ({
//         id: index + 1,
//         projectName:   (row[0] || '').trim(),
//         engineerName:  (row[1] || '').trim(),
//         cluster:       (row[2] || '').trim(),
//         location:      (row[3] || '').trim(),
//         activity:      (row[4] || '').trim(),
//         materialType:  (row[5] || '').trim(),
//         materialName:  (row[6] || '').trim(),
//         materialSize:  (row[7] || '').trim(),
//         specification: (row[8] || '').trim(),
//         skuCode:       (row[9] || '').trim(),
//         unitName:      (row[10] || '').trim(),
//         contractorName:(row[14] || '').trim(), 
//       }));

//     const uniqueValues = {
//       projectNames:  [...new Set(projectData.map(d => d.projectName).filter(Boolean))].sort(),
//       engineerNames: [...new Set(projectData.map(d => d.engineerName).filter(Boolean))].sort(),
//       clusters:      [...new Set(projectData.map(d => d.cluster).filter(Boolean))].sort(),
//       locations:     [...new Set(projectData.map(d => d.location).filter(Boolean))].sort(),
//       activities:    [...new Set(projectData.map(d => d.activity).filter(Boolean))].sort(),
//       materialTypes: [...new Set(projectData.map(d => d.materialType).filter(Boolean))].sort(),
//       unitNames:     [...new Set(projectData.map(d => d.unitName).filter(Boolean))].sort(),
//       contractors:   [...new Set(projectData.map(d => d.contractorName).filter(Boolean))].sort(), 
//     };

//     // Project → Engineers
//     const projectToEngineers = {};
//     projectData.forEach(d => {
//       if (!d.projectName || !d.engineerName) return;
//       const key = d.projectName.toLowerCase();
//       if (!projectToEngineers[key]) projectToEngineers[key] = new Set();
//       projectToEngineers[key].add(d.engineerName);
//     });
//     Object.keys(projectToEngineers).forEach(k => {
//       projectToEngineers[k] = [...projectToEngineers[k]].sort();
//     });

//     // MaterialType → Names
//     const typeToNames = {};
//     projectData.forEach(d => {
//       if (!d.materialType || !d.materialName) return;
//       const key = d.materialType.toLowerCase();
//       if (!typeToNames[key]) typeToNames[key] = new Set();
//       typeToNames[key].add(d.materialName);
//     });
//     Object.keys(typeToNames).forEach(k => {
//       typeToNames[k] = [...typeToNames[k]].sort();
//     });

//     // Name → Sizes
//     const nameToSizes = {};
//     projectData.forEach(d => {
//       if (!d.materialName || !d.materialSize) return;
//       const key = d.materialName.toLowerCase();
//       if (!nameToSizes[key]) nameToSizes[key] = new Set();
//       nameToSizes[key].add(d.materialSize);
//     });
//     Object.keys(nameToSizes).forEach(k => {
//       nameToSizes[k] = [...nameToSizes[k]].sort();
//     });

//     // Name → Specs
//     const nameToSpecs = {};
//     projectData.forEach(d => {
//       if (!d.materialName || !d.specification) return;
//       const key = d.materialName.toLowerCase();
//       if (!nameToSpecs[key]) nameToSpecs[key] = new Set();
//       nameToSpecs[key].add(d.specification);
//     });
//     Object.keys(nameToSpecs).forEach(k => {
//       nameToSpecs[k] = [...nameToSpecs[k]].sort();
//     });

//     // Name + Size → SKU
//     const nameAndSizeToSKU = {};
//     projectData.forEach(d => {
//       if (!d.materialName || !d.materialSize) return;
//       const key = `${d.materialName.toLowerCase()}|||${d.materialSize.toLowerCase()}`;
//       if (!nameAndSizeToSKU[key] && d.skuCode) nameAndSizeToSKU[key] = d.skuCode;
//     });

//     // Cluster → Locations
//     const clusterToLocations = {};
//     projectData.forEach(d => {
//       if (!d.cluster || !d.location) return;
//       const key = d.cluster.toLowerCase();
//       if (!clusterToLocations[key]) clusterToLocations[key] = new Set();
//       clusterToLocations[key].add(d.location);
//     });
//     Object.keys(clusterToLocations).forEach(k => {
//       clusterToLocations[k] = [...clusterToLocations[k]].sort();
//     });

//     // SKU Code → Unit Name
//     const skuCodeToUnit = {};
//     projectData.forEach(d => {
//       if (!d.skuCode || !d.unitName) return;
//       const key = d.skuCode.toLowerCase();
//       if (!skuCodeToUnit[key]) {
//         skuCodeToUnit[key] = d.unitName;
//       }
//     });

//     res.json({
//       data: projectData,
//       total: projectData.length,
//       uniqueValues,
//       maps: {
//         projectToEngineers,
//         typeToNames,
//         nameToSizes,
//         nameToSpecs,
//         nameAndSizeToSKU,
//         skuCodeToUnit,
//         clusterToLocations,
//       },
//     });
//   } catch (error) {
//     console.error('Paradise project data error:', error);
//     res.status(500).json({ error: 'Failed to load project data' });
//   }
// });

// // ─── GET NEXT UID (Format: S0001) ────────────────────────
// async function getNextUID() {
//   try {
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'Out_Data!B:B',
//     });

//     const uids = response.data.values?.flat() || [];

//     const numbers = uids
//       .map(uid => {
//         const value = String(uid || '').trim();
//         const match = value.match(/^S(\d{4})$/i);
//         return match ? parseInt(match[1], 10) : null;
//       })
//       .filter(n => n !== null && !isNaN(n));

//     const next = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
//     return `S${String(next).padStart(4, '0')}`;
//   } catch (err) {
//     console.error("Paradise UID error:", err);
//     throw new Error('Failed to generate UID');
//   }
// }

// // ─── GET NEXT REQ NO (Format: sig0001) ───────────────────
// async function getNextReqNo() {
//   try {
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'Out_Data!C:C',
//     });

//     const reqNos = response.data.values?.flat() || [];

//     const numbers = reqNos
//       .map(no => {
//         const value = String(no || '').trim();
//         const match = value.match(/^sig(\d{4})$/i);
//         return match ? parseInt(match[1], 10) : null;
//       })
//       .filter(n => n !== null && !isNaN(n));

//     const next = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
//     return `sig${String(next).padStart(4, '0')}`;
//   } catch (err) {
//     console.error("Paradise ReqNo error:", err);
//     throw new Error('Failed to generate req_no');
//   }
// }

// // ─── SUBMIT REQUIREMENT (Paradise Form) ─────────────────
// router.post('/submit-requirement', async (req, res) => {
//   try {
//     const {
//       projectName,
//       engineerName,
//       cluster,
//       activity,
//       remark,
//       items,
//       contractorName, 
//     } = req.body;

//     if (!projectName) throw new Error('Project Name is required');
//     if (!engineerName) throw new Error('Engineer Name is required');
//     if (!cluster) throw new Error('Cluster is required');
//     if (!activity) throw new Error('Activity is required');
//     if (!remark) throw new Error('Remark (Slip No) is required');
//     if (!contractorName) throw new Error('Contractor Name is required');

//     if (!Array.isArray(items) || items.length === 0) {
//       throw new Error('At least one item is required');
//     }

//     const reqNo = await getNextReqNo();
//     const firstUID = await getNextUID();
//     const startUIDNumber = parseInt(firstUID.replace(/^S/i, ''), 10);

//     const now = new Date().toLocaleString('en-IN', {
//       timeZone: 'Asia/Kolkata',
//       day: '2-digit', month: '2-digit', year: 'numeric',
//       hour: '2-digit', minute: '2-digit', second: '2-digit',
//       hour12: false,
//     }).replace(',', '');

//     const values = items.map((item, i) => {
//       if (!item.location) throw new Error(`Item ${i + 1}: Location is required`);
//       if (!item.materialType || !item.materialName ||
//           !item.materialSize || !item.specification ||
//           !item.skuCode || !item.quantity || !item.unit ||
//           !item.description) {
//         throw new Error(`Item ${i + 1}: All fields are required`);
//       }

//       const uid = `S${String(startUIDNumber + i).padStart(4, '0')}`;

//       return [
//         now, uid, reqNo, projectName, engineerName, cluster,
//         item.location, activity, item.materialType, item.materialName,
//         item.materialSize, item.specification, item.skuCode,
//         item.quantity, item.unit, item.description, remark,
//         contractorName, 
//       ];
//     });

//     const outDataResponse = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'Out_Data!A:A', 
//     });

//     const filledRows = outDataResponse.data.values ? outDataResponse.data.values.length : 0;
//     const nextRow = filledRows + 1; 

//     await sheets.spreadsheets.values.update({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: `Out_Data!A${nextRow}:R${nextRow + values.length - 1}`,
//       valueInputOption: 'USER_ENTERED',
//       resource: { values },
//     });

//     // Update BOQ_Qty
//     let boqUpdatedCount = 0;
//     let notFoundItems = [];

//     try {
//       const boqResponse = await sheets.spreadsheets.values.get({
//         spreadsheetId: SignatureParadiseSheetId,
//         range: 'BOQ_Qty!A2:K',
//       });

//       const boqRows = boqResponse.data.values || [];
//       const boqUpdates = [];

//       const norm = (str) => (str || '').toString().trim().toLowerCase();

//       for (const item of items) {
//         let matchFound = false;

//         for (let i = 0; i < boqRows.length; i++) {
//           const row = boqRows[i];
//           if (!row || row.length < 8) continue;

//           const matches =
//             norm(row[0]) === norm(cluster) &&
//             norm(row[1]) === norm(item.location) &&
//             norm(row[2]) === norm(activity) &&
//             norm(row[3]) === norm(item.materialType) &&
//             norm(row[4]) === norm(item.materialName) &&
//             norm(row[5]) === norm(item.materialSize) &&
//             norm(row[6]) === norm(item.specification) &&
//             norm(row[7]) === norm(item.skuCode);

//           if (matches) {
//             const outQty = parseFloat(row[8]) || 0;         
//             const reviseBOQ = parseFloat(row[9]) || 0;      
//             const currentBalance = row[10];                 

//             let availableQty;
//             if (currentBalance !== undefined && currentBalance !== '' && !isNaN(parseFloat(currentBalance))) {
//               availableQty = parseFloat(currentBalance);
//             } else if (reviseBOQ > 0) {
//               availableQty = reviseBOQ;
//             } else {
//               availableQty = outQty;
//             }

//             const userOutQty = parseFloat(item.quantity) || 0;
//             const newBalance = availableQty - userOutQty;
//             const rowNumber = i + 2;

//             boqUpdates.push({
//               range: `BOQ_Qty!K${rowNumber}`,
//               values: [[newBalance]],
//             });

//             matchFound = true;
//             break;
//           }
//         }

//         if (!matchFound) {
//           notFoundItems.push({
//             materialName: item.materialName,
//             skuCode: item.skuCode,
//             location: item.location,
//           });
//         }
//       }

//       if (boqUpdates.length > 0) {
//         await sheets.spreadsheets.values.batchUpdate({
//           spreadsheetId: SignatureParadiseSheetId,
//           resource: {
//             valueInputOption: 'USER_ENTERED',
//             data: boqUpdates,
//           },
//         });
//         boqUpdatedCount = boqUpdates.length;
//       }
//     } catch (boqError) {
//       console.error('⚠️ Paradise BOQ update error:', boqError);
//     }

//     res.json({
//       message: 'Paradise Requirement submitted successfully!',
//       reqNo,
//       itemCount: items.length,
//       boqUpdated: boqUpdatedCount,
//       notFoundInBOQ: notFoundItems.length,
//       notFoundItems: notFoundItems.length > 0 ? notFoundItems : undefined,
//     });

//   } catch (error) {
//     console.error('Paradise submit error:', error);
//     res.status(400).json({ error: error.message });
//   }
// });

// // ─── GET SITE ENGINEER DATA (Admin sees all) ─────────────
// router.get('/site-engineer-data/:engineerName', async (req, res) => {
//   try {
//     const { engineerName } = req.params;

//     if (!engineerName) {
//       return res.status(400).json({ error: 'Engineer name is required' });
//     }

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'Out_Data!A2:W',
//     });

//     const rows = response.data.values || [];
//     const isAdmin = engineerName.toLowerCase() === 'admin';

//     const filteredData = rows
//       .map((row, index) => ({
//         rowNumber: index + 2,
//         uid: (row[1] || '').trim(),
//         reqNo: (row[2] || '').trim(),
//         projectName: (row[3] || '').trim(),
//         engineerName: (row[4] || '').trim(),
//         cluster: (row[5] || '').trim(),
//         location: (row[6] || '').trim(),
//         activity: (row[7] || '').trim(),
//         materialType: (row[8] || '').trim(),
//         materialName: (row[9] || '').trim(),
//         materialSize: (row[10] || '').trim(),
//         specification: (row[11] || '').trim(),
//         skuCode: (row[12] || '').trim(),
//         qty: (row[13] || '').trim(),
//         unit: (row[14] || '').trim(),
//         description: (row[15] || '').trim(),
//         remark: (row[16] || '').trim(),
//         plannedDate: (row[18] || '').trim(),
//         sColumn: (row[18] || '').trim(),
//         tColumn: (row[19] || '').trim(),
//         existingStatus: (row[20] || '').trim(),
//         existingQuantity: (row[21] || '').trim(),
//         existingRemarks: (row[22] || '').trim(),
//       }))
//       .filter(item => {
//         if (item.sColumn === '' || item.tColumn !== '') return false;
//         if (isAdmin) return true;
//         return item.engineerName.toLowerCase() === engineerName.toLowerCase();
//       });

//     res.json({
//       success: true,
//       data: filteredData,
//       total: filteredData.length,
//       isAdmin,
//     });

//   } catch (error) {
//     console.error('Site Engineer data error:', error);
//     res.status(500).json({ error: 'Failed to load data' });
//   }
// });

// // ─── UPDATE SITE ENGINEER DATA (U, V, W columns) ─────────
// router.post('/site-engineer-update', async (req, res) => {
//   try {
//     const { rowNumber, status, quantity, remarks } = req.body;

//     if (!rowNumber) throw new Error('Row number is required');
//     if (!status) throw new Error('Status is required');
//     if (!quantity && quantity !== 0) throw new Error('Quantity is required');
//     if (!remarks) throw new Error('Remarks is required');

//     await sheets.spreadsheets.values.update({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: `Out_Data!U${rowNumber}:W${rowNumber}`,
//       valueInputOption: 'USER_ENTERED',
//       resource: {
//         values: [[status, quantity, remarks]],
//       },
//     });

//     res.json({
//       success: true,
//       message: 'Updated successfully!',
//       rowNumber,
//     });

//   } catch (error) {
//     console.error('Site Engineer update error:', error);
//     res.status(400).json({ error: error.message });
//   }
// });

// // ─── GET STORE INVENTORY ───────────────────────────────────
// router.get('/store-inventory', async (req, res) => {
//   try {
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'Store_Balance!A3:J',
//     });

//     const rows = response.data.values || [];

//     const inventory = rows
//       .filter(row => row.some(cell => cell && String(cell).trim()))
//       .map((row, index) => {
//         const openingStock = parseFloat((row[6] || '0').toString().replace(/,/g, '')) || 0;
//         const outData = parseFloat((row[7] || '0').toString().replace(/,/g, '')) || 0;
//         const stockBalance = parseFloat((row[8] || '0').toString().replace(/,/g, '')) || 0;

//         return {
//           id: index + 1,
//           skuCode:              (row[0] || '').trim(),
//           materialType:         (row[1] || '').trim(),
//           materialName:         (row[2] || '').trim(),
//           materialSize:         (row[3] || '').trim(),
//           materialSpecification:(row[4] || '').trim(),
//           unit:                 (row[5] || '').trim(),
//           openingStock:         openingStock,
//           outData:              outData,
//           stockBalance:         stockBalance,
//           availablePercent:     (row[9] || '').trim(),
//         };
//       });

//     const uniqueValues = {
//       materialTypes: [...new Set(inventory.map(d => d.materialType).filter(Boolean))].sort(),
//       units:         [...new Set(inventory.map(d => d.unit).filter(Boolean))].sort(),
//     };

//     const stats = {
//       total: inventory.length,
//       inStock: inventory.filter(d => d.stockBalance > 0).length,
//       outOfStock: inventory.filter(d => d.stockBalance === 0).length,
//       totalOpeningStock: inventory.reduce((sum, d) => sum + d.openingStock, 0),
//       totalOutData: inventory.reduce((sum, d) => sum + d.outData, 0),
//       totalStockBalance: inventory.reduce((sum, d) => sum + d.stockBalance, 0),
//     };

//     res.json({
//       success: true,
//       data: inventory,
//       total: inventory.length,
//       uniqueValues,
//       stats,
//     });
//   } catch (error) {
//     console.error('Store inventory error:', error);
//     res.status(500).json({ success: false, error: 'Failed to load store inventory' });
//   }
// });

// // ─── GET BOQ_Qty DATA ────────────────────────────────────
// router.get('/boq-qty', async (req, res) => {
//   try {
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SignatureParadiseSheetId,
//       range: 'BOQ_Qty!A2:K',
//     });

//     const rows = response.data.values || [];

//     const boqData = rows
//       .filter(row => row.some(cell => cell && String(cell).trim()))
//       .map((row, index) => {
//         const outQty = parseFloat(row[8]) || 0;
//         const reviseBOQ = parseFloat(row[9]) || 0;
//         const balance = row[10] !== undefined && row[10] !== '' && !isNaN(parseFloat(row[10]))
//           ? parseFloat(row[10])
//           : (reviseBOQ > 0 ? reviseBOQ : outQty);

//         return {
//           id: index + 1,
//           rowNumber:            index + 2,
//           cluster:              (row[0] || '').trim(),
//           location:             (row[1] || '').trim(),
//           activity:             (row[2] || '').trim(),
//           materialType:         (row[3] || '').trim(),
//           materialName:         (row[4] || '').trim(),
//           materialSize:         (row[5] || '').trim(),
//           materialSpecification:(row[6] || '').trim(),
//           skuCode:              (row[7] || '').trim(),
//           outQty:               outQty,
//           reviseBOQ:            reviseBOQ,
//           balance:              balance,
//         };
//       });

//     const uniqueValues = {
//       clusters:      [...new Set(boqData.map(d => d.cluster).filter(Boolean))].sort(),
//       locations:     [...new Set(boqData.map(d => d.location).filter(Boolean))].sort(),
//       activities:    [...new Set(boqData.map(d => d.activity).filter(Boolean))].sort(),
//       materialTypes: [...new Set(boqData.map(d => d.materialType).filter(Boolean))].sort(),
//     };

//     const stats = {
//       total: boqData.length,
//       totalOutQty: boqData.reduce((sum, d) => sum + d.outQty, 0),
//       totalReviseBOQ: boqData.reduce((sum, d) => sum + d.reviseBOQ, 0),
//       totalBalance: boqData.reduce((sum, d) => sum + d.balance, 0),
//       available: boqData.filter(d => d.balance > 0).length,
//       exhausted: boqData.filter(d => d.balance <= 0).length,
//     };

//     res.json({
//       success: true,
//       data: boqData,
//       total: boqData.length,
//       uniqueValues,
//       stats,
//     });
//   } catch (error) {
//     console.error('BOQ_Qty fetch error:', error);
//     res.status(500).json({ success: false, error: 'Failed to load BOQ data' });
//   }
// });

// module.exports = router;











// backend/All_Fms_Api/Paradise/paradiseRoutes.js
const express = require('express');
const { sheets, SignatureParadiseSheetId } = require('../../config/googleSheet');

const router = express.Router();

// ✅ Development cluster me Activity zaroori nahi
const isDevelopmentCluster = (cluster) =>
  String(cluster || '').trim().toLowerCase() === 'development';

// ═════════════════════════════════════════════════════════
// ✅ STORE STOCK (Store_Balance: A SKU | B Type | C Name | D Size | E Spec | I Stock)
// ═════════════════════════════════════════════════════════
const normKey = (v) => {
  const s = String(v || '').replace(/[\s\u00A0]+/g, ' ').trim().toLowerCase();
  return (s === '-' || s === '—') ? '' : s;
};

const stockKey = (sku, type, name, size, spec) =>
  [sku, type, name, size, spec].map(normKey).join('|||');

const toNum = (v) => {
  const n = parseFloat(String(v ?? '').replace(/,/g, ''));
  return isNaN(n) ? 0 : n;
};

async function readStockMap() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SignatureParadiseSheetId,
    range: 'Store_Balance!A3:I',
  });
  const rows = response.data.values || [];
  const map = {};
  rows.forEach((row) => {
    if (!row || !row[0] || !String(row[0]).trim()) return;
    const key = stockKey(row[0], row[1], row[2], row[3], row[4]); // A-E
    map[key] = (map[key] || 0) + toNum(row[8]);                    // I
  });
  return map;
}

// ─── GET PROJECT DATA (For Form Dropdowns) ───────────────
router.get('/project-data', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'Project_Data!A2:O',
    });

    const rows = response.data.values || [];

    const projectData = rows
      .filter(row => row.some(cell => cell && String(cell).trim()))
      .map((row, index) => ({
        id: index + 1,
        projectName:   (row[0] || '').trim(),
        engineerName:  (row[1] || '').trim(),
        cluster:       (row[2] || '').trim(),
        location:      (row[3] || '').trim(),
        activity:      (row[4] || '').trim(),
        materialType:  (row[5] || '').trim(),
        materialName:  (row[6] || '').trim(),
        materialSize:  (row[7] || '').trim(),
        specification: (row[8] || '').trim(),
        skuCode:       (row[9] || '').trim(),
        unitName:      (row[10] || '').trim(),
        contractorName:(row[14] || '').trim(),
      }));

    const uniqueValues = {
      projectNames:  [...new Set(projectData.map(d => d.projectName).filter(Boolean))].sort(),
      engineerNames: [...new Set(projectData.map(d => d.engineerName).filter(Boolean))].sort(),
      clusters:      [...new Set(projectData.map(d => d.cluster).filter(Boolean))].sort(),
      locations:     [...new Set(projectData.map(d => d.location).filter(Boolean))].sort(),
      activities:    [...new Set(projectData.map(d => d.activity).filter(Boolean))].sort(),
      materialTypes: [...new Set(projectData.map(d => d.materialType).filter(Boolean))].sort(),
      unitNames:     [...new Set(projectData.map(d => d.unitName).filter(Boolean))].sort(),
      contractors:   [...new Set(projectData.map(d => d.contractorName).filter(Boolean))].sort(),
    };

    const groupMap = (keyField, valField) => {
      const m = {};
      projectData.forEach(d => {
        if (!d[keyField] || !d[valField]) return;
        const k = d[keyField].toLowerCase();
        if (!m[k]) m[k] = new Set();
        m[k].add(d[valField]);
      });
      Object.keys(m).forEach(k => { m[k] = [...m[k]].sort(); });
      return m;
    };

    const projectToEngineers   = groupMap('projectName', 'engineerName');
    const typeToNames          = groupMap('materialType', 'materialName');
    const nameToSizes          = groupMap('materialName', 'materialSize');
    const nameToSpecs          = groupMap('materialName', 'specification');
    const clusterToLocations   = groupMap('cluster', 'location');
    const locationToActivities = groupMap('location', 'activity'); // ✅ NEW

    // Name + Size → SKU
    const nameAndSizeToSKU = {};
    projectData.forEach(d => {
      if (!d.materialName || !d.materialSize) return;
      const key = `${d.materialName.toLowerCase()}|||${d.materialSize.toLowerCase()}`;
      if (!nameAndSizeToSKU[key] && d.skuCode) nameAndSizeToSKU[key] = d.skuCode;
    });

    // SKU Code → Unit Name
    const skuCodeToUnit = {};
    projectData.forEach(d => {
      if (!d.skuCode || !d.unitName) return;
      const key = d.skuCode.toLowerCase();
      if (!skuCodeToUnit[key]) skuCodeToUnit[key] = d.unitName;
    });

    // ✅ Store stock map
    let stockMap = {};
    try {
      stockMap = await readStockMap();
    } catch (e) {
      console.error('⚠️ Paradise Store_Balance read failed:', e.message);
    }

    res.json({
      data: projectData,
      total: projectData.length,
      uniqueValues,
      maps: {
        projectToEngineers,
        typeToNames,
        nameToSizes,
        nameToSpecs,
        nameAndSizeToSKU,
        skuCodeToUnit,
        clusterToLocations,
        locationToActivities,
        stockMap,
      },
    });
  } catch (error) {
    console.error('Paradise project data error:', error);
    res.status(500).json({ error: 'Failed to load project data' });
  }
});

// ─── GET NEXT UID (Format: S0001) ────────────────────────
async function getNextUID() {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'Out_Data!B:B',
    });

    const uids = response.data.values?.flat() || [];
    const numbers = uids
      .map(uid => {
        const match = String(uid || '').trim().match(/^S(\d{4,})$/i);
        return match ? parseInt(match[1], 10) : null;
      })
      .filter(n => n !== null && !isNaN(n));

    const next = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
    return `S${String(next).padStart(4, '0')}`;
  } catch (err) {
    console.error('Paradise UID error:', err);
    throw new Error('Failed to generate UID');
  }
}

// ─── GET NEXT REQ NO (Format: sig0001) ───────────────────
async function getNextReqNo() {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'Out_Data!C:C',
    });

    const reqNos = response.data.values?.flat() || [];
    const numbers = reqNos
      .map(no => {
        const match = String(no || '').trim().match(/^sig(\d{4,})$/i);
        return match ? parseInt(match[1], 10) : null;
      })
      .filter(n => n !== null && !isNaN(n));

    const next = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
    return `sig${String(next).padStart(4, '0')}`;
  } catch (err) {
    console.error('Paradise ReqNo error:', err);
    throw new Error('Failed to generate req_no');
  }
}

// ─── SUBMIT REQUIREMENT → Out_Data (A → R) ───────────────
// ✅ BOQ update NAHI hota — sirf stock check + data save
// ✅ Purana form (activity upar, location item me) aur naya form
//    (location upar, activity item me) — dono chalenge
router.post('/submit-requirement', async (req, res) => {
  try {
    const {
      projectName,
      engineerName,
      cluster,
      location: topLocation,
      activity: topActivity,
      remark,          // Issue Slip No.
      items,
      contractorName,
    } = req.body;

    const isDevelopment = isDevelopmentCluster(cluster);

    if (!projectName) throw new Error('Project Name is required');
    if (!engineerName) throw new Error('Engineer Name is required');
    if (!cluster) throw new Error('Cluster is required');
    if (!remark) throw new Error('Issue Slip No. is required');
    if (!contractorName) throw new Error('Contractor Name is required');

    if (!Array.isArray(items) || items.length === 0) {
      throw new Error('At least one item is required');
    }

    // Har item ka final location + activity
    const finalItems = items.map((item, i) => {
      const location = String(item.location || topLocation || '').trim();
      const activity = isDevelopment ? '' : String(item.activity || topActivity || '').trim();

      if (!location) throw new Error(`Item ${i + 1}: Location is required`);
      if (!isDevelopment && !activity) throw new Error(`Item ${i + 1}: Activity is required`);
      if (!item.materialType || !item.materialName ||
          !item.materialSize || !item.specification ||
          !item.skuCode || !item.quantity || !item.unit ||
          !item.description) {
        throw new Error(`Item ${i + 1}: All fields are required`);
      }
      if (toNum(item.quantity) <= 0) {
        throw new Error(`Item ${i + 1}: Quantity 0 se zyada honi chahiye`);
      }
      return { ...item, location, activity };
    });

    // ✅ STOCK CHECK (Store_Balance Column I)
    const stockMap = await readStockMap();
    const requested = {};
    finalItems.forEach((item) => {
      const k = stockKey(item.skuCode, item.materialType, item.materialName, item.materialSize, item.specification);
      requested[k] = (requested[k] || 0) + toNum(item.quantity);
    });

    const stockErrors = [];
    const checked = new Set();
    finalItems.forEach((item, i) => {
      const k = stockKey(item.skuCode, item.materialType, item.materialName, item.materialSize, item.specification);
      if (checked.has(k)) return;
      checked.add(k);

      const has = Object.prototype.hasOwnProperty.call(stockMap, k);
      const stock = has ? stockMap[k] : 0;
      if (!has) {
        stockErrors.push(`Item ${i + 1} (${item.materialName} / ${item.skuCode}): Store_Balance me nahi mila`);
      } else if (requested[k] > stock) {
        stockErrors.push(`Item ${i + 1} (${item.materialName} / ${item.skuCode}): Stock sirf ${stock} hai, aap ${requested[k]} out kar rahe ho`);
      }
    });

    if (stockErrors.length > 0) {
      return res.status(400).json({
        error: `Stock kam hai:\n${stockErrors.join('\n')}`,
        stockErrors,
      });
    }

    const reqNo = await getNextReqNo();
    const firstUID = await getNextUID();
    const startUIDNumber = parseInt(firstUID.replace(/^S/i, ''), 10);

    const now = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false,
    }).replace(',', '');

    const values = finalItems.map((item, i) => {
      const uid = `S${String(startUIDNumber + i).padStart(4, '0')}`;
      return [
        now,                 // A - Timestamp
        uid,                 // B - UID
        reqNo,               // C - Req_No_1
        projectName,         // D - Project_Name_1
        engineerName,        // E - Project_Engineer_Name_1
        cluster,             // F - Cluster_1
        item.location,       // G - Location_1
        item.activity,       // H - Activity_1
        item.materialType,   // I - Material_Type_1
        item.materialName,   // J - Material_Name_1
        item.materialSize,   // K - Material_Size_1
        item.specification,  // L - Material_Specification_1
        item.skuCode,        // M - SKU_Code_1
        item.quantity,       // N - Qty_1
        item.unit,           // O - Unit_Name_1
        item.description,    // P - Description_Of_Work_1
        remark,              // Q - Issue Slip No.
        contractorName,      // R - Contractor Name
      ];
    });

    const colA = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'Out_Data!A:A',
    });
    const filledRows = colA.data.values ? colA.data.values.length : 0;
    const nextRow = Math.max(filledRows + 1, 2);

    await sheets.spreadsheets.values.update({
      spreadsheetId: SignatureParadiseSheetId,
      range: `Out_Data!A${nextRow}:R${nextRow + values.length - 1}`,
      valueInputOption: 'USER_ENTERED',
      resource: { values },
    });

    console.log(`✅ Paradise: ${values.length} item(s) → Out_Data (Row ${nextRow}) | ${reqNo}`);

    res.json({
      message: 'Paradise Requirement submitted successfully!',
      reqNo,
      itemCount: values.length,
    });

  } catch (error) {
    console.error('Paradise submit error:', error);
    res.status(400).json({ error: error.message });
  }
});

// ─── GET SITE ENGINEER DATA (Admin sees all) ─────────────
router.get('/site-engineer-data/:engineerName', async (req, res) => {
  try {
    const { engineerName } = req.params;

    if (!engineerName) {
      return res.status(400).json({ error: 'Engineer name is required' });
    }

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'Out_Data!A2:W',
    });

    const rows = response.data.values || [];
    const isAdmin = engineerName.toLowerCase() === 'admin';

    const filteredData = rows
      .map((row, index) => ({
        rowNumber: index + 2,
        uid: (row[1] || '').trim(),
        reqNo: (row[2] || '').trim(),
        projectName: (row[3] || '').trim(),
        engineerName: (row[4] || '').trim(),
        cluster: (row[5] || '').trim(),
        location: (row[6] || '').trim(),
        activity: (row[7] || '').trim(),
        materialType: (row[8] || '').trim(),
        materialName: (row[9] || '').trim(),
        materialSize: (row[10] || '').trim(),
        specification: (row[11] || '').trim(),
        skuCode: (row[12] || '').trim(),
        qty: (row[13] || '').trim(),
        unit: (row[14] || '').trim(),
        description: (row[15] || '').trim(),
        remark: (row[16] || '').trim(),
        plannedDate: (row[18] || '').trim(),
        sColumn: (row[18] || '').trim(),
        tColumn: (row[19] || '').trim(),
        existingStatus: (row[20] || '').trim(),
        existingQuantity: (row[21] || '').trim(),
        existingRemarks: (row[22] || '').trim(),
      }))
      .filter(item => {
        if (item.sColumn === '' || item.tColumn !== '') return false;
        if (isAdmin) return true;
        return item.engineerName.toLowerCase() === engineerName.toLowerCase();
      });

    res.json({
      success: true,
      data: filteredData,
      total: filteredData.length,
      isAdmin,
    });

  } catch (error) {
    console.error('Site Engineer data error:', error);
    res.status(500).json({ error: 'Failed to load data' });
  }
});

// ─── UPDATE SITE ENGINEER DATA (U, V, W columns) ─────────
router.post('/site-engineer-update', async (req, res) => {
  try {
    const { rowNumber, status, quantity, remarks } = req.body;

    if (!rowNumber) throw new Error('Row number is required');
    if (!status) throw new Error('Status is required');
    if (!quantity && quantity !== 0) throw new Error('Quantity is required');
    if (!remarks) throw new Error('Remarks is required');

    await sheets.spreadsheets.values.update({
      spreadsheetId: SignatureParadiseSheetId,
      range: `Out_Data!U${rowNumber}:W${rowNumber}`,
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: [[status, quantity, remarks]],
      },
    });

    res.json({
      success: true,
      message: 'Updated successfully!',
      rowNumber,
    });

  } catch (error) {
    console.error('Site Engineer update error:', error);
    res.status(400).json({ error: error.message });
  }
});

// ─── GET STORE INVENTORY ───────────────────────────────────
router.get('/store-inventory', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'Store_Balance!A3:J',
    });

    const rows = response.data.values || [];

    const inventory = rows
      .filter(row => row.some(cell => cell && String(cell).trim()))
      .map((row, index) => {
        const openingStock = parseFloat((row[6] || '0').toString().replace(/,/g, '')) || 0;
        const outData = parseFloat((row[7] || '0').toString().replace(/,/g, '')) || 0;
        const stockBalance = parseFloat((row[8] || '0').toString().replace(/,/g, '')) || 0;

        return {
          id: index + 1,
          skuCode:              (row[0] || '').trim(),
          materialType:         (row[1] || '').trim(),
          materialName:         (row[2] || '').trim(),
          materialSize:         (row[3] || '').trim(),
          materialSpecification:(row[4] || '').trim(),
          unit:                 (row[5] || '').trim(),
          openingStock,
          outData,
          stockBalance,
          availablePercent:     (row[9] || '').trim(),
        };
      });

    const uniqueValues = {
      materialTypes: [...new Set(inventory.map(d => d.materialType).filter(Boolean))].sort(),
      units:         [...new Set(inventory.map(d => d.unit).filter(Boolean))].sort(),
    };

    const stats = {
      total: inventory.length,
      inStock: inventory.filter(d => d.stockBalance > 0).length,
      outOfStock: inventory.filter(d => d.stockBalance === 0).length,
      totalOpeningStock: inventory.reduce((sum, d) => sum + d.openingStock, 0),
      totalOutData: inventory.reduce((sum, d) => sum + d.outData, 0),
      totalStockBalance: inventory.reduce((sum, d) => sum + d.stockBalance, 0),
    };

    res.json({
      success: true,
      data: inventory,
      total: inventory.length,
      uniqueValues,
      stats,
    });
  } catch (error) {
    console.error('Store inventory error:', error);
    res.status(500).json({ success: false, error: 'Failed to load store inventory' });
  }
});

// ─── GET BOQ_Qty DATA (A → M) ────────────────────────────
// A Cluster | B Location | C Activity | D Material Type | E Material Name
// F Material Size | G Material Specification | H SKU Code | I Unit_Name
// J BOQ Qty | K Revise BOQ | L Out Qty | M Balance
router.get('/boq-qty', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SignatureParadiseSheetId,
      range: 'BOQ_Qty!A2:M',
    });

    const rows = response.data.values || [];

    const num = (v) => {
      if (v === undefined || v === null || String(v).trim() === '') return null;
      const n = parseFloat(String(v).replace(/,/g, ''));
      return isNaN(n) ? null : n;
    };

    const boqData = rows
      .filter(row => row && row.some(cell => cell && String(cell).trim()))
      .map((row, index) => {
        const boqQty    = num(row[9])  ?? 0;   // J
        const reviseBOQ = num(row[10]) ?? 0;   // K
        const outQty    = num(row[11]) ?? 0;   // L
        const sheetBal  = num(row[12]);        // M

        const balance = sheetBal !== null
          ? sheetBal
          : (reviseBOQ > 0 ? reviseBOQ : boqQty) - outQty;

        return {
          id: index + 1,
          rowNumber:             index + 2,
          cluster:               (row[0] || '').trim(),  // A
          location:              (row[1] || '').trim(),  // B
          activity:              (row[2] || '').trim(),  // C
          materialType:          (row[3] || '').trim(),  // D
          materialName:          (row[4] || '').trim(),  // E
          materialSize:          (row[5] || '').trim(),  // F
          materialSpecification: (row[6] || '').trim(),  // G
          skuCode:               (row[7] || '').trim(),  // H
          unit:                  (row[8] || '').trim(),  // I
          boqQty,                                        // J
          reviseBOQ,                                     // K
          outQty,                                        // L
          balance,                                       // M
        };
      });

    const uniqueValues = {
      clusters:      [...new Set(boqData.map(d => d.cluster).filter(Boolean))].sort(),
      locations:     [...new Set(boqData.map(d => d.location).filter(Boolean))].sort(),
      activities:    [...new Set(boqData.map(d => d.activity).filter(Boolean))].sort(),
      materialTypes: [...new Set(boqData.map(d => d.materialType).filter(Boolean))].sort(),
      units:         [...new Set(boqData.map(d => d.unit).filter(Boolean))].sort(),
    };

    const stats = {
      total: boqData.length,
      totalBoqQty:    boqData.reduce((sum, d) => sum + d.boqQty, 0),
      totalOutQty:    boqData.reduce((sum, d) => sum + d.outQty, 0),
      totalReviseBOQ: boqData.reduce((sum, d) => sum + d.reviseBOQ, 0),
      totalBalance:   boqData.reduce((sum, d) => sum + d.balance, 0),
      available:      boqData.filter(d => d.balance > 0).length,
      exhausted:      boqData.filter(d => d.balance <= 0).length,
    };

    res.json({
      success: true,
      data: boqData,
      total: boqData.length,
      uniqueValues,
      stats,
    });
  } catch (error) {
    console.error('Paradise BOQ_Qty fetch error:', error);
    res.status(500).json({ success: false, error: 'Failed to load BOQ data' });
  }
});

module.exports = router;