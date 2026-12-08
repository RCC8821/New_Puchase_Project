

// // Dashboard.jsx
// import React, { useState, useEffect, useRef, useCallback } from 'react';
// import {
//   User, FileText, ShoppingCart, DollarSign, Package,
//   Truck, ChevronDown, LogOut, Menu, X, Users, Briefcase, HardHat,
//   ClipboardList
// } from 'lucide-react';
// import { useNavigate, useLocation, Outlet } from 'react-router-dom';

// import RequirementReceived from '../components/purchase/RequirementReceived';
// import ApproveRequired from '../components/purchase/ApproveRequired';
// import IndentToGetQuotation from '../components/purchase/IndentToGetQuotation';
// import BillingFMS from '../components/BillingFMS';
// import Take_Quotation from '../components/purchase/Take_Quotation';
// import Approval_Quotation from '../components/purchase/Approval_Quotation';
// import PO from '../components/purchase/PO';
// import Vendor_FollowUp_Material from '../components/purchase/Vendor_FollowUp_Material';
// import Material_Received from '../components/purchase/Material_Received';
// import Final_Material_Received from '../components/purchase/Final_Material_Received';
// import MRN from '../components/purchase/MRN';
// import BillCheckedData from '../components/purchase/BillCheckedData';
// import Vendor_followup_billing from '../components/purchase/Vendor_followup_billing';
// import Bill_Processing from '../components/purchase/Bill_Processing';
// import BillTallyData from '../components/purchase/BillTallyData';
// import Payment from '../components/purchase/Payment';
// import Bill_Checked_18Step from '../components/purchase/Bill_Checked_18Step';
// import ContractorPurchseForm from '../components/ContractorPurchase/ContractorPurchseForm';
// import OutStanding from '../components/purchase/OutStanding';
// import Advance_payment from '../components/purchase/Advance_payment';
// import No_Indent from '../components/purchase/No_Indent';  

// import Approvel1 from '../components/Labour/Approvel1';
// import LabourManagment from '../components/Labour/LabourManagment';
// import Approvel2 from '../components/Labour/Approvel2';
// import PaidAmount from '../components/Labour/PaidAmount';
// import LabourPDF from '../components/Labour/LabourPDF';
// import CompanyApprovel from '../components/Labour/CompanyApprovel';
// import OfficeLabourForm from '../components/purchase/OfficeLabourForm';

// import SiteApprovel from '../components/SiteExpenses/SiteApprovel';
// import SitePaidAmount from '../components/SiteExpenses/SitePaidAmount';

// import SignatureRequirement from '../components/purchase/SignatureRequirement';
// import HeritageDashboard from '../components/Heritage/HeritageDashboard';
// import HeritageRequirementForm from '../components/Heritage/HeritageRequirementForm';
// import LabourRequirementManagement from '../components/Labour/LabourRequirementManagement';

// // ✅ PARADISE COMPONENTS IMPORT
// import ParadiseDashboard from '../components/Paradise/ParadiseDashboard';
// import ParadiseOutForm from '../components/Paradise/ParadiseOutForm';
// import ParadiseStoreInventory from '../components/Paradise/ParadiseStoreInventory';
// import ParadiseSiteEngineer from '../components/Paradise/ParadiseSiteEngineer';
// import ParadiseBOQQty from '../components/Paradise/ParadiseBOQQty';

// const T = {
//   navy: '#1e293b', navyLight: '#334155', navyDark: '#0f172a',
//   gold: '#f59e0b', goldLight: '#fbbf24', goldDark: '#d97706',
//   bg: '#f8fafc', card: '#ffffff', text: '#1e293b',
//   textLight: '#64748b', textMuted: '#94a3b8',
//   border: '#e2e8f0', borderLight: '#f1f5f9',
//   success: '#10b981', danger: '#ef4444',
// };

// const Dashboard = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [userType, setUserType] = useState(null);
//   const [selectedPage, setSelectedPage] = useState('no-access');
//   const [navVisible, setNavVisible] = useState(true);

//   const navigate = useNavigate();
//   const location = useLocation();
//   const lastScrollY = useRef(0);
//   const mainRef = useRef(null);
//   const dropdownRef = useRef(null);

//   const isSiteEngineer = userType?.startsWith('SE_');
//   // ✅ UPDATED: Matches any Project Locked User (Signature Heritage, Shivayera Golden, etc.)
//   const isProjectLockedUser =
//     userType && /.+\s+prj\d+/i.test(userType);

//   // ── Purchase Pages ──
//   const allPurchasePages = [
//     { id: 'requirement-received', name: 'Requirement Received', icon: FileText, component: RequirementReceived, path: '/dashboard/requirement-received', allowedUserTypes: ['admin', 'Site Engineer', 'Material Received'] },
//     { id: 'approve-required', name: 'Approve Required', icon: Package, component: ApproveRequired, path: '/dashboard/approve-required', allowedUserTypes: ['admin', 'Ravindra Singh'] },
//     { id: 'indent-to-get-quotation', name: 'Indent (To Get Quotation)', icon: Truck, component: IndentToGetQuotation, path: '/dashboard/indent-to-get-quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'Take_Quotation', name: 'Take Quotation', icon: Truck, component: Take_Quotation, path: '/dashboard/Take_Quotation', allowedUserTypes: ['admin', 'Anjali Malviya', 'Neha Masani'] },
//     { id: 'Approval_Quotation', name: 'Approval Quotation', icon: Truck, component: Approval_Quotation, path: '/dashboard/Approval_Quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'PO', name: 'PO', icon: Truck, component: PO, path: '/dashboard/PO', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'Vendor_FollowUp_Material', name: 'Vendor Follow Up Material', icon: Truck, component: Vendor_FollowUp_Material, path: '/dashboard/Vendor_FollowUp_Material', allowedUserTypes: ['admin', 'Neha Masani'] },
//     { id: 'Material_Received', name: 'Material Received', icon: Truck, component: Material_Received, path: '/dashboard/Material_Received', allowedUserTypes: ['admin', 'Material Received', 'Neha Masani', 'Site Engineer', 'Signature Requirement'] },
//     { id: 'Final_Material_Received', name: 'Final Material Received', icon: Truck, component: Final_Material_Received, path: '/dashboard/Final_Material_Received', allowedUserTypes: ['admin', 'Final Material Received','Neha Masani'] },
//     { id: 'MRN', name: 'MRN', icon: Truck, component: MRN, path: '/dashboard/MRN', allowedUserTypes: ['admin', 'Varsha Kahar'] },
//     { id: 'Vendor_followup_billing', name: 'Vendor Followup Billing', icon: Truck, component: Vendor_followup_billing, path: '/dashboard/Vendor_followup_billing', allowedUserTypes: ['admin', 'Neha Masani'] },
//     { id: 'Bill_Processing', name: 'Bill Processing', icon: Truck, component: Bill_Processing, path: '/dashboard/Bill_Processing', allowedUserTypes: ['admin', 'Varsha Kahar'] },
//     { id: 'BillCheckedData', name: 'Bill Checked Data', icon: Truck, component: BillCheckedData, path: '/dashboard/BillCheckedData', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'BillTallyData', name: 'Bill Tally Data', icon: Truck, component: BillTallyData, path: '/dashboard/BillTallyData', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//     { id: 'Payment', name: 'Payment', icon: Truck, component: Payment, path: '/dashboard/Payment', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//     { id: 'Bill_Checked_18Step', name: 'Bill Checked 18 Step', icon: Truck, component: Bill_Checked_18Step, path: '/dashboard/Bill_Checked_18Step', allowedUserTypes: ['admin', 'Abhishek Sharma'] },
//     { id: 'contractor-purchase-form', name: 'Contractor Purchase Form', icon: FileText, component: ContractorPurchseForm, path: '/dashboard/contractor-purchase-form', allowedUserTypes: ['admin', 'Site Engineer', 'Material Received'] },
//     { id: 'outstanding', name: 'Without System Bill Entry', icon: DollarSign, component: OutStanding, path: '/dashboard/outstanding', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//     { id: 'Advance_payment', name: 'Advance Payment', icon: DollarSign, component: Advance_payment, path: '/dashboard/Advance_payment', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//     { id: 'No_Indent', name: 'No Indent', icon: Package, component: No_Indent, path: '/dashboard/No_Indent', allowedUserTypes: ['admin','Ravi Rajak'] },
//     { id: 'OfficeLabourForm', name: 'Office Labour Form', icon: HardHat, component: OfficeLabourForm, path: '/dashboard/OfficeLabourForm', allowedUserTypes: ['admin', 'Labour Form'] },
//   ];

