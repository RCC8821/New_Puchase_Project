// // frontend/src/components/Paradise/ParadiseBOQQty.jsx
// import React, { useState, useMemo } from 'react';
// import { Loader2, AlertCircle, Search, Filter, X, Package, CheckCircle, XCircle, RotateCcw, Layers, Archive, MapPin, Wrench } from 'lucide-react';
// import { useGetParadiseBOQQtyQuery } from '../../redux/Paradise/ParadiseSlice';

// const T = {
//   navy: '#1e293b', navyLight: '#334155', navyDark: '#0f172a', gold: '#f59e0b', goldLight: '#fbbf24', goldDark: '#d97706',
//   card: '#ffffff', text: '#1e293b', textLight: '#64748b', textMuted: '#94a3b8', border: '#e2e8f0', borderLight: '#f1f5f9',
//   success: '#10b981', successBg: '#ecfdf5', successBorder: '#a7f3d0', danger: '#ef4444', dangerBg: '#fef2f2', dangerBorder: '#fecaca',
//   purple: '#7c3aed', purpleBg: '#faf5ff', blue: '#3b82f6', blueBg: '#eff6ff', warning: '#f59e0b', warningBg: '#fffbeb',
// };

// const inputBase = {
//   width: '100%', padding: '10px 12px', fontSize: 13, border: `1.5px solid ${T.border}`, borderRadius: 8, outline: 'none', color: T.text, background: T.borderLight, boxSizing: 'border-box',
// };

// const StatCard = ({ icon: Icon, label, value, color, bg, subtitle }) => (
//   <div style={{ background: T.card, borderRadius: 12, padding: '16px 18px', border: `1px solid ${T.border}`, borderLeft: `4px solid ${color}`, display: 'flex', alignItems: 'center', gap: 14 }}>
//     <div style={{ width: 44, height: 44, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon size={22} color={color} /></div>
//     <div style={{ flex: 1 }}>
//       <p style={{ fontSize: 11, color: T.textMuted, margin: 0, fontWeight: 600 }}>{label}</p>
//       <p style={{ fontSize: 20, fontWeight: 800, color: T.navy, margin: '2px 0 0' }}>{value}</p>
//       {subtitle && <p style={{ fontSize: 10, color: T.textMuted, margin: '2px 0 0' }}>{subtitle}</p>}
//     </div>
//   </div>
// );

// const ParadiseBOQQty = () => {
//   const { data: response, isLoading, isError, error, refetch, isFetching } = useGetParadiseBOQQtyQuery();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCluster, setSelectedCluster] = useState('');
//   const [selectedLocation, setSelectedLocation] = useState('');
//   const [balanceFilter, setBalanceFilter] = useState('');

//   const boqData = response?.data || [];
//   const uv = response?.uniqueValues || {};
//   const stats = response?.stats || {};

//   const filteredData = useMemo(() => {
//     return boqData.filter(item => {
//       const search = searchTerm.toLowerCase().trim();
//       const matchesSearch = !search || (
//         item.cluster?.toLowerCase().includes(search) ||
//         item.location?.toLowerCase().includes(search) ||
//         item.activity?.toLowerCase().includes(search) ||
//         item.materialName?.toLowerCase().includes(search) ||
//         item.skuCode?.toLowerCase().includes(search)
//       );
//       if (!matchesSearch) return false;
//       if (selectedCluster && item.cluster !== selectedCluster) return false;
//       if (selectedLocation && item.location !== selectedLocation) return false;
//       if (balanceFilter === 'available' && item.balance <= 0) return false;
//       if (balanceFilter === 'exhausted' && item.balance > 0) return false;
//       return true;
//     });
//   }, [boqData, searchTerm, selectedCluster, selectedLocation, balanceFilter]);