//   const allLabourPages = [
//     { id: 'Approvel1', name: 'Labour Approval', icon: FileText, component: Approvel1, path: '/dashboard/Approvel1', allowedUserTypes: ['admin', 'Ravindra Singh'] },
//     { id: 'Labourmanagement', name: 'Labour Management', icon: FileText, component: LabourManagment, path: '/dashboard/Labourmanagement', allowedUserTypes: ['admin', 'Labour Managment', 'Labour Form'] },
//     { id: 'Deployed', name: 'Labour Deployed', icon: FileText, component: Approvel2, path: '/dashboard/Approvel2', allowedUserTypes: ['admin', 'Ashok Pandey'] },
//     { id: 'PaidAmount', name: 'Labour Payment', icon: FileText, component: PaidAmount, path: '/dashboard/PaidAmount', allowedUserTypes: ['admin', 'Govind Ram Nagar', 'Varsha Kahar'] },
//     { id: 'LabourPDF', name: 'Labour PDF', icon: FileText, component: LabourPDF, path: '/dashboard/LabourPDF', allowedUserTypes: ['admin', 'Varsha Kahar'] },
//     { id: 'CompanyApprovel', name: 'Company Labour Approvel', icon: ClipboardList, component: CompanyApprovel, path: '/dashboard/CompanyApprovel', allowedUserTypes: ['admin', 'Ravindra Singh'] },
//     { id: 'LabourRequirementManagement', name: 'Labour Req Management', icon: HardHat, component: LabourRequirementManagement, path: '/dashboard/LabourRequirementManagement', allowedUserTypes: ['admin', 'Labour Managment'] },
//   ];

//   const allSiteExpensesPages = [
//     { id: 'SiteApprovel', name: 'Site Approval', icon: FileText, component: SiteApprovel, path: '/dashboard/SiteApprovel', allowedUserTypes: ['admin', 'Ravindra Singh'] },
//     { id: 'SitePaidAmount', name: 'Site Paid Amount', icon: DollarSign, component: SitePaidAmount, path: '/dashboard/SitePaidAmount', allowedUserTypes: ['admin', 'Govind Ram Nagar', 'Varsha Kahar', 'Final Material Received'] },
//   ];

//   // ✅ MERGED - Heritage AND Paradise both inside single "JV Project" Dropdown
//   const allJvProjectPages = [
//     { id: 'heritage', name: 'Heritage', icon: Briefcase, component: HeritageDashboard, path: '/dashboard/heritage', allowedUserTypes: ['admin', 'Signature Requirement', 'Store Inventory'], allowSiteEngineer: true },
//     { id: 'heritage-requirement', name: 'Requirement Form', icon: ClipboardList, component: HeritageRequirementForm, path: '/dashboard/heritage/requirement-form', allowedUserTypes: ['admin', 'Signature Requirement'], allowSiteEngineer: true, allowProjectLocked: true },
//     // ✅ PARADISE ENTRY POINT
//     { id: 'paradise', name: 'Paradise', icon: Briefcase, component: ParadiseDashboard, path: '/dashboard/paradise', allowedUserTypes: ['admin', 'Signature Requirement', 'Store Inventory'], allowSiteEngineer: true },
//   ];

//   const getPurchasePages = () => {
//     if (isProjectLockedUser) return [];
//     return allPurchasePages.filter((p) => p.allowedUserTypes.includes(userType));
//   };

//   const getLabourPages = () => {
//     if (isProjectLockedUser) return [];
//     return allLabourPages.filter((p) => p.allowedUserTypes.includes(userType));
//   };

//   const getSiteExpensesPages = () => {
//     if (isProjectLockedUser) return [];
//     return allSiteExpensesPages.filter((p) => p.allowedUserTypes.includes(userType));
//   };

//   const getJvProjectPages = () =>
//     allJvProjectPages.filter((p) => {
//       if (p.allowedUserTypes.includes(userType)) return true;
//       if (p.allowSiteEngineer && isSiteEngineer) return true;
//       if (p.allowProjectLocked && isProjectLockedUser) return true;
//       return false;
//     });

//   const getAllowedPages = () => [
//     ...getPurchasePages(),
//     ...getLabourPages(),
//     ...getSiteExpensesPages(),
//     ...getJvProjectPages(),
//   ];

//   const menuItems = [
//     { id: 'purchase', name: 'Purchase FMS', icon: ShoppingCart, pages: getPurchasePages() },
//     { id: 'labour', name: 'Labour', icon: Users, pages: getLabourPages() },
//     { id: 'siteExpenses', name: 'Site Expenses', icon: DollarSign, pages: getSiteExpensesPages() },
//     { id: 'jvProject', name: 'JV Project', icon: Briefcase, pages: getJvProjectPages() },
//     ...(!isProjectLockedUser ? [{
//       id: 'sheet',
//       name: 'Sheet Link',
//       icon: FileText,
//       url: 'https://docs.google.com/spreadsheets/d/1svBFfbW-8p2ZJErndJE1ACKFnmYlozCqeeBBBcGlHQ4/edit?gid=0#gid=0',
//       pages: [],
//     }] : []),
//   ];

//   const pageContent = {
//     'requirement-received': 'Requirement Form',
//     'approve-required': 'Approve Required',
//     'indent-to-get-quotation': 'Indent (To Get Quotation)',
//     Take_Quotation: 'Take Quotation',
//     Approval_Quotation: 'Approval Quotation',
//     PO: 'PO',
//     Vendor_FollowUp_Material: 'Vendor Follow Up Material',
//     Material_Received: 'Material Received',
//     Final_Material_Received: 'Final Material Received',
//     MRN: 'MRN',
//     Vendor_followup_billing: 'Vendor Followup Billing',
//     Bill_Processing: 'Bill Processing',
//     BillCheckedData: 'Bill Checked Data',
//     BillTallyData: 'Bill Tally Data',
//     Payment: 'Payment',
//     Bill_Checked_18Step: 'Bill Checked 18 Step',
//     'contractor-purchase-form': 'Contractor Purchase Form',
//     outstanding: 'Without System Bill Entry',
//     Advance_payment: 'Advance Payment',
//     No_Indent: 'No Indent',    
//     OfficeLabourForm: 'Office Labour Form',
//     'LabourRequirementManagement': 'Labour Requirement Management',
//     Approvel1: 'Labour Approval',
//     Labourmanagement: 'Labour Management',
//     Deployed: 'Labour Deployed',
//     PaidAmount: 'Labour Payment',
//     LabourPDF: 'Labour PDF',
//     CompanyApprovel: 'Company Labour Attendance',
//     SiteApprovel: 'Site Approval',
//     SitePaidAmount: 'Site Paid Amount',
//     'no-access': 'No Access',

//     // Heritage / Project
//     'heritage': 'JV Project — Heritage',
//     'heritage-signature': 'Heritage Out Material',
//     'heritage-store': 'Heritage — Store Inventory',
//     'heritage-site': 'Heritage — Site Engineer',
//     'heritage-requirement': 'Requirement Form',
//     'heritage-boq': 'Heritage — BOQ Quantity',

//     // ✅ Paradise
//     'paradise': 'JV Project — Paradise',
//     'paradise-out-form': 'Paradise — Store Item Out Form',
//     'paradise-store': 'Paradise — Store Inventory',
//     'paradise-site': 'Paradise — Site Engineer',
//     'paradise-boq': 'Paradise — BOQ Quantity',
//   };

//   const handleScroll = useCallback(() => {
//     const el = mainRef.current;
//     if (!el) return;
//     const currentY = el.scrollTop;
//     if (currentY > lastScrollY.current && currentY > 60) {
//       setNavVisible(false);
//       setOpenDropdown(null);
//     } else {
//       setNavVisible(true);
//     }
//     lastScrollY.current = currentY;
//   }, []);

//   useEffect(() => {
//     const handleClick = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener('mousedown', handleClick);
//     return () => document.removeEventListener('mousedown', handleClick);
//   }, []);

//   useEffect(() => {
//     const stored = sessionStorage.getItem('userType');
//     if (stored) setUserType(stored);
//     else navigate('/');
//   }, [navigate]);

//   useEffect(() => {
//     if (!userType) return;
//     const allowed = getAllowedPages();

//     if (allowed.length === 0) {
//       setSelectedPage('no-access');
//       return;
//     }

//     const current = allowed.find((p) => location.pathname === p.path);
//     if (current) {
//       setSelectedPage(current.id);
//       return;
//     }

//     // Heritage sub-routes
//     if (location.pathname === '/dashboard/heritage/signature-form') { setSelectedPage('heritage-signature'); return; }
//     if (location.pathname === '/dashboard/heritage/store-inventory') { setSelectedPage('heritage-store'); return; }
//     if (location.pathname === '/dashboard/heritage/site-engineer') { setSelectedPage('heritage-site'); return; }
//     if (location.pathname === '/dashboard/heritage/boq-qty') { setSelectedPage('heritage-boq'); return; }

//     // ✅ Paradise sub-routes
//     if (location.pathname === '/dashboard/paradise/out-form') { setSelectedPage('paradise-out-form'); return; }
//     if (location.pathname === '/dashboard/paradise/store-inventory') { setSelectedPage('paradise-store'); return; }
//     if (location.pathname === '/dashboard/paradise/site-engineer') { setSelectedPage('paradise-site'); return; }
//     if (location.pathname === '/dashboard/paradise/boq-qty') { setSelectedPage('paradise-boq'); return; }

//     setSelectedPage(allowed[0].id);
//     navigate(allowed[0].path);
//   }, [userType, location.pathname]);

//   const selectPage = (page) => {
//     setSelectedPage(page.id);
//     setOpenDropdown(null);
//     setIsMobileMenuOpen(false);
//     navigate(page.path);
//   };

//   const handleLogout = () => {
//     sessionStorage.clear();
//     navigate('/');
//   };

//   // ✅ Component Mapping (including Paradise sub-routes)
//   const getCurrentComponent = () => {
//     if (selectedPage === 'paradise-out-form') return ParadiseOutForm;
//     if (selectedPage === 'paradise-store') return ParadiseStoreInventory;
//     if (selectedPage === 'paradise-site') return ParadiseSiteEngineer;
//     if (selectedPage === 'paradise-boq') return ParadiseBOQQty;

//     const all = getAllowedPages();
//     const found = all.find((p) => p.id === selectedPage);
//     return found?.component || null;
//   };

//   const CurrentComponent = getCurrentComponent();

//   const isHeritageSubRoute = [
//     'heritage-signature',
//     'heritage-store',
//     'heritage-site',
//     'heritage-boq',
//   ].includes(selectedPage);

//   const isParadiseSubRoute = [
//     'paradise-out-form',
//     'paradise-store',
//     'paradise-site',
//     'paradise-boq',
//   ].includes(selectedPage);

//   const displayName = isSiteEngineer
//     ? userType.replace('SE_', '')
//     : isProjectLockedUser
//       ? userType
//       : userType;

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: T.bg,
//       fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
//     }}>
//       {/* ═══════════════════ NAVBAR ═══════════════════ */}
//       <nav
//         ref={dropdownRef}
//         style={{
//           position: 'fixed',
//           top: 0, left: 0, right: 0,
//           zIndex: 100,
//           background: T.navy,
//           borderBottom: `2px solid ${T.gold}`,
//           transform: navVisible ? 'translateY(0)' : 'translateY(-100%)',
//           transition: 'transform 0.3s ease',
//         }}
//       >
//         <div style={{
//           width: '100%', padding: '0 16px',
//           display: 'flex', alignItems: 'center',
//           justifyContent: 'space-between', height: 56,
//         }}>
//           {/* Logo */}
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//             <div style={{
//               width: 34, height: 34, borderRadius: 8,
//               background: 'white', display: 'flex',
//               alignItems: 'center', justifyContent: 'center',
//               boxShadow: `0 0 0 2px ${T.gold}40`,
//             }}>
//               <img src="/rcc-logo.png" alt="RCC"
//                 style={{ width: 22, height: 22, objectFit: 'contain' }}
//                 onError={(e) => {
//                   e.currentTarget.style.display = 'none';
//                   e.currentTarget.parentElement.innerHTML =
//                     `<span style="font-size:12px;font-weight:800;color:${T.navy}">RCC</span>`;
//                 }}
//               />
//             </div>
//             <span style={{ color: 'white', fontSize: 15, fontWeight: 700, letterSpacing: 0.5 }}>
//               RCC <span style={{ color: T.gold }}>SYSTEMS</span>
//             </span>
//           </div>

//           {/* Desktop Menu */}
//           <div className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
//             {menuItems.map((menu) => {
//               if (menu.url) {
//                 return (
//                   <a key={menu.id} href={menu.url} target="_blank" rel="noopener noreferrer"
//                     style={{
//                       display: 'flex', alignItems: 'center', gap: 5,
//                       padding: '6px 12px', borderRadius: 6,
//                       color: '#cbd5e1', fontSize: 12, fontWeight: 500,
//                       textDecoration: 'none', transition: 'all 0.2s',
//                     }}
//                   >
//                     <menu.icon size={14} />{menu.name}
//                   </a>
//                 );
//               }
//               if (menu.pages.length === 0) return null;

//               const isActive = menu.pages.some((p) => p.id === selectedPage) ||
//                 (menu.id === 'jvProject' && (isHeritageSubRoute || isParadiseSubRoute));
//               const isOpen = openDropdown === menu.id;

//               return (
//                 <div key={menu.id} style={{ position: 'relative' }}>
//                   <button
//                     onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
//                     style={{
//                       display: 'flex', alignItems: 'center', gap: 5,
//                       padding: '6px 12px', borderRadius: 6,
//                       border: isActive ? `1px solid ${T.gold}50` : '1px solid transparent',
//                       background: isActive ? `${T.gold}15` : 'transparent',
//                       color: isActive ? T.goldLight : '#cbd5e1',
//                       fontSize: 12, fontWeight: isActive ? 600 : 500,
//                       cursor: 'pointer',
//                     }}
//                   >
//                     <menu.icon size={14} />{menu.name}
//                     <ChevronDown size={12} style={{
//                       transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
//                       transition: 'transform 0.2s',
//                     }} />
//                   </button>

//                   {isOpen && (
//                     <div style={{
//                       position: 'absolute', top: '100%', left: 0, marginTop: 6,
//                       minWidth: 220, maxHeight: 400, overflowY: 'auto',
//                       background: 'white', borderRadius: 8,
//                       border: `1px solid ${T.border}`,
//                       boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
//                       padding: '4px 0', zIndex: 200,
//                     }}>
//                       {menu.pages.map((page) => {
//                         const isPageActive = selectedPage === page.id;
//                         return (
//                           <button key={page.id}
//                             onClick={() => selectPage(page)}
//                             style={{
//                               width: '100%', display: 'flex', alignItems: 'center',
//                               gap: 8, padding: '8px 14px', border: 'none',
//                               background: isPageActive ? `${T.gold}12` : 'transparent',
//                               color: isPageActive ? T.goldDark : T.text,
//                               fontSize: 12, fontWeight: isPageActive ? 600 : 400,
//                               cursor: 'pointer',
//                               borderLeft: isPageActive
//                                 ? `3px solid ${T.gold}`
//                                 : '3px solid transparent',
//                               textAlign: 'left',
//                             }}
//                           >
//                             <page.icon size={13} style={{ color: isPageActive ? T.gold : T.textMuted }} />
//                             {page.name}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Right Side */}
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//             <div className="desktop-menu" style={{
//               display: 'flex', alignItems: 'center', gap: 6,
//               padding: '5px 10px', borderRadius: 6,
//               background: 'rgba(255,255,255,0.08)',
//             }}>
//               <div style={{
//                 width: 26, height: 26, borderRadius: 6,
//                 background: `linear-gradient(135deg, ${T.gold}, ${T.goldDark})`,
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//               }}>
//                 {isSiteEngineer ? (
//                   <HardHat size={13} color={T.navyDark} />
//                 ) : isProjectLockedUser ? (
//                   <Briefcase size={13} color={T.navyDark} />
//                 ) : (
//                   <User size={13} color={T.navyDark} />
//                 )}
//               </div>
//               <span style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 500 }}>
//                 {displayName || 'Guest'}
//                 {isSiteEngineer && (
//                   <span style={{
//                     marginLeft: 6, fontSize: 9, color: T.gold,
//                     background: `${T.gold}20`, padding: '2px 6px',
//                     borderRadius: 8, fontWeight: 600,
//                   }}>ENGINEER</span>
//                 )}
//                 {isProjectLockedUser && (
//                   <span style={{
//                     marginLeft: 6, fontSize: 9, color: T.gold,
//                     background: `${T.gold}20`, padding: '2px 6px',
//                     borderRadius: 8, fontWeight: 600,
//                   }}>PROJECT</span>
//                 )}
//               </span>
//             </div>