//   if (isLoading) {
//     return (
//       <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
//         <Loader2 size={28} color={T.gold} style={{ animation: 'spin 1s linear infinite' }} />
//         <p style={{ fontSize: 15, fontWeight: 600, color: T.navy, marginTop: 10 }}>Loading Paradise BOQ Quantity...</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 8px' }}>
//       {/* Header */}
//       <div style={{ background: T.card, borderRadius: 10, border: `1px solid ${T.border}`, padding: '14px 18px', marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//         <div>
//           <h2 style={{ fontSize: 17, fontWeight: 700, color: T.navy, margin: 0 }}>BOQ Quantity</h2>
//           <p style={{ fontSize: 12, color: T.textMuted, margin: 0 }}>Signature Paradise — Bill of Quantities</p>
//         </div>
//         <button onClick={refetch} disabled={isFetching} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 8, border: `1.5px solid ${T.border}`, background: T.card, color: T.textLight, cursor: 'pointer' }}>
//           <RotateCcw size={14} style={isFetching ? { animation: 'spin 0.8s linear infinite' } : {}} /> Refresh
//         </button>
//       </div>

//       {/* Stats */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 14 }}>
//         <StatCard icon={Layers} label="Total BOQ Items" value={stats.total || 0} color={T.navy} bg={`${T.navy}10`} />
//         <StatCard icon={CheckCircle} label="Available" value={stats.available || 0} color={T.success} bg={T.successBg} />
//         <StatCard icon={XCircle} label="Exhausted" value={stats.exhausted || 0} color={T.danger} bg={T.dangerBg} />
//         <StatCard icon={Archive} label="Total Balance" value={(stats.totalBalance || 0).toLocaleString('en-IN')} color={T.purple} bg={T.purpleBg} />
//       </div>

//       {/* Filters */}
//       <div style={{ background: T.card, borderRadius: 10, border: `1px solid ${T.border}`, padding: '12px 16px', marginBottom: 12 }}>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'end' }}>
//           <div>
//             <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: T.navyLight, marginBottom: 4 }}>Search BOQ</label>
//             <input type="text" placeholder="Cluster, Location, Activity..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={inputBase} />
//           </div>
//           <div>
//             <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: T.navyLight, marginBottom: 4 }}>Cluster</label>
//             <select value={selectedCluster} onChange={(e) => setSelectedCluster(e.target.value)} style={inputBase}>
//               <option value="">All Clusters</option>
//               {(uv.clusters || []).map((c, i) => <option key={i} value={c}>{c}</option>)}
//             </select>
//           </div>
//           <div>
//             <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: T.navyLight, marginBottom: 4 }}>Location</label>
//             <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} style={inputBase}>
//               <option value="">All Locations</option>
//               {(uv.locations || []).map((l, i) => <option key={i} value={l}>{l}</option>)}
//             </select>
//           </div>
//           <div>
//             <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: T.navyLight, marginBottom: 4 }}>Balance Status</label>
//             <select value={balanceFilter} onChange={(e) => setBalanceFilter(e.target.value)} style={inputBase}>
//               <option value="">All Balance</option>
//               <option value="available">Available</option>
//               <option value="exhausted">Exhausted</option>
//             </select>
//           </div>
//           <div style={{ padding: '10px 14px', background: T.borderLight, borderRadius: 8, fontSize: 13, color: T.textLight, height: 40, display: 'flex', alignItems: 'center' }}>
//             Count: <span style={{ color: T.gold, fontWeight: 700, marginLeft: 4 }}>{filteredData.length}</span>
//           </div>
//         </div>
//       </div>