//             <button onClick={handleLogout} style={{
//               display: 'flex', alignItems: 'center', gap: 5,
//               padding: '6px 12px', borderRadius: 6,
//               border: '1px solid rgba(239,68,68,0.3)',
//               background: 'rgba(239,68,68,0.1)',
//               color: '#fca5a5', fontSize: 12, fontWeight: 500,
//               cursor: 'pointer',
//             }}>
//               <LogOut size={13} />
//               <span className="desktop-menu">Logout</span>
//             </button>

//             <button className="mobile-menu-btn"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               style={{
//                 display: 'none', padding: 6, borderRadius: 6,
//                 border: 'none', background: 'rgba(255,255,255,0.1)',
//                 color: 'white', cursor: 'pointer',
//               }}
//             >
//               {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div style={{
//             background: T.navyDark,
//             borderTop: `1px solid ${T.navyLight}`,
//             padding: '12px 16px 16px',
//             maxHeight: '70vh',
//             overflowY: 'auto',
//           }}>
//             <div style={{
//               display: 'flex', alignItems: 'center', gap: 10,
//               padding: '10px 12px', borderRadius: 8,
//               background: 'rgba(255,255,255,0.05)', marginBottom: 12,
//             }}>
//               <div style={{
//                 width: 32, height: 32, borderRadius: 8,
//                 background: `linear-gradient(135deg, ${T.gold}, ${T.goldDark})`,
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//               }}>
//                 {isSiteEngineer ? (
//                   <HardHat size={16} color={T.navyDark} />
//                 ) : isProjectLockedUser ? (
//                   <Briefcase size={16} color={T.navyDark} />
//                 ) : (
//                   <User size={16} color={T.navyDark} />
//                 )}
//               </div>
//               <div style={{ display: 'flex', flexDirection: 'column' }}>
//                 <span style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 500 }}>
//                   {displayName || 'Guest'}
//                 </span>
//                 {isSiteEngineer && (
//                   <span style={{ fontSize: 10, color: T.gold, fontWeight: 600 }}>SITE ENGINEER</span>
//                 )}
//                 {isProjectLockedUser && (
//                   <span style={{ fontSize: 10, color: T.gold, fontWeight: 600 }}>PROJECT USER</span>
//                 )}
//               </div>
//             </div>