//       {/* Table */}
//       <div style={{ background: T.card, borderRadius: 10, border: `1px solid ${T.border}`, overflow: 'hidden' }}>
//         <div style={{ overflowX: 'auto' }}>
//           <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
//             <thead>
//               <tr style={{ background: T.navy, color: '#fff' }}>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}` }}>#</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}`, textAlign: 'left' }}>Cluster</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}`, textAlign: 'left' }}>Location</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}`, textAlign: 'left' }}>Activity</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}`, textAlign: 'left' }}>Material Name</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}`, textAlign: 'left' }}>Size</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}` }}>Out Qty</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}` }}>Revise BOQ</th>
//                 <th style={{ padding: '12px 14px', borderBottom: `2px solid ${T.gold}` }}>Balance</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredData.map((item, idx) => (
//                 <tr key={item.id} style={{ background: idx % 2 === 0 ? T.card : T.borderLight, borderBottom: `1px solid ${T.border}` }}>
//                   <td style={{ padding: '10px 14px', textAlign: 'center' }}>{idx + 1}</td>
//                   <td style={{ padding: '10px 14px' }}>{item.cluster}</td>
//                   <td style={{ padding: '10px 14px', fontWeight: 600 }}>{item.location}</td>
//                   <td style={{ padding: '10px 14px' }}>{item.activity}</td>
//                   <td style={{ padding: '10px 14px', fontWeight: 600 }}>{item.materialName}</td>
//                   <td style={{ padding: '10px 14px' }}>{item.materialSize}</td>
//                   <td style={{ padding: '10px 14px', textAlign: 'center' }}>{item.outQty}</td>
//                   <td style={{ padding: '10px 14px', textAlign: 'center' }}>{item.reviseBOQ || '—'}</td>
//                   <td style={{ padding: '10px 14px', textAlign: 'center', fontWeight: 700, color: item.balance > 0 ? T.success : T.danger }}>{item.balance}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ParadiseBOQQty;







// frontend/src/components/Paradise/ParadiseBOQQty.jsx
import React, { useState, useMemo } from 'react';
import {
  Loader2, AlertCircle, Search, Filter, X, Package,
  ClipboardList, CheckCircle, XCircle,
  RotateCcw, Layers, Archive, MapPin, Wrench, Boxes
} from 'lucide-react';
import { useGetParadiseBOQQtyQuery } from '../../redux/Paradise/ParadiseSlice';

const T = {
  navy: '#1e293b', navyLight: '#334155', navyDark: '#0f172a',
  gold: '#f59e0b', goldLight: '#fbbf24', goldDark: '#d97706',
  card: '#ffffff', text: '#1e293b',
  textLight: '#64748b', textMuted: '#94a3b8',
  border: '#e2e8f0', borderLight: '#f1f5f9',
  success: '#10b981', successBg: '#ecfdf5', successBorder: '#a7f3d0',
  danger: '#ef4444', dangerBg: '#fef2f2', dangerBorder: '#fecaca',
  purple: '#7c3aed', purpleBg: '#faf5ff',
  blue: '#3b82f6', blueBg: '#eff6ff',
  warning: '#f59e0b', warningBg: '#fffbeb',
  teal: '#0d9488', tealBg: '#f0fdfa',
};

const inputBase = {
  width: '100%', padding: '10px 12px', fontSize: 13,
  border: `1.5px solid ${T.border}`, borderRadius: 8,
  outline: 'none', color: T.text, background: T.borderLight,
  transition: 'all 0.2s', boxSizing: 'border-box',
};

const focusGold = (e) => {
  e.target.style.borderColor = T.gold;
  e.target.style.boxShadow = `0 0 0 3px ${T.gold}15`;
  e.target.style.background = T.card;
};
const blurNormal = (e) => {
  e.target.style.borderColor = T.border;
  e.target.style.boxShadow = 'none';
  e.target.style.background = T.borderLight;
};

const fmt = (v) => Number(v || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });

const StatCard = ({ icon: Icon, label, value, color, bg, subtitle }) => (
  <div style={{
    background: T.card, borderRadius: 12, padding: '16px 18px',
    border: `1px solid ${T.border}`, borderLeft: `4px solid ${color}`,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    display: 'flex', alignItems: 'center', gap: 14,
  }}>
    <div style={{
      width: 44, height: 44, borderRadius: 10, background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <Icon size={22} color={color} />
    </div>
    <div style={{ flex: 1 }}>
      <p style={{ fontSize: 11, color: T.textMuted, margin: 0, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </p>
      <p style={{ fontSize: 20, fontWeight: 800, color: T.navy, margin: '2px 0 0' }}>{value}</p>
      {subtitle && <p style={{ fontSize: 10, color: T.textMuted, margin: '2px 0 0' }}>{subtitle}</p>}
    </div>
  </div>
);

const Chip = ({ children, color, bg, onClear }) => (
  <span style={{
    background: bg, color, padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
    display: 'inline-flex', alignItems: 'center', gap: 4,
  }}>
    {children}
    <button onClick={onClear} style={{ background: 'none', border: 'none', cursor: 'pointer', color, padding: 0, display: 'flex' }}>
      <X size={11} />
    </button>
  </span>
);

const td = { padding: '10px 14px', borderBottom: `1px solid ${T.border}` };
const tdCenter = { ...td, textAlign: 'center' };
const labelStyle = { display: 'block', fontSize: 11, fontWeight: 600, color: T.navyLight, marginBottom: 4 };

const ParadiseBOQQty = () => {
  const { data: response, isLoading, isError, error, refetch, isFetching } =
    useGetParadiseBOQQtyQuery();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCluster, setSelectedCluster] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('');
  const [selectedMaterialType, setSelectedMaterialType] = useState('');
  const [balanceFilter, setBalanceFilter] = useState('');

  const boqData = response?.data || [];
  const uv = response?.uniqueValues || {};
  const stats = response?.stats || {};

  const availableLocations = useMemo(() => {
    if (!selectedCluster) return uv.locations || [];
    return [...new Set(boqData.filter(d => d.cluster === selectedCluster).map(d => d.location).filter(Boolean))].sort();
  }, [selectedCluster, boqData, uv.locations]);

  const availableActivities = useMemo(() => {
    if (!selectedLocation) return uv.activities || [];
    return [...new Set(boqData.filter(d => d.location === selectedLocation).map(d => d.activity).filter(Boolean))].sort();
  }, [selectedLocation, boqData, uv.activities]);

  const filteredData = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();
    return boqData.filter(item => {
      const matchesSearch = !search || (
        item.cluster?.toLowerCase().includes(search) ||
        item.location?.toLowerCase().includes(search) ||
        item.activity?.toLowerCase().includes(search) ||
        item.materialType?.toLowerCase().includes(search) ||
        item.materialName?.toLowerCase().includes(search) ||
        item.materialSize?.toLowerCase().includes(search) ||
        item.materialSpecification?.toLowerCase().includes(search) ||
        item.skuCode?.toLowerCase().includes(search) ||
        item.unit?.toLowerCase().includes(search)
      );
      if (!matchesSearch) return false;
      if (selectedCluster && item.cluster !== selectedCluster) return false;
      if (selectedLocation && item.location !== selectedLocation) return false;
      if (selectedActivity && item.activity !== selectedActivity) return false;
      if (selectedMaterialType && item.materialType !== selectedMaterialType) return false;
      if (balanceFilter === 'available' && Number(item.balance) <= 0) return false;
      if (balanceFilter === 'exhausted' && Number(item.balance) > 0) return false;
      return true;
    });
  }, [boqData, searchTerm, selectedCluster, selectedLocation, selectedActivity, selectedMaterialType, balanceFilter]);

  const totals = useMemo(() => ({
    boqQty:    filteredData.reduce((s, d) => s + Number(d.boqQty || 0), 0),
    reviseBOQ: filteredData.reduce((s, d) => s + Number(d.reviseBOQ || 0), 0),
    outQty:    filteredData.reduce((s, d) => s + Number(d.outQty || 0), 0),
    balance:   filteredData.reduce((s, d) => s + Number(d.balance || 0), 0),
  }), [filteredData]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCluster('');
    setSelectedLocation('');
    setSelectedActivity('');
    setSelectedMaterialType('');
    setBalanceFilter('');
  };

  const hasFilters = searchTerm || selectedCluster || selectedLocation ||
                     selectedActivity || selectedMaterialType || balanceFilter;

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: `linear-gradient(135deg, ${T.navy}, ${T.navyLight})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 20, boxShadow: `0 0 0 3px ${T.gold}30`,
        }}>
          <Loader2 size={28} color={T.gold} style={{ animation: 'spin 1s linear infinite' }} />
        </div>
        <p style={{ fontSize: 15, fontWeight: 600, color: T.navy }}>Loading Paradise BOQ...</p>
        <p style={{ fontSize: 13, color: T.textMuted }}>Fetching quantity records</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (isError) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 20px' }}>
        <AlertCircle size={40} color={T.danger} style={{ marginBottom: 12 }} />
        <p style={{ fontSize: 15, fontWeight: 600, color: T.danger }}>Failed to Load BOQ</p>
        <p style={{ fontSize: 13, color: T.textMuted, marginBottom: 16 }}>
          {error?.data?.error || 'Something went wrong'}
        </p>
        <button onClick={refetch} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 18px', borderRadius: 8, border: 'none',
          background: T.danger, color: 'white', fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>
          <RotateCcw size={14} /> Retry
        </button>
      </div>
    );
  }

  // ✅ Paradise BOQ_Qty ke A → M order me
  const columns = [
    { l: '#', w: 50, c: true },
    { l: 'Cluster', w: 110 },             // A
    { l: 'Location', w: 130 },            // B
    { l: 'Activity', w: 140 },            // C
    { l: 'Material Type', w: 130 },       // D
    { l: 'Material Name', w: 160 },       // E
    { l: 'Size', w: 100 },                // F
    { l: 'Specification', w: 130 },       // G
    { l: 'SKU Code', w: 100 },            // H
    { l: 'Unit', w: 80, c: true },        // I
    { l: 'BOQ Qty', w: 100, c: true },    // J
    { l: 'Revise BOQ', w: 100, c: true }, // K
    { l: 'Out Qty', w: 90, c: true },     // L
    { l: 'Balance', w: 110, c: true },    // M
    { l: 'Status', w: 110, c: true },
  ];

  return (
    <div style={{ maxWidth: 1500, margin: '0 auto', padding: '0 8px' }}>

      {/* HEADER */}
      <div style={{
        background: T.card, borderRadius: 10, border: `1px solid ${T.border}`,
        padding: '14px 18px', marginBottom: 14,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: `linear-gradient(135deg, ${T.navy}, ${T.navyLight})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ClipboardList size={20} color={T.gold} />
          </div>
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: T.navy, margin: 0 }}>BOQ Quantity</h2>
            <p style={{ fontSize: 12, color: T.textMuted, margin: 0 }}>Signature Paradise — Bill of Quantities</p>
          </div>
        </div>
        <button onClick={refetch} disabled={isFetching}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '9px 16px', borderRadius: 8,
            border: `1.5px solid ${T.border}`, background: T.card,
            color: T.textLight, fontSize: 13, fontWeight: 600,
            cursor: isFetching ? 'not-allowed' : 'pointer',
          }}>
          <RotateCcw size={14} style={isFetching ? { animation: 'spin 0.8s linear infinite' } : {}} />
          Refresh
        </button>
      </div>

      {/* STATS — Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <StatCard icon={Layers} label="Total BOQ Items" value={stats.total || 0} color={T.navy} bg={`${T.navy}10`} subtitle="All records" />
        <StatCard
          icon={CheckCircle} label="Available" value={stats.available || 0} color={T.success} bg={T.successBg}
          subtitle={`${stats.total > 0 ? ((stats.available / stats.total) * 100).toFixed(0) : 0}% with balance`}
        />
        <StatCard
          icon={XCircle} label="Exhausted" value={stats.exhausted || 0} color={T.danger} bg={T.dangerBg}
          subtitle={`${stats.total > 0 ? ((stats.exhausted / stats.total) * 100).toFixed(0) : 0}% zero balance`}
        />
        <StatCard
          icon={Filter} label="Showing" value={filteredData.length} color={T.gold} bg={`${T.gold}15`}
          subtitle={hasFilters ? 'Filter laga hai' : 'Sab items'}
        />
      </div>

      {/* STATS — Row 2 (J, K, L, M) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 14 }}>
        <StatCard icon={ClipboardList} label="Total BOQ Qty" value={fmt(totals.boqQty)} color={T.navyLight} bg={`${T.navy}10`}
          subtitle={hasFilters ? 'Filtered items ka total' : 'Column J'} />
        <StatCard icon={RotateCcw} label="Total Revise BOQ" value={fmt(totals.reviseBOQ)} color={T.warning} bg={T.warningBg}
          subtitle={hasFilters ? 'Filtered items ka total' : 'Column K'} />
        <StatCard icon={Package} label="Total Out Qty" value={fmt(totals.outQty)} color={T.blue} bg={T.blueBg}
          subtitle={hasFilters ? 'Filtered items ka total' : 'Column L'} />
        <StatCard icon={Archive} label="Total Balance" value={fmt(totals.balance)}
          color={totals.balance < 0 ? T.danger : T.purple} bg={totals.balance < 0 ? T.dangerBg : T.purpleBg}
          subtitle={hasFilters ? 'Filtered items ka total' : 'Column M'} />
      </div>

      {/* FILTERS */}
      <div style={{ background: T.card, borderRadius: 10, border: `1px solid ${T.border}`, padding: '12px 16px', marginBottom: 12 }}>
        <div className="pfilter-grid-1" style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 10, alignItems: 'end', marginBottom: 10 }}>
          <div>
            <label style={labelStyle}>
              <Search size={11} style={{ display: 'inline', marginRight: 4 }} />
              Search BOQ
            </label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: T.textMuted }} />
              <input type="text"
                placeholder="Cluster, Location, Activity, Material, SKU, Unit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ ...inputBase, paddingLeft: 36 }}
                onFocus={focusGold} onBlur={blurNormal} />
            </div>
          </div>

          {hasFilters && (
            <button onClick={clearFilters}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                padding: '10px 14px', borderRadius: 8,
                border: `1.5px solid ${T.dangerBorder}`,
                background: T.dangerBg, color: T.danger,
                fontSize: 12, fontWeight: 600, cursor: 'pointer', height: 40,
              }}>
              <X size={14} /> Clear All
            </button>
          )}

          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '10px 14px', background: T.borderLight, borderRadius: 8,
            fontSize: 13, color: T.textLight, fontWeight: 600, height: 40,
          }}>
            <Filter size={14} />
            <span style={{ color: T.gold, fontWeight: 700 }}>{filteredData.length}</span>
            <span style={{ color: T.textMuted, fontSize: 11 }}>items</span>
          </div>
        </div>

        <div className="pfilter-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          <div>
            <label style={labelStyle}><MapPin size={11} style={{ display: 'inline', marginRight: 4 }} />Cluster</label>
            <select value={selectedCluster}
              onChange={(e) => { setSelectedCluster(e.target.value); setSelectedLocation(''); setSelectedActivity(''); }}
              style={{ ...inputBase, cursor: 'pointer', appearance: 'none' }}
              onFocus={focusGold} onBlur={blurNormal}>
              <option value="">All Clusters</option>
              {(uv.clusters || []).map((c, i) => <option key={i} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label style={labelStyle}><MapPin size={11} style={{ display: 'inline', marginRight: 4 }} />Location</label>
            <select value={selectedLocation}
              onChange={(e) => { setSelectedLocation(e.target.value); setSelectedActivity(''); }}
              disabled={availableLocations.length === 0}
              style={{ ...inputBase, cursor: 'pointer', appearance: 'none' }}
              onFocus={focusGold} onBlur={blurNormal}>
              <option value="">All Locations</option>
              {availableLocations.map((l, i) => <option key={i} value={l}>{l}</option>)}
            </select>
          </div>

          <div>
            <label style={labelStyle}><Wrench size={11} style={{ display: 'inline', marginRight: 4 }} />Activity</label>
            <select value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
              style={{ ...inputBase, cursor: 'pointer', appearance: 'none' }}
              onFocus={focusGold} onBlur={blurNormal}>
              <option value="">All Activities</option>
              {availableActivities.map((a, i) => <option key={i} value={a}>{a}</option>)}
            </select>
          </div>

          <div>
            <label style={labelStyle}><Package size={11} style={{ display: 'inline', marginRight: 4 }} />Material Type</label>
            <select value={selectedMaterialType}
              onChange={(e) => setSelectedMaterialType(e.target.value)}
              style={{ ...inputBase, cursor: 'pointer', appearance: 'none' }}
              onFocus={focusGold} onBlur={blurNormal}>
              <option value="">All Types</option>
              {(uv.materialTypes || []).map((t, i) => <option key={i} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label style={labelStyle}><Boxes size={11} style={{ display: 'inline', marginRight: 4 }} />Balance Status</label>
            <select value={balanceFilter}
              onChange={(e) => setBalanceFilter(e.target.value)}
              style={{ ...inputBase, cursor: 'pointer', appearance: 'none' }}
              onFocus={focusGold} onBlur={blurNormal}>
              <option value="">All Balance</option>
              <option value="available">✅ Available</option>
              <option value="exhausted">❌ Exhausted</option>
            </select>
          </div>
        </div>

        {(selectedCluster || selectedLocation || selectedActivity || selectedMaterialType || balanceFilter) && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            marginTop: 10, paddingTop: 10, borderTop: `1px dashed ${T.border}`, flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: 11, color: T.textMuted, fontWeight: 600 }}>🔍 Active:</span>
            {selectedCluster && (
              <Chip color={T.goldDark} bg={`${T.gold}15`}
                onClear={() => { setSelectedCluster(''); setSelectedLocation(''); setSelectedActivity(''); }}>
                {selectedCluster}
              </Chip>
            )}
            {selectedLocation && (
              <Chip color={T.blue} bg={`${T.blue}15`} onClear={() => { setSelectedLocation(''); setSelectedActivity(''); }}>
                {selectedLocation}
              </Chip>
            )}
            {selectedActivity && (
              <Chip color={T.purple} bg={`${T.purple}15`} onClear={() => setSelectedActivity('')}>
                {selectedActivity}
              </Chip>
            )}
            {selectedMaterialType && (
              <Chip color={T.success} bg={`${T.success}15`} onClear={() => setSelectedMaterialType('')}>
                {selectedMaterialType}
              </Chip>
            )}
            {balanceFilter && (
              <Chip
                color={balanceFilter === 'available' ? T.success : T.danger}
                bg={balanceFilter === 'available' ? `${T.success}15` : `${T.danger}15`}
                onClear={() => setBalanceFilter('')}
              >
                {balanceFilter === 'available' ? '✅ Available' : '❌ Exhausted'}
              </Chip>
            )}
          </div>
        )}
      </div>

      {/* TABLE */}
      <div style={{ background: T.card, borderRadius: 10, border: `1px solid ${T.border}`, overflow: 'hidden' }}>
        {filteredData.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 20px' }}>
            <Package size={40} color={T.border} style={{ marginBottom: 12 }} />
            <p style={{ fontSize: 15, fontWeight: 500, color: T.textLight }}>No records found</p>
            {hasFilters && (
              <button onClick={clearFilters}
                style={{
                  marginTop: 12, padding: '8px 18px', borderRadius: 8,
                  border: `1.5px solid ${T.gold}`, background: `${T.gold}10`,
                  color: T.goldDark, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                <X size={14} /> Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div style={{ overflowX: 'auto', maxHeight: '70vh', overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
                <tr style={{ background: T.navy }}>
                  {columns.map((col, i) => (
                    <th key={i} style={{
                      padding: '12px 14px', textAlign: col.c ? 'center' : 'left',
                      color: T.goldLight, fontSize: 11, fontWeight: 700,
                      textTransform: 'uppercase', letterSpacing: 0.5,
                      whiteSpace: 'nowrap', minWidth: col.w,
                      borderBottom: `2px solid ${T.gold}`,
                    }}>{col.l}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, idx) => {
                  const balance = Number(item.balance || 0);
                  const isAvailable = balance > 0;
                  const rowBg = idx % 2 === 0 ? T.card : T.borderLight;

                  return (
                    <tr key={item.id} style={{ background: rowBg }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${T.gold}08`; }}
                      onMouseLeave={e => { e.currentTarget.style.background = rowBg; }}>

                      <td style={{ ...tdCenter, fontSize: 12, color: T.textMuted, fontWeight: 600 }}>{idx + 1}</td>

                      {/* A - Cluster */}
                      <td style={td}>
                        {item.cluster ? (
                          <span style={{ background: `${T.gold}15`, color: T.goldDark, padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>
                            {item.cluster}
                          </span>
                        ) : '—'}
                      </td>

                      {/* B - Location */}
                      <td style={{ ...td, fontWeight: 700 }}>{item.location || '—'}</td>

                      {/* C - Activity */}
                      <td style={td}>
                        {item.activity ? (
                          <span style={{ background: `${T.purple}15`, color: T.purple, padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600 }}>
                            {item.activity}
                          </span>
                        ) : <span style={{ color: T.textMuted }}>—</span>}
                      </td>

                      {/* D - Material Type */}
                      <td style={{ ...td, fontWeight: 600 }}>{item.materialType || '—'}</td>

                      {/* E - Material Name */}
                      <td style={{ ...td, fontWeight: 600 }}>{item.materialName || '—'}</td>

                      {/* F - Size */}
                      <td style={td}>{item.materialSize || '—'}</td>

                      {/* G - Specification */}
                      <td style={td}>
                        {item.materialSpecification && item.materialSpecification !== '-'
                          ? <span style={{ background: `${T.blue}15`, color: T.blue, padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600 }}>
                              {item.materialSpecification}
                            </span>
                          : <span style={{ color: T.textMuted }}>—</span>}
                      </td>

                      {/* H - SKU */}
                      <td style={td}>
                        <span style={{ background: `${T.navy}15`, color: T.navy, padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, fontFamily: 'monospace' }}>
                          {item.skuCode || 'N/A'}
                        </span>
                      </td>

                      {/* I - Unit */}
                      <td style={tdCenter}>
                        {item.unit ? (
                          <span style={{ background: T.tealBg, color: T.teal, padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700 }}>
                            {item.unit}
                          </span>
                        ) : <span style={{ color: T.textMuted }}>—</span>}
                      </td>

                      {/* J - BOQ Qty */}
                      <td style={tdCenter}>
                        <span style={{ background: `${T.navy}10`, color: T.navy, padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>
                          {fmt(item.boqQty)}
                        </span>
                      </td>

                      {/* K - Revise BOQ */}
                      <td style={tdCenter}>
                        {Number(item.reviseBOQ) > 0 ? (
                          <span style={{ background: `${T.warning}15`, color: '#92400e', padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>
                            {fmt(item.reviseBOQ)}
                          </span>
                        ) : <span style={{ color: T.textMuted }}>—</span>}
                      </td>

                      {/* L - Out Qty */}
                      <td style={tdCenter}>
                        <span style={{ background: `${T.blue}15`, color: T.blue, padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>
                          {fmt(item.outQty)}
                        </span>
                      </td>

                      {/* M - Balance */}
                      <td style={tdCenter}>
                        <span style={{
                          background: isAvailable ? `${T.success}15` : `${T.danger}15`,
                          color: isAvailable ? T.success : T.danger,
                          padding: '4px 12px', borderRadius: 6, fontSize: 13, fontWeight: 800,
                        }}>
                          {fmt(balance)}
                        </span>
                      </td>

                      {/* Status */}
                      <td style={tdCenter}>
                        {isAvailable ? (
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            background: T.successBg, color: T.success,
                            padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 700,
                            border: `1px solid ${T.successBorder}`,
                          }}>
                            <CheckCircle size={11} /> Available
                          </span>
                        ) : (
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            background: T.dangerBg, color: T.danger,
                            padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 700,
                            border: `1px solid ${T.dangerBorder}`,
                          }}>
                            <XCircle size={11} /> Exhausted
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 900px) {
          .pfilter-grid-2 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .pfilter-grid-1 { grid-template-columns: 1fr !important; }
          .pfilter-grid-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default ParadiseBOQQty;