//             {menuItems.map((menu) => {
//               if (menu.url) {
//                 return (
//                   <a key={menu.id} href={menu.url} target="_blank" rel="noopener noreferrer"
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     style={{
//                       display: 'flex', alignItems: 'center', gap: 10,
//                       padding: '10px 12px', borderRadius: 8,
//                       color: '#cbd5e1', fontSize: 14,
//                       textDecoration: 'none', marginBottom: 2,
//                     }}
//                   >
//                     <menu.icon size={18} />{menu.name}
//                   </a>
//                 );
//               }
//               if (menu.pages.length === 0) return null;
//               const isOpen = openDropdown === menu.id;
//               const isActive = menu.pages.some((p) => p.id === selectedPage) ||
//                 (menu.id === 'jvProject' && (isHeritageSubRoute || isParadiseSubRoute));

//               return (
//                 <div key={menu.id} style={{ marginBottom: 4 }}>
//                   <button
//                     onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
//                     style={{
//                       width: '100%', display: 'flex', alignItems: 'center',
//                       gap: 10, padding: '10px 12px', borderRadius: 8,
//                       border: 'none',
//                       background: isActive ? `${T.gold}15` : 'transparent',
//                       color: isActive ? T.goldLight : '#cbd5e1',
//                       fontSize: 14, fontWeight: isActive ? 600 : 400,
//                       cursor: 'pointer', textAlign: 'left',
//                     }}
//                   >
//                     <menu.icon size={18} />
//                     <span style={{ flex: 1 }}>{menu.name}</span>
//                     <ChevronDown size={16} style={{
//                       transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
//                       transition: 'transform 0.2s',
//                     }} />
//                   </button>
//                   {isOpen && (
//                     <div style={{
//                       marginLeft: 16, marginTop: 4,
//                       borderLeft: `2px solid ${T.navyLight}`,
//                       paddingLeft: 12,
//                     }}>
//                       {menu.pages.map((page) => {
//                         const isPageActive = selectedPage === page.id;
//                         return (
//                           <button key={page.id}
//                             onClick={() => selectPage(page)}
//                             style={{
//                               width: '100%', display: 'flex', alignItems: 'center',
//                               gap: 8, padding: '8px 10px', borderRadius: 6,
//                               border: 'none',
//                               background: isPageActive ? `${T.gold}20` : 'transparent',
//                               color: isPageActive ? T.goldLight : '#94a3b8',
//                               fontSize: 13, fontWeight: isPageActive ? 600 : 400,
//                               cursor: 'pointer', textAlign: 'left', marginBottom: 2,
//                             }}
//                           >
//                             <page.icon size={14} />{page.name}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </nav>

//       {/* ═══════════════════ MAIN CONTENT ═══════════════════ */}
//       <div
//         ref={mainRef}
//         onScroll={handleScroll}
//         style={{
//           paddingTop: 56,
//           height: '100vh',
//           overflowY: 'auto',
//         }}
//       >
//         <div style={{ width: '100%', padding: '12px 12px 40px' }}>
//           <div style={{
//             display: 'flex', alignItems: 'center',
//             justifyContent: 'space-between', marginBottom: 12,
//           }}>
//             <div>
//               <h1 style={{ fontSize: 18, fontWeight: 700, color: T.navy, margin: 0 }}>
//                 {pageContent[selectedPage] || 'Page Not Found'}
//               </h1>
//               <div style={{
//                 width: 36, height: 3,
//                 background: T.gold, borderRadius: 3, marginTop: 6,
//               }} />
//             </div>
//           </div>

//           <div style={{ width: '100%', minHeight: 'calc(100vh - 120px)' }}>
//             {isHeritageSubRoute || isParadiseSubRoute ? (
//               <Outlet />
//             ) : CurrentComponent ? (
//               <CurrentComponent selectedPage={selectedPage} />
//             ) : (
//               <div style={{
//                 display: 'flex', flexDirection: 'column',
//                 alignItems: 'center', justifyContent: 'center',
//                 height: 300, background: T.card,
//                 borderRadius: 10, border: `1px solid ${T.border}`,
//                 color: T.textMuted,
//               }}>
//                 <Package size={48} style={{ marginBottom: 16, color: T.border }} />
//                 <p style={{ fontSize: 16, fontWeight: 500, color: T.textLight }}>
//                   {selectedPage === 'no-access'
//                     ? 'You do not have access to any pages.'
//                     : 'Page not found'}
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {isMobileMenuOpen && (
//         <div
//           onClick={() => setIsMobileMenuOpen(false)}
//           style={{
//             position: 'fixed', inset: 0,
//             background: 'rgba(0,0,0,0.3)', zIndex: 50,
//           }}
//         />
//       )}

//       <style>{`
//         @media (max-width: 900px) {
//           .desktop-menu { display: none !important; }
//           .mobile-menu-btn { display: flex !important; }
//         }
//         @media (min-width: 901px) {
//           .mobile-menu-btn { display: none !important; }
//         }
//         ::-webkit-scrollbar { width: 6px; }
//         ::-webkit-scrollbar-track { background: ${T.bg}; }
//         ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 6px; }
//         ::-webkit-scrollbar-thumb:hover { background: ${T.textMuted}; }
//       `}</style>
//     </div>
//   );
// };

// export default Dashboard;







// Dashboard.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  User, FileText, ShoppingCart, DollarSign, Package,
  Truck, ChevronDown, LogOut, Menu, X, Users, Briefcase, HardHat,
  ClipboardList
} from 'lucide-react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

import RequirementReceived from '../components/purchase/RequirementReceived';
import ApproveRequired from '../components/purchase/ApproveRequired';
import IndentToGetQuotation from '../components/purchase/IndentToGetQuotation';
import BillingFMS from '../components/BillingFMS';
import Take_Quotation from '../components/purchase/Take_Quotation';
import Approval_Quotation from '../components/purchase/Approval_Quotation';
import PO from '../components/purchase/PO';
import Vendor_FollowUp_Material from '../components/purchase/Vendor_FollowUp_Material';
import Material_Received from '../components/purchase/Material_Received';
import Final_Material_Received from '../components/purchase/Final_Material_Received';
import MRN from '../components/purchase/MRN';
import BillCheckedData from '../components/purchase/BillCheckedData';
import Vendor_followup_billing from '../components/purchase/Vendor_followup_billing';
import Bill_Processing from '../components/purchase/Bill_Processing';
import BillTallyData from '../components/purchase/BillTallyData';
import Payment from '../components/purchase/Payment';
import Bill_Checked_18Step from '../components/purchase/Bill_Checked_18Step';
import ContractorPurchseForm from '../components/ContractorPurchase/ContractorPurchseForm';
import OutStanding from '../components/purchase/OutStanding';
import Advance_payment from '../components/purchase/Advance_payment';
import AdvancePettyCash from '../components/purchase/AdvancePettyCash';
import PettyCashApproval from '../components/purchase/PettyCashApproval';
import No_Indent from '../components/purchase/No_Indent';

import Approvel1 from '../components/Labour/Approvel1';
import LabourManagment from '../components/Labour/LabourManagment';
import Approvel2 from '../components/Labour/Approvel2';
import PaidAmount from '../components/Labour/PaidAmount';
import LabourPDF from '../components/Labour/LabourPDF';
import CompanyApprovel from '../components/Labour/CompanyApprovel';
import OfficeLabourForm from '../components/purchase/OfficeLabourForm';

import SiteApprovel from '../components/SiteExpenses/SiteApprovel';
import SitePaidAmount from '../components/SiteExpenses/SitePaidAmount';

import SignatureRequirement from '../components/purchase/SignatureRequirement';
import HeritageDashboard from '../components/Heritage/HeritageDashboard';
import HeritageRequirementForm from '../components/Heritage/HeritageRequirementForm';
import LabourRequirementManagement from '../components/Labour/LabourRequirementManagement';

// ✅ PARADISE COMPONENTS IMPORT
import ParadiseDashboard from '../components/Paradise/ParadiseDashboard';
import ParadiseOutForm from '../components/Paradise/ParadiseOutForm';
import ParadiseStoreInventory from '../components/Paradise/ParadiseStoreInventory';
import ParadiseSiteEngineer from '../components/Paradise/ParadiseSiteEngineer';
import ParadiseBOQQty from '../components/Paradise/ParadiseBOQQty';

// ✅ SHIVAYERA GOLDEN COMPONENTS IMPORT
import ShivayeraDashboard from '../components/Shivayera/ShivayeraDashboard';
import ShivayeraOutForm from '../components/Shivayera/ShivayeraOutForm';
import ShivayeraStoreInventory from '../components/Shivayera/ShivayeraStoreInventory';
import ShivayeraSiteEngineer from '../components/Shivayera/ShivayeraSiteEngineer';
import ShivayeraBOQQty from '../components/Shivayera/ShivayeraBOQQty';

// ✅ Vendor list (Petty Cash user auto-detect ke liye)
import { useGetAdvanceDropdownDataQuery, useGetPettyCashPersonsQuery } from '../redux/advanceSlice';

const T = {
  navy: '#1e293b', navyLight: '#334155', navyDark: '#0f172a',
  gold: '#f59e0b', goldLight: '#fbbf24', goldDark: '#d97706',
  bg: '#f8fafc', card: '#ffffff', text: '#1e293b',
  textLight: '#64748b', textMuted: '#94a3b8',
  border: '#e2e8f0', borderLight: '#f1f5f9',
  success: '#10b981', danger: '#ef4444',
};

// ✅ Petty Cash approval karne wale ka userType (Users sheet Column C me yahi likho)
const PETTY_CASH_APPROVER_TYPE = 'Petty Cash Approval';

const Dashboard = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userType, setUserType] = useState(null);
  const [selectedPage, setSelectedPage] = useState('no-access');
  const [navVisible, setNavVisible] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const lastScrollY = useRef(0);
  const mainRef = useRef(null);
  const dropdownRef = useRef(null);

  const isSiteEngineer = userType?.startsWith('SE_');
  const isProjectLockedUser =
    userType && /.+\s+prj\d+/i.test(userType);

  // ✅ Petty Cash User = jiska login naam Vendor list (Advance_Dropdown_Data Column B) me hai
  const normName = (v) => String(v || '').replace(/[\s\u00A0]+/g, ' ').trim().toLowerCase();

  const { data: dropdownRes, isLoading: vendorsLoadingA } =
    useGetAdvanceDropdownDataQuery(undefined, { skip: !userType });
  const { data: pettyPersonsRes, isLoading: vendorsLoadingB } =
    useGetPettyCashPersonsQuery(undefined, { skip: !userType });
  const vendorsLoading = vendorsLoadingA || vendorsLoadingB;

  const pettyNames = [
    ...(dropdownRes?.data?.vendorFirms || []),
    ...(pettyPersonsRes?.data || []),
  ].map(normName);

  const isPettyCashUser =
    !!userType &&
    normName(userType) !== 'admin' &&
    pettyNames.includes(normName(userType));

  // ── Purchase Pages ──
  const allPurchasePages = [
    { id: 'requirement-received', name: 'Requirement Received', icon: FileText, component: RequirementReceived, path: '/dashboard/requirement-received', allowedUserTypes: ['admin', 'Site Engineer', 'Material Received'] },
    { id: 'approve-required', name: 'Approve Required', icon: Package, component: ApproveRequired, path: '/dashboard/approve-required', allowedUserTypes: ['admin', 'Ravindra Singh','Ashok Pandey'] },
    { id: 'indent-to-get-quotation', name: 'Indent (To Get Quotation)', icon: Truck, component: IndentToGetQuotation, path: '/dashboard/indent-to-get-quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'Take_Quotation', name: 'Take Quotation', icon: Truck, component: Take_Quotation, path: '/dashboard/Take_Quotation', allowedUserTypes: ['admin', 'Anjali Malviya', 'Neha Masani'] },
    { id: 'Approval_Quotation', name: 'Approval Quotation', icon: Truck, component: Approval_Quotation, path: '/dashboard/Approval_Quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'PO', name: 'PO', icon: Truck, component: PO, path: '/dashboard/PO', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'Vendor_FollowUp_Material', name: 'Vendor Follow Up Material', icon: Truck, component: Vendor_FollowUp_Material, path: '/dashboard/Vendor_FollowUp_Material', allowedUserTypes: ['admin', 'Neha Masani'] },
    { id: 'Material_Received', name: 'Material Received', icon: Truck, component: Material_Received, path: '/dashboard/Material_Received', allowedUserTypes: ['admin', 'Material Received', 'Neha Masani', 'Site Engineer', 'Signature Requirement', 'Signature Heritage PRJ024', 'Signature Paradise PRJ028', 'Shivayera Golden Signature PRJ032'] },
    { id: 'Final_Material_Received', name: 'Final Material Received', icon: Truck, component: Final_Material_Received, path: '/dashboard/Final_Material_Received', allowedUserTypes: ['admin', 'Neha Masani'] },
    { id: 'MRN', name: 'MRN', icon: Truck, component: MRN, path: '/dashboard/MRN', allowedUserTypes: ['admin', 'Varsha Kahar'] },
    { id: 'Vendor_followup_billing', name: 'Vendor Followup Billing', icon: Truck, component: Vendor_followup_billing, path: '/dashboard/Vendor_followup_billing', allowedUserTypes: ['admin', 'Neha Masani'] },
    { id: 'Bill_Processing', name: 'Bill Processing', icon: Truck, component: Bill_Processing, path: '/dashboard/Bill_Processing', allowedUserTypes: ['admin', 'Varsha Kahar'] },
    { id: 'BillCheckedData', name: 'Bill Checked Data', icon: Truck, component: BillCheckedData, path: '/dashboard/BillCheckedData', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'BillTallyData', name: 'Bill Tally Data', icon: Truck, component: BillTallyData, path: '/dashboard/BillTallyData', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
    { id: 'Payment', name: 'Payment', icon: Truck, component: Payment, path: '/dashboard/Payment', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
    { id: 'Bill_Checked_18Step', name: 'Bill Checked 18 Step', icon: Truck, component: Bill_Checked_18Step, path: '/dashboard/Bill_Checked_18Step', allowedUserTypes: ['admin', 'Abhishek Sharma'] },
    { id: 'contractor-purchase-form', name: 'Contractor Purchase Form', icon: FileText, component: ContractorPurchseForm, path: '/dashboard/contractor-purchase-form', allowedUserTypes: ['admin', 'Site Engineer', 'Material Received'] },
    { id: 'outstanding', name: 'Without System Bill Entry', icon: DollarSign, component: OutStanding, path: '/dashboard/outstanding', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
    { id: 'Advance_payment', name: 'Advance Payment', icon: DollarSign, component: Advance_payment, path: '/dashboard/Advance_payment', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },

    // ✅ Petty Cash — Bill Entry (Vendor list wale users ko automatic)
    { id: 'advance-petty-cash', name: 'Advance Petty Cash', icon: DollarSign, component: AdvancePettyCash, path: '/dashboard/advance-petty-cash', allowedUserTypes: ['admin'], allowPettyCash: true },
    // ✅ Petty Cash — Approval (Users sheet me userType = "Petty Cash Approval")
  { id: 'petty-cash-approval', name: 'Petty Cash Approval', icon: ClipboardList, component: PettyCashApproval, path: '/dashboard/petty-cash-approval', allowedUserTypes: ['admin', PETTY_CASH_APPROVER_TYPE, 'Govind Ram Nagar', 'Ashok Pandey'] },

    { id: 'No_Indent', name: 'No Indent', icon: Package, component: No_Indent, path: '/dashboard/No_Indent', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'OfficeLabourForm', name: 'Office Labour Form', icon: HardHat, component: OfficeLabourForm, path: '/dashboard/OfficeLabourForm', allowedUserTypes: ['admin', 'Labour Form'] },
  ];

  const allLabourPages = [
    { id: 'Approvel1', name: 'Labour Approval', icon: FileText, component: Approvel1, path: '/dashboard/Approvel1', allowedUserTypes: ['admin', 'Ravindra Singh'] },
    { id: 'Labourmanagement', name: 'Labour Management', icon: FileText, component: LabourManagment, path: '/dashboard/Labourmanagement', allowedUserTypes: ['admin', 'Labour Managment', 'Labour Form'] },
    { id: 'Deployed', name: 'Labour Deployed', icon: FileText, component: Approvel2, path: '/dashboard/Approvel2', allowedUserTypes: ['admin', 'Ashok Pandey'] },
    { id: 'PaidAmount', name: 'Labour Payment', icon: FileText, component: PaidAmount, path: '/dashboard/PaidAmount', allowedUserTypes: ['admin', 'Govind Ram Nagar', 'Varsha Kahar'] },
    { id: 'LabourPDF', name: 'Labour PDF', icon: FileText, component: LabourPDF, path: '/dashboard/LabourPDF', allowedUserTypes: ['admin', 'Varsha Kahar'] },
    { id: 'CompanyApprovel', name: 'Company Labour Approvel', icon: ClipboardList, component: CompanyApprovel, path: '/dashboard/CompanyApprovel', allowedUserTypes: ['admin', 'Ravindra Singh','Final Material Received'] },
    { id: 'LabourRequirementManagement', name: 'Labour Req Management', icon: HardHat, component: LabourRequirementManagement, path: '/dashboard/LabourRequirementManagement', allowedUserTypes: ['admin', 'Labour Managment'] },
  ];

  const allSiteExpensesPages = [
    { id: 'SiteApprovel', name: 'Site Approval', icon: FileText, component: SiteApprovel, path: '/dashboard/SiteApprovel', allowedUserTypes: ['admin', 'Ravindra Singh'] },
    { id: 'SitePaidAmount', name: 'Site Paid Amount', icon: DollarSign, component: SitePaidAmount, path: '/dashboard/SitePaidAmount', allowedUserTypes: ['admin', 'Govind Ram Nagar', 'Varsha Kahar', 'Final Material Received'] },
  ];

  const allJvProjectPages = [
    { id: 'heritage', name: 'Heritage', icon: Briefcase, component: HeritageDashboard, path: '/dashboard/heritage', allowedUserTypes: ['admin', 'Signature Requirement', 'Store Inventory','Signature Heritage PRJ024'], allowSiteEngineer: true },
    { id: 'heritage-requirement', name: 'Requirement Form', icon: ClipboardList, component: HeritageRequirementForm, path: '/dashboard/heritage/requirement-form', allowedUserTypes: ['admin', 'Signature Requirement','Signature Heritage PRJ024'], allowSiteEngineer: true, allowProjectLocked: true },
    { id: 'paradise', name: 'Paradise', icon: Briefcase, component: ParadiseDashboard, path: '/dashboard/paradise', allowedUserTypes: ['admin', 'Signature Requirement', 'Store Inventory', 'Signature Paradise PRJ028'], allowSiteEngineer: true },
    // ✅ SHIVAYERA GOLDEN ENTRY POINT
    { id: 'shivayera', name: 'Shivayera Golden', icon: Briefcase, component: ShivayeraDashboard, path: '/dashboard/shivayera', allowedUserTypes: ['admin', 'Signature Requirement', 'Store Inventory', 'Shivayera Golden Signature PRJ032'], allowSiteEngineer: true },
  ];

  const getPurchasePages = () => {
    // ✅ Project user (jaise Signature Heritage PRJ024) → sirf wahi purchase page jisme uska naam diya ho
    if (isProjectLockedUser) return allPurchasePages.filter((p) => p.allowedUserTypes.includes(userType));
    return allPurchasePages.filter(
      (p) => p.allowedUserTypes.includes(userType) || (p.allowPettyCash && isPettyCashUser)
    );
  };

  const getLabourPages = () => {
    if (isProjectLockedUser) return [];
    return allLabourPages.filter((p) => p.allowedUserTypes.includes(userType));
  };

  const getSiteExpensesPages = () => {
    if (isProjectLockedUser) return [];
    return allSiteExpensesPages.filter((p) => p.allowedUserTypes.includes(userType));
  };

  const getJvProjectPages = () =>
    allJvProjectPages.filter((p) => {
      if (p.allowedUserTypes.includes(userType)) return true;
      if (p.allowSiteEngineer && isSiteEngineer) return true;
      if (p.allowProjectLocked && isProjectLockedUser) return true;
      return false;
    });

  const getAllowedPages = () => [
    ...getPurchasePages(),
    ...getLabourPages(),
    ...getSiteExpensesPages(),
    ...getJvProjectPages(),
  ];

  // ✅ Agar user ke paas SIRF Petty Cash page hai → koi menu nahi dikhega, seedha wahi page
  const allowedNow = userType ? getAllowedPages() : [];
  const isOnlyPettyCash =
    allowedNow.length === 1 && allowedNow[0].id === 'advance-petty-cash';

  const menuItems = isOnlyPettyCash ? [] : [
    { id: 'purchase', name: 'Purchase FMS', icon: ShoppingCart, pages: getPurchasePages() },
    { id: 'labour', name: 'Labour', icon: Users, pages: getLabourPages() },
    { id: 'siteExpenses', name: 'Site Expenses', icon: DollarSign, pages: getSiteExpensesPages() },
    { id: 'jvProject', name: 'JV Project', icon: Briefcase, pages: getJvProjectPages() },
    ...(!isProjectLockedUser ? [{
      id: 'sheet',
      name: 'Sheet Link',
      icon: FileText,
      url: 'https://docs.google.com/spreadsheets/d/1svBFfbW-8p2ZJErndJE1ACKFnmYlozCqeeBBBcGlHQ4/edit?gid=0#gid=0',
      pages: [],
    }] : []),
  ];

  const pageContent = {
    'requirement-received': 'Requirement Form',
    'approve-required': 'Approve Required',
    'indent-to-get-quotation': 'Indent (To Get Quotation)',
    Take_Quotation: 'Take Quotation',
    Approval_Quotation: 'Approval Quotation',
    PO: 'PO',
    Vendor_FollowUp_Material: 'Vendor Follow Up Material',
    Material_Received: 'Material Received',
    Final_Material_Received: 'Final Material Received',
    MRN: 'MRN',
    Vendor_followup_billing: 'Vendor Followup Billing',
    Bill_Processing: 'Bill Processing',
    BillCheckedData: 'Bill Checked Data',
    BillTallyData: 'Bill Tally Data',
    Payment: 'Payment',
    Bill_Checked_18Step: 'Bill Checked 18 Step',
    'contractor-purchase-form': 'Contractor Purchase Form',
    outstanding: 'Without System Bill Entry',
    Advance_payment: 'Advance Payment',
    'advance-petty-cash': 'Advance Petty Cash',
    'petty-cash-approval': 'Petty Cash Approval',
    No_Indent: 'No Indent',
    OfficeLabourForm: 'Office Labour Form',
    'LabourRequirementManagement': 'Labour Requirement Management',
    Approvel1: 'Labour Approval',
    Labourmanagement: 'Labour Management',
    Deployed: 'Labour Deployed',
    PaidAmount: 'Labour Payment',
    LabourPDF: 'Labour PDF',
    CompanyApprovel: 'Company Labour Attendance',
    SiteApprovel: 'Site Approval',
    SitePaidAmount: 'Site Paid Amount',
    'no-access': 'No Access',

    // Heritage / Project
    'heritage': 'JV Project — Heritage',
    'heritage-signature': 'Heritage Out Material',
    'heritage-store': 'Heritage — Store Inventory',
    'heritage-site': 'Heritage — Site Engineer',
    'heritage-requirement': 'Requirement Form',
    'heritage-boq': 'Heritage — BOQ Quantity',

    // Paradise
    'paradise': 'JV Project — Paradise',
    'paradise-out-form': 'Paradise — Store Item Out Form',
    'paradise-store': 'Paradise — Store Inventory',
    'paradise-site': 'Paradise — Site Engineer',
    'paradise-boq': 'Paradise — BOQ Quantity',

    // Shivayera Golden
    'shivayera': 'JV Project — Shivayera Golden',
    'shivayera-out-form': 'Shivayera Golden — Store Item Out Form',
    'shivayera-store': 'Shivayera Golden — Store Inventory',
    'shivayera-site': 'Shivayera Golden — Site Engineer',
    'shivayera-boq': 'Shivayera Golden — BOQ Quantity',
  };

  const handleScroll = useCallback(() => {
    const el = mainRef.current;
    if (!el) return;
    const currentY = el.scrollTop;
    if (currentY > lastScrollY.current && currentY > 60) {
      setNavVisible(false);
      setOpenDropdown(null);
    } else {
      setNavVisible(true);
    }
    lastScrollY.current = currentY;
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    const stored = sessionStorage.getItem('userType');
    if (stored) setUserType(stored);
    else navigate('/');
  }, [navigate]);

  useEffect(() => {
    if (!userType) return;
    if (vendorsLoading) return; // ✅ Vendor list aane tak wait (Petty Cash check ke liye)

    const allowed = getAllowedPages();

    if (allowed.length === 0) {
      setSelectedPage('no-access');
      return;
    }

    const current = allowed.find((p) => location.pathname.toLowerCase() === p.path.toLowerCase());
    if (current) {
      setSelectedPage(current.id);
      return;
    }

    // Heritage sub-routes
    if (location.pathname === '/dashboard/heritage/signature-form') { setSelectedPage('heritage-signature'); return; }
    if (location.pathname === '/dashboard/heritage/store-inventory') { setSelectedPage('heritage-store'); return; }
    if (location.pathname === '/dashboard/heritage/site-engineer') { setSelectedPage('heritage-site'); return; }
    if (location.pathname === '/dashboard/heritage/boq-qty') { setSelectedPage('heritage-boq'); return; }

    // Paradise sub-routes
    if (location.pathname === '/dashboard/paradise/out-form') { setSelectedPage('paradise-out-form'); return; }
    if (location.pathname === '/dashboard/paradise/store-inventory') { setSelectedPage('paradise-store'); return; }
    if (location.pathname === '/dashboard/paradise/site-engineer') { setSelectedPage('paradise-site'); return; }
    if (location.pathname === '/dashboard/paradise/boq-qty') { setSelectedPage('paradise-boq'); return; }

    // Shivayera Golden sub-routes
    if (location.pathname === '/dashboard/shivayera/out-form') { setSelectedPage('shivayera-out-form'); return; }
    if (location.pathname === '/dashboard/shivayera/store-inventory') { setSelectedPage('shivayera-store'); return; }
    if (location.pathname === '/dashboard/shivayera/site-engineer') { setSelectedPage('shivayera-site'); return; }
    if (location.pathname === '/dashboard/shivayera/boq-qty') { setSelectedPage('shivayera-boq'); return; }

    setSelectedPage(allowed[0].id);
    navigate(allowed[0].path);
  }, [userType, location.pathname, vendorsLoading, isPettyCashUser]);

  const selectPage = (page) => {
    setSelectedPage(page.id);
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
    navigate(page.path);
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/');
  };

  const getCurrentComponent = () => {
    if (selectedPage === 'paradise-out-form') return ParadiseOutForm;
    if (selectedPage === 'paradise-store') return ParadiseStoreInventory;
    if (selectedPage === 'paradise-site') return ParadiseSiteEngineer;
    if (selectedPage === 'paradise-boq') return ParadiseBOQQty;
    if (selectedPage === 'shivayera-out-form') return ShivayeraOutForm;
    if (selectedPage === 'shivayera-store') return ShivayeraStoreInventory;
    if (selectedPage === 'shivayera-site') return ShivayeraSiteEngineer;
    if (selectedPage === 'shivayera-boq') return ShivayeraBOQQty;

    const all = getAllowedPages();
    const found = all.find((p) => p.id === selectedPage);
    return found?.component || null;
  };

  const CurrentComponent = getCurrentComponent();

  const isHeritageSubRoute = [
    'heritage-signature',
    'heritage-store',
    'heritage-site',
    'heritage-boq',
  ].includes(selectedPage);

  const isParadiseSubRoute = [
    'paradise-out-form',
    'paradise-store',
    'paradise-site',
    'paradise-boq',
  ].includes(selectedPage);

  const isShivayeraSubRoute = [
    'shivayera-out-form',
    'shivayera-store',
    'shivayera-site',
    'shivayera-boq',
  ].includes(selectedPage);

  const displayName = isSiteEngineer
    ? userType.replace('SE_', '')
    : userType;

  return (
    <div style={{
      minHeight: '100vh',
      background: T.bg,
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
    }}>
      {/* ═══════════════════ NAVBAR ═══════════════════ */}
      <nav
        ref={dropdownRef}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          background: T.navy,
          borderBottom: `2px solid ${T.gold}`,
          transform: navVisible ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.3s ease',
        }}
      >
        <div style={{
          width: '100%', padding: '0 16px',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', height: 56,
          boxSizing: 'border-box',
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 8,
              background: 'white', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 0 2px ${T.gold}40`, flexShrink: 0,
            }}>
              <img src="/rcc-logo.png" alt="RCC"
                style={{ width: 22, height: 22, objectFit: 'contain' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.innerHTML =
                    `<span style="font-size:12px;font-weight:800;color:${T.navy}">RCC</span>`;
                }}
              />
            </div>
            <span style={{ color: 'white', fontSize: 15, fontWeight: 700, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
              RCC <span style={{ color: T.gold }}>SYSTEMS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {menuItems.map((menu) => {
              if (menu.url) {
                return (
                  <a key={menu.id} href={menu.url} target="_blank" rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '6px 12px', borderRadius: 6,
                      color: '#cbd5e1', fontSize: 12, fontWeight: 500,
                      textDecoration: 'none', transition: 'all 0.2s',
                    }}
                  >
                    <menu.icon size={14} />{menu.name}
                  </a>
                );
              }
              if (menu.pages.length === 0) return null;

              const isActive = menu.pages.some((p) => p.id === selectedPage) ||
                (menu.id === 'jvProject' && (isHeritageSubRoute || isParadiseSubRoute || isShivayeraSubRoute));
              const isOpen = openDropdown === menu.id;

              return (
                <div key={menu.id} style={{ position: 'relative' }}>
                  <button
                    onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '6px 12px', borderRadius: 6,
                      border: isActive ? `1px solid ${T.gold}50` : '1px solid transparent',
                      background: isActive ? `${T.gold}15` : 'transparent',
                      color: isActive ? T.goldLight : '#cbd5e1',
                      fontSize: 12, fontWeight: isActive ? 600 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    <menu.icon size={14} />{menu.name}
                    <ChevronDown size={12} style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.2s',
                    }} />
                  </button>

                  {isOpen && (
                    <div style={{
                      position: 'absolute', top: '100%', left: 0, marginTop: 6,
                      minWidth: 220, maxHeight: 400, overflowY: 'auto',
                      background: 'white', borderRadius: 8,
                      border: `1px solid ${T.border}`,
                      boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
                      padding: '4px 0', zIndex: 200,
                    }}>
                      {menu.pages.map((page) => {
                        const isPageActive = selectedPage === page.id;
                        return (
                          <button key={page.id}
                            onClick={() => selectPage(page)}
                            style={{
                              width: '100%', display: 'flex', alignItems: 'center',
                              gap: 8, padding: '8px 14px', border: 'none',
                              background: isPageActive ? `${T.gold}12` : 'transparent',
                              color: isPageActive ? T.goldDark : T.text,
                              fontSize: 12, fontWeight: isPageActive ? 600 : 400,
                              cursor: 'pointer',
                              borderLeft: isPageActive
                                ? `3px solid ${T.gold}`
                                : '3px solid transparent',
                              textAlign: 'left',
                            }}
                          >
                            <page.icon size={13} style={{ color: isPageActive ? T.gold : T.textMuted }} />
                            {page.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="desktop-menu" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '5px 10px', borderRadius: 6,
              background: 'rgba(255,255,255,0.08)',
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 6,
                background: `linear-gradient(135deg, ${T.gold}, ${T.goldDark})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {isSiteEngineer ? (
                  <HardHat size={13} color={T.navyDark} />
                ) : isProjectLockedUser ? (
                  <Briefcase size={13} color={T.navyDark} />
                ) : (
                  <User size={13} color={T.navyDark} />
                )}
              </div>
              <span style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 500 }}>
                {displayName || 'Guest'}
                {isSiteEngineer && (
                  <span style={{
                    marginLeft: 6, fontSize: 9, color: T.gold,
                    background: `${T.gold}20`, padding: '2px 6px',
                    borderRadius: 8, fontWeight: 600,
                  }}>ENGINEER</span>
                )}
                {isProjectLockedUser && (
                  <span style={{
                    marginLeft: 6, fontSize: 9, color: T.gold,
                    background: `${T.gold}20`, padding: '2px 6px',
                    borderRadius: 8, fontWeight: 600,
                  }}>PROJECT</span>
                )}
                {isOnlyPettyCash && (
                  <span style={{
                    marginLeft: 6, fontSize: 9, color: T.gold,
                    background: `${T.gold}20`, padding: '2px 6px',
                    borderRadius: 8, fontWeight: 600,
                  }}>PETTY CASH</span>
                )}
              </span>
            </div>

            <button onClick={handleLogout} style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '6px 12px', borderRadius: 6,
              border: '1px solid rgba(239,68,68,0.3)',
              background: 'rgba(239,68,68,0.1)',
              color: '#fca5a5', fontSize: 12, fontWeight: 500,
              cursor: 'pointer',
            }}>
              <LogOut size={13} />
              <span className="desktop-menu">Logout</span>
            </button>

            <button className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                display: 'none', padding: 6, borderRadius: 6,
                border: 'none', background: 'rgba(255,255,255,0.1)',
                color: 'white', cursor: 'pointer',
              }}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div style={{
            background: T.navyDark,
            borderTop: `1px solid ${T.navyLight}`,
            padding: '12px 16px 16px',
            maxHeight: '70vh',
            overflowY: 'auto',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 8,
              background: 'rgba(255,255,255,0.05)', marginBottom: 12,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: `linear-gradient(135deg, ${T.gold}, ${T.goldDark})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {isSiteEngineer ? (
                  <HardHat size={16} color={T.navyDark} />
                ) : isProjectLockedUser ? (
                  <Briefcase size={16} color={T.navyDark} />
                ) : (
                  <User size={16} color={T.navyDark} />
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 500 }}>
                  {displayName || 'Guest'}
                </span>
                {isSiteEngineer && (
                  <span style={{ fontSize: 10, color: T.gold, fontWeight: 600 }}>SITE ENGINEER</span>
                )}
                {isProjectLockedUser && (
                  <span style={{ fontSize: 10, color: T.gold, fontWeight: 600 }}>PROJECT USER</span>
                )}
                {isOnlyPettyCash && (
                  <span style={{ fontSize: 10, color: T.gold, fontWeight: 600 }}>PETTY CASH</span>
                )}
              </div>
            </div>

            {menuItems.map((menu) => {
              if (menu.url) {
                return (
                  <a key={menu.id} href={menu.url} target="_blank" rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 12px', borderRadius: 8,
                      color: '#cbd5e1', fontSize: 14,
                      textDecoration: 'none', marginBottom: 2,
                    }}
                  >
                    <menu.icon size={18} />{menu.name}
                  </a>
                );
              }
              if (menu.pages.length === 0) return null;
              const isOpen = openDropdown === menu.id;
              const isActive = menu.pages.some((p) => p.id === selectedPage) ||
                (menu.id === 'jvProject' && (isHeritageSubRoute || isParadiseSubRoute || isShivayeraSubRoute));

              return (
                <div key={menu.id} style={{ marginBottom: 4 }}>
                  <button
                    onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center',
                      gap: 10, padding: '10px 12px', borderRadius: 8,
                      border: 'none',
                      background: isActive ? `${T.gold}15` : 'transparent',
                      color: isActive ? T.goldLight : '#cbd5e1',
                      fontSize: 14, fontWeight: isActive ? 600 : 400,
                      cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <menu.icon size={18} />
                    <span style={{ flex: 1 }}>{menu.name}</span>
                    <ChevronDown size={16} style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.2s',
                    }} />
                  </button>
                  {isOpen && (
                    <div style={{
                      marginLeft: 16, marginTop: 4,
                      borderLeft: `2px solid ${T.navyLight}`,
                      paddingLeft: 12,
                    }}>
                      {menu.pages.map((page) => {
                        const isPageActive = selectedPage === page.id;
                        return (
                          <button key={page.id}
                            onClick={() => selectPage(page)}
                            style={{
                              width: '100%', display: 'flex', alignItems: 'center',
                              gap: 8, padding: '8px 10px', borderRadius: 6,
                              border: 'none',
                              background: isPageActive ? `${T.gold}20` : 'transparent',
                              color: isPageActive ? T.goldLight : '#94a3b8',
                              fontSize: 13, fontWeight: isPageActive ? 600 : 400,
                              cursor: 'pointer', textAlign: 'left', marginBottom: 2,
                            }}
                          >
                            <page.icon size={14} />{page.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>

      {/* ═══════════════════ MAIN CONTENT ═══════════════════ */}
      <div
        ref={mainRef}
        onScroll={handleScroll}
        style={{
          paddingTop: 56,
          height: '100vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: '100%', padding: '12px 12px 40px', boxSizing: 'border-box' }}>
          {/* Petty Cash only user ke liye title nahi (page me already hai) */}
          {!isOnlyPettyCash && (
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', marginBottom: 12,
            }}>
              <div>
                <h1 style={{ fontSize: 18, fontWeight: 700, color: T.navy, margin: 0 }}>
                  {pageContent[selectedPage] || 'Page Not Found'}
                </h1>
                <div style={{
                  width: 36, height: 3,
                  background: T.gold, borderRadius: 3, marginTop: 6,
                }} />
              </div>
            </div>
          )}

          <div style={{ width: '100%', minHeight: 'calc(100vh - 120px)' }}>
            {userType && vendorsLoading ? (
              <div style={{ padding: 40, textAlign: 'center', color: T.textLight }}>⏳ Loading...</div>
            ) : isHeritageSubRoute || isParadiseSubRoute || isShivayeraSubRoute ? (
              <Outlet />
            ) : CurrentComponent ? (
              <CurrentComponent selectedPage={selectedPage} />
            ) : (
              <div style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                height: 300, background: T.card,
                borderRadius: 10, border: `1px solid ${T.border}`,
                color: T.textMuted,
              }}>
                <Package size={48} style={{ marginBottom: 16, color: T.border }} />
                <p style={{ fontSize: 16, fontWeight: 500, color: T.textLight }}>
                  {selectedPage === 'no-access'
                    ? 'You do not have access to any pages.'
                    : 'Page not found'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.3)', zIndex: 50,
          }}
        />
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-menu { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 901px) {
          .mobile-menu-btn { display: none !important; }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${T.bg}; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 6px; }
        ::-webkit-scrollbar-thumb:hover { background: ${T.textMuted}; }
      `}</style>
    </div>
  );
};

export default Dashboard;