import { FileText, Download, TrendingUp, Users, Star, Clock } from 'lucide-react';
import StatCard from '../components/StatCard';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useData } from '../context/DataContext';
import { jsPDF } from 'jspdf';
import ExcelJS from 'exceljs';

const revenueData = [
  { n: 'Sep', v: 38000 }, { n: 'Oct', v: 44000 }, { n: 'Nov', v: 52000 },
  { n: 'Dec', v: 71000 }, { n: 'Jan', v: 32000 }, { n: 'Feb', v: 48290 },
];
const deptData = [
  { n: 'Cardiology', v: 89 }, { n: 'Endocrinology', v: 58 }, { n: 'Pulmonology', v: 48 },
  { n: 'Neurology', v: 38 }, { n: 'Orthopedics', v: 32 }, { n: 'Others', v: 77 },
];
const paymentData = [
  { n: 'Insurance', v: 52, c: '#1a73e8' }, { n: 'Cash', v: 28, c: '#22c55e' }, { n: 'Card', v: 20, c: '#f59e0b' },
];
const growthData = [
  { n: 'Sep', v: 42 }, { n: 'Oct', v: 55 }, { n: 'Nov', v: 68 },
  { n: 'Dec', v: 81 }, { n: 'Jan', v: 47 }, { n: 'Feb', v: 62 },
];

const Reports = () => {
  const { billing, patients } = useData();

  // ── EXCEL EXPORT (ExcelJS — fully styled .xlsx) ───────────────
  const handleExportExcel = async () => {
    const wb = new ExcelJS.Workbook();
    wb.creator = 'MedCare HMS';
    wb.created = new Date();

    // ── Colour palette ──────────────────────────────────────────
    const C = {
      blue:      'FF1A73E8',
      darkBlue:  'FF0D1B2A',
      lightBlue: 'FFE8F0FE',
      green:     'FF16A34A',
      lightGreen:'FFDCFCE7',
      red:       'FFDC2626',
      lightRed:  'FFFEE2E2',
      amber:     'FFD97706',
      lightAmber:'FFFEF3C7',
      purple:    'FF7C3AED',
      white:     'FFFFFFFF',
      gray:      'FF64748B',
      lightGray: 'FFF0F4F8',
      rowAlt:    'FFF8FAFC',
      border:    'FFE2E8F0',
    };

    // ── Helper builders ─────────────────────────────────────────
    const hdrStyle = (bgColor, fgColor = C.white, sz = 11) => ({
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: bgColor } },
      font: { bold: true, color: { argb: fgColor }, size: sz, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: 'center', wrapText: true },
      border: {
        top:    { style: 'thin', color: { argb: C.border } },
        bottom: { style: 'thin', color: { argb: C.border } },
        left:   { style: 'thin', color: { argb: C.border } },
        right:  { style: 'thin', color: { argb: C.border } },
      },
    });

    const cellStyle = (bgColor = C.white, fgColor = 'FF1A2332', bold = false, align = 'left') => ({
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: bgColor } },
      font: { bold, color: { argb: fgColor }, size: 10, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: align, wrapText: false },
      border: {
        top:    { style: 'hair', color: { argb: C.border } },
        bottom: { style: 'hair', color: { argb: C.border } },
        left:   { style: 'hair', color: { argb: C.border } },
        right:  { style: 'hair', color: { argb: C.border } },
      },
    });

    const sectionTitle = (ws, rowNum, text, colSpan, color = C.blue) => {
      const r = ws.getRow(rowNum);
      r.height = 22;
      const c = ws.getCell(rowNum, 1);
      c.value = text;
      c.style = {
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: color } },
        font: { bold: true, color: { argb: C.white }, size: 12, name: 'Calibri' },
        alignment: { vertical: 'middle', horizontal: 'left', indent: 1 },
      };
      ws.mergeCells(rowNum, 1, rowNum, colSpan);
    };

    const setRow = (ws, rowNum, values, styles, heights = 18) => {
      const r = ws.getRow(rowNum);
      r.height = heights;
      values.forEach((v, i) => {
        const c = ws.getCell(rowNum, i + 1);
        c.value = v;
        if (styles[i]) c.style = styles[i];
      });
    };

    const totalRev = billing.reduce((s, b) => s + (b.amount || b.total || 0), 0);
    const totalPaid = billing.reduce((s, b) => s + (b.paid || (b.status === 'Paid' ? (b.amount || b.total || 0) : 0)), 0);
    const totalOut  = totalRev - totalPaid;

    // ════════════════════════════════════════════════════════════
    // SHEET 1 — COVER / SUMMARY
    // ════════════════════════════════════════════════════════════
    const ws1 = wb.addWorksheet('📊 Summary', { properties: { tabColor: { argb: C.blue } } });
    ws1.columns = [
      { width: 28 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 },
    ];

    // Big dark header
    ws1.mergeCells('A1:E3');
    const coverCell = ws1.getCell('A1');
    coverCell.value = 'MEDCARE HOSPITAL MANAGEMENT SYSTEM';
    coverCell.style = {
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: C.darkBlue } },
      font: { bold: true, color: { argb: C.white }, size: 18, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: 'center' },
    };
    ws1.getRow(1).height = 30;
    ws1.getRow(2).height = 20;
    ws1.getRow(3).height = 20;

    ws1.mergeCells('A4:E4');
    const subCell = ws1.getCell('A4');
    subCell.value = `Official Performance Report  ·  Generated: ${new Date().toLocaleString()}`;
    subCell.style = {
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: C.blue } },
      font: { color: { argb: C.white }, size: 10, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: 'center' },
    };
    ws1.getRow(4).height = 20;

    // Blank spacer
    ws1.getRow(5).height = 10;

    // 4 KPI boxes
    const kpis = [
      { label: 'Total Patients',   value: patients.length,              bg: C.lightBlue,  fg: C.blue,   icon: '👥' },
      { label: 'Total Revenue',    value: '$' + totalRev.toLocaleString(),  bg: C.lightGreen, fg: C.green,  icon: '💰' },
      { label: 'Total Collected',  value: '$' + totalPaid.toLocaleString(), bg: C.lightAmber, fg: C.amber,  icon: '✅' },
      { label: 'Outstanding',      value: '$' + totalOut.toLocaleString(),  bg: C.lightRed,   fg: C.red,    icon: '⏳' },
    ];

    // KPI label row
    const kpiLabelRow = ws1.getRow(6);
    kpiLabelRow.height = 16;
    kpis.forEach((k, i) => {
      const c = ws1.getCell(6, i + 1 + (i === 0 ? 0 : 0));
      // use columns B-E actually: shift by 1
    });

    kpis.forEach((k, i) => {
      const col = i + 1;
      // Icon + value row
      const vRow = ws1.getRow(7);
      vRow.height = 36;
      const vc = ws1.getCell(7, col);
      vc.value = `${k.icon}  ${k.value}`;
      vc.style = {
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: k.bg } },
        font: { bold: true, color: { argb: k.fg }, size: 16, name: 'Calibri' },
        alignment: { vertical: 'middle', horizontal: 'center' },
        border: { top: {style:'medium', color:{argb:k.fg}}, bottom:{style:'thin',color:{argb:C.border}}, left:{style:'thin',color:{argb:C.border}}, right:{style:'thin',color:{argb:C.border}} },
      };
      // Label row
      const lRow = ws1.getRow(8);
      lRow.height = 20;
      const lc = ws1.getCell(8, col);
      lc.value = k.label;
      lc.style = {
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: k.bg } },
        font: { bold: false, color: { argb: k.fg }, size: 9, name: 'Calibri' },
        alignment: { vertical: 'middle', horizontal: 'center' },
        border: { bottom:{style:'medium', color:{argb:k.fg}}, left:{style:'thin',color:{argb:C.border}}, right:{style:'thin',color:{argb:C.border}} },
      };
    });

    ws1.getRow(9).height = 12; // spacer

    // Revenue chart data table
    sectionTitle(ws1, 10, '  📈  Revenue by Month', 5, C.blue);
    setRow(ws1, 11,
      ['Month', 'Revenue ($)', 'Growth vs Prev', 'Min', 'Max'],
      [hdrStyle(C.blue), hdrStyle(C.blue), hdrStyle(C.blue), hdrStyle(C.blue), hdrStyle(C.blue)], 18
    );
    const maxRev = Math.max(...revenueData.map(r => r.v));
    const minRev = Math.min(...revenueData.map(r => r.v));
    revenueData.forEach((r, i) => {
      const prev = i > 0 ? revenueData[i - 1].v : r.v;
      const growth = i === 0 ? '—' : (((r.v - prev) / prev) * 100).toFixed(1) + '%';
      const isUp = i > 0 && r.v > prev;
      const rowIdx = 12 + i;
      const bg = i % 2 === 0 ? C.white : C.rowAlt;
      setRow(ws1, rowIdx,
        [r.n, r.v, growth, r.v === minRev ? '▼ Lowest' : '', r.v === maxRev ? '▲ Highest' : ''],
        [
          cellStyle(bg, 'FF1A2332', true, 'center'),
          { ...cellStyle(bg, C.blue, true, 'right'), numFmt: '$#,##0' },
          cellStyle(bg, isUp ? C.green : i === 0 ? 'FF64748B' : C.red, true, 'center'),
          cellStyle(bg, C.red, false, 'center'),
          cellStyle(bg, C.green, false, 'center'),
        ], 16
      );
    });

    ws1.getRow(18).height = 10;

    // Dept table
    sectionTitle(ws1, 19, '  🏥  Appointments by Department', 5, '22c55e'.padStart(8, 'FF').substring(0, 8) ? 'FF22C55E' : C.blue);
    setRow(ws1, 20,
      ['Department', 'Appointments', 'Share (%)', '', ''],
      [hdrStyle('FF22C55E'), hdrStyle('FF22C55E'), hdrStyle('FF22C55E'), hdrStyle('FF22C55E'), hdrStyle('FF22C55E')], 18
    );
    const totalDept = deptData.reduce((s, d) => s + d.v, 0);
    deptData.forEach((d, i) => {
      const bg = i % 2 === 0 ? C.white : C.rowAlt;
      setRow(ws1, 21 + i,
        [d.n, d.v, ((d.v / totalDept) * 100).toFixed(1) + '%', '', ''],
        [
          cellStyle(bg, 'FF1A2332', true),
          { ...cellStyle(bg, 'FF22C55E', true, 'center') },
          cellStyle(bg, 'FF1A2332', false, 'center'),
          cellStyle(bg), cellStyle(bg),
        ], 16
      );
    });

    // ════════════════════════════════════════════════════════════
    // SHEET 2 — PATIENT RECORDS
    // ════════════════════════════════════════════════════════════
    const ws2 = wb.addWorksheet('👥 Patients', { properties: { tabColor: { argb: C.blue } } });
    ws2.columns = [
      { width: 12 }, { width: 22 }, { width: 8 }, { width: 10 },
      { width: 18 }, { width: 22 }, { width: 14 }, { width: 12 },
    ];

    // Header band
    ws2.mergeCells('A1:H2');
    const p2hdr = ws2.getCell('A1');
    p2hdr.value = '  👥  MedCare HMS — Patient Records';
    p2hdr.style = {
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: C.darkBlue } },
      font: { bold: true, color: { argb: C.white }, size: 14, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: 'left', indent: 1 },
    };
    ws2.getRow(1).height = 28; ws2.getRow(2).height = 14;
    ws2.getRow(3).height = 8;

    // Column headers
    const patHdrs = ['Patient ID', 'Full Name', 'Age', 'Gender', 'Department', 'Assigned Doctor', 'Last Visit', 'Status'];
    setRow(ws2, 4, patHdrs, patHdrs.map(() => hdrStyle(C.blue)), 20);

    patients.forEach((p, i) => {
      const bg = i % 2 === 0 ? C.white : C.rowAlt;
      const statusBg = p.status === 'Active' ? C.lightGreen : C.lightRed;
      const statusFg = p.status === 'Active' ? C.green : C.red;
      setRow(ws2, 5 + i,
        [p.id, p.name, p.age, p.gender || '', p.department, p.doctor, p.lastVisit || '', p.status],
        [
          cellStyle(bg, C.blue, true, 'center'),
          cellStyle(bg, 'FF1A2332', false),
          cellStyle(bg, 'FF1A2332', false, 'center'),
          cellStyle(bg, 'FF1A2332', false, 'center'),
          cellStyle(bg, 'FF1A2332', false),
          cellStyle(bg, 'FF64748B', false),
          cellStyle(bg, 'FF64748B', false, 'center'),
          cellStyle(statusBg, statusFg, true, 'center'),
        ], 17
      );
    });

    // Freeze top rows
    ws2.views = [{ state: 'frozen', ySplit: 4 }];

    // ════════════════════════════════════════════════════════════
    // SHEET 3 — BILLING RECORDS
    // ════════════════════════════════════════════════════════════
    const ws3 = wb.addWorksheet('💰 Billing', { properties: { tabColor: { argb: 'FF22C55E' } } });
    ws3.columns = [
      { width: 14 }, { width: 20 }, { width: 28 }, { width: 14 },
      { width: 14 }, { width: 14 }, { width: 14 }, { width: 18 }, { width: 14 },
    ];

    ws3.mergeCells('A1:I2');
    const b3hdr = ws3.getCell('A1');
    b3hdr.value = '  💰  MedCare HMS — Billing & Invoice Records';
    b3hdr.style = {
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: C.darkBlue } },
      font: { bold: true, color: { argb: C.white }, size: 14, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: 'left', indent: 1 },
    };
    ws3.getRow(1).height = 28; ws3.getRow(2).height = 14;
    ws3.getRow(3).height = 8;

    const billHdrs = ['Invoice ID', 'Patient Name', 'Services', 'Total ($)', 'Paid ($)', 'Outstanding', 'Date', 'Status', 'Method'];
    setRow(ws3, 4, billHdrs, billHdrs.map(() => hdrStyle('FF22C55E')), 20);

    billing.forEach((b, i) => {
      const bg = i % 2 === 0 ? C.white : C.rowAlt;
      const bTotal = b.amount || b.total || 0;
      const bPaid = b.paid || (b.status === 'Paid' ? bTotal : 0);
      const outstanding = bTotal - bPaid;
      const sBg = b.status === 'Paid' ? C.lightGreen : b.status === 'Partial' ? C.lightAmber : C.lightRed;
      const sFg = b.status === 'Paid' ? C.green : b.status === 'Partial' ? C.amber : C.red;
      setRow(ws3, 5 + i,
        [b.id, b.patient, b.services || 'Consultation', bTotal, bPaid, outstanding, b.date || '', b.status, b.method || 'Cash'],
        [
          cellStyle(bg, C.blue, true, 'center'),
          cellStyle(bg, 'FF1A2332', true),
          cellStyle(bg, 'FF64748B', false),
          { ...cellStyle(bg, C.green, true, 'right'), numFmt: '$#,##0' },
          { ...cellStyle(bg, 'FF1A2332', false, 'right'), numFmt: '$#,##0' },
          { ...cellStyle(bg, outstanding > 0 ? C.red : C.green, true, 'right'), numFmt: '$#,##0' },
          cellStyle(bg, 'FF64748B', false, 'center'),
          cellStyle(sBg, sFg, true, 'center'),
          cellStyle(bg, 'FF64748B', false, 'center'),
        ], 17
      );
    });

    ws3.views = [{ state: 'frozen', ySplit: 4 }];

    // ════════════════════════════════════════════════════════════
    // SHEET 4 — ANALYTICS DATA
    // ════════════════════════════════════════════════════════════
    const ws4 = wb.addWorksheet('📈 Analytics', { properties: { tabColor: { argb: 'FF7C3AED' } } });
    ws4.columns = [{ width: 22 }, { width: 18 }, { width: 18 }, { width: 18 }];

    ws4.mergeCells('A1:D2');
    const a4hdr = ws4.getCell('A1');
    a4hdr.value = '  📈  MedCare HMS — Analytics & Chart Data';
    a4hdr.style = {
      fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: C.darkBlue } },
      font: { bold: true, color: { argb: C.white }, size: 14, name: 'Calibri' },
      alignment: { vertical: 'middle', horizontal: 'left', indent: 1 },
    };
    ws4.getRow(1).height = 28; ws4.getRow(2).height = 14;

    let ar = 3;
    const analytics = [
      { title: '📊  Revenue by Month', headers: ['Month', 'Revenue ($)', 'Growth vs Prev'], color: C.blue,
        rows: revenueData.map((r, i) => {
          const prev = i > 0 ? revenueData[i - 1].v : r.v;
          return [r.n, r.v, i === 0 ? '—' : (((r.v - prev) / prev) * 100).toFixed(1) + '%'];
        })
      },
      { title: '🏥  Appointments by Department', headers: ['Department', 'Count', 'Share (%)'], color: 'FF22C55E',
        rows: deptData.map(d => [d.n, d.v, ((d.v / totalDept) * 100).toFixed(1) + '%'])
      },
      { title: '💳  Payment Methods', headers: ['Method', 'Share (%)', ''], color: 'FFF59E0B',
        rows: paymentData.map(p => [p.n, p.v + '%', ''])
      },
      { title: '📅  New Patient Growth', headers: ['Month', 'New Patients', ''], color: 'FF7C3AED',
        rows: growthData.map(g => [g.n, g.v, ''])
      },
    ];

    analytics.forEach(sec => {
      ws4.getRow(ar).height = 8; ar++;
      ws4.mergeCells(ar, 1, ar, 4);
      const tc = ws4.getCell(ar, 1);
      tc.value = sec.title;
      tc.style = {
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: sec.color } },
        font: { bold: true, color: { argb: C.white }, size: 11, name: 'Calibri' },
        alignment: { vertical: 'middle', horizontal: 'left', indent: 1 },
      };
      ws4.getRow(ar).height = 20; ar++;
      setRow(ws4, ar, sec.headers, sec.headers.map(() => hdrStyle(sec.color, C.white, 10)), 17); ar++;
      sec.rows.forEach((row, i) => {
        const bg = i % 2 === 0 ? C.white : C.rowAlt;
        setRow(ws4, ar, row, row.map(() => cellStyle(bg, 'FF1A2332')), 15); ar++;
      });
    });

    // ── Save workbook ───────────────────────────────────────────
    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedCare_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ── PDF EXPORT ────────────────────────────────────────────────
  const handleExportPDF = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    const BLUE = [26, 115, 232];
    const DARK = [13, 27, 42];
    const GRAY = [100, 116, 139];
    const WHITE = [255, 255, 255];
    const GREEN = [34, 197, 94];
    const AMBER = [245, 158, 11];

    const addFooter = (pageNum, total) => {
      doc.setFillColor(...DARK);
      doc.rect(0, H - 10, W, 10, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(7.5); doc.setFont('helvetica', 'normal');
      doc.text('MedCare Hospital Management System  ©2026  —  Confidential Document', 14, H - 3.5);
      doc.text(`Page ${pageNum} / ${total}`, W - 14, H - 3.5, { align: 'right' });
    };

    // ── COVER PAGE ──────────────────────────────────────────────
    // Full dark background
    doc.setFillColor(...DARK);
    doc.rect(0, 0, W, H, 'F');

    // Blue accent bar left
    doc.setFillColor(...BLUE);
    doc.rect(0, 0, 6, H, 'F');

    // Top decorative circle
    doc.setFillColor(26, 115, 232, 0.15);
    doc.circle(W - 20, 30, 50, 'F');
    doc.setFillColor(26, 115, 232, 0.08);
    doc.circle(W + 10, 60, 70, 'F');

    // Logo circle
    doc.setFillColor(...BLUE);
    doc.circle(35, 60, 14, 'F');
    doc.setTextColor(...WHITE);
    doc.setFontSize(18); doc.setFont('helvetica', 'bold');
    doc.text('+', 32.5, 64);

    // Title
    doc.setTextColor(...WHITE);
    doc.setFontSize(28); doc.setFont('helvetica', 'bold');
    doc.text('MedCare HMS', 55, 58);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text('Hospital Management System', 55, 66);

    // Horizontal divider
    doc.setDrawColor(...BLUE);
    doc.setLineWidth(0.5);
    doc.line(14, 82, W - 14, 82);

    // Report title
    doc.setTextColor(...WHITE);
    doc.setFontSize(22); doc.setFont('helvetica', 'bold');
    doc.text('Performance Report', 14, 100);
    doc.setFontSize(12); doc.setFont('helvetica', 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text('Comprehensive Hospital Analytics & Statistics', 14, 110);

    // Date badge
    doc.setFillColor(26, 115, 232);
    doc.roundedRect(14, 118, 80, 11, 3, 3, 'F');
    doc.setTextColor(...WHITE);
    doc.setFontSize(9); doc.setFont('helvetica', 'bold');
    doc.text(`Generated: ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}`, 18, 125);

    // Summary stat boxes on cover
    const coverStats = [
      { label: 'Total Patients', value: String(patients.length), color: BLUE },
      { label: 'Total Revenue', value: '$' + billing.reduce((s, b) => s + (b.amount || b.total || 0), 0).toLocaleString(), color: GREEN },
      { label: 'Total Invoices', value: String(billing.length), color: AMBER },
      { label: 'Collected', value: '$' + billing.reduce((s, b) => s + (b.paid || (b.status === 'Paid' ? (b.amount || b.total || 0) : 0)), 0).toLocaleString(), color: [167, 139, 250] },
    ];
    const boxW = (W - 28 - 12) / 4;
    coverStats.forEach((s, i) => {
      const bx = 14 + i * (boxW + 4);
      doc.setFillColor(255, 255, 255, 0.05);
      doc.setDrawColor(...s.color);
      doc.setLineWidth(0.8);
      doc.roundedRect(bx, 142, boxW, 28, 3, 3, 'D');
      doc.setFillColor(...s.color);
      doc.roundedRect(bx, 142, boxW, 4, 3, 3, 'F');
      doc.rect(bx, 144, boxW, 2, 'F');
      doc.setTextColor(...s.color);
      doc.setFontSize(15); doc.setFont('helvetica', 'bold');
      doc.text(s.value, bx + boxW / 2, 159, { align: 'center' });
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(7.5); doc.setFont('helvetica', 'normal');
      doc.text(s.label, bx + boxW / 2, 166, { align: 'center' });
    });

    // Bottom section list on cover
    const items = ['Patient Records & Medical History', 'Revenue & Financial Analytics', 'Appointment Statistics by Department', 'Billing & Payment Reports'];
    doc.setFontSize(10); doc.setFont('helvetica', 'bold'); doc.setTextColor(...WHITE);
    doc.text('Report Contents:', 14, 192);
    items.forEach((item, i) => {
      doc.setFillColor(...BLUE);
      doc.circle(18, 200 + i * 10, 1.5, 'F');
      doc.setTextColor(200, 210, 230);
      doc.setFontSize(9); doc.setFont('helvetica', 'normal');
      doc.text(item, 22, 200.5 + i * 10);
    });

    // Watermark
    doc.setTextColor(40, 60, 80);
    doc.setFontSize(60); doc.setFont('helvetica', 'bold');
    doc.text('CONFIDENTIAL', W / 2, H / 2 + 30, { align: 'center', angle: 45 });

    // ── PAGE 2: Analytics ──────────────────────────────────────
    doc.addPage();
    doc.setFillColor(245, 248, 252);
    doc.rect(0, 0, W, H, 'F');

    // Page header band
    doc.setFillColor(...BLUE);
    doc.rect(0, 0, W, 18, 'F');
    doc.setTextColor(...WHITE);
    doc.setFontSize(10); doc.setFont('helvetica', 'bold');
    doc.text('MedCare HMS — Analytics Report', 14, 11.5);
    doc.setFontSize(8); doc.setFont('helvetica', 'normal');
    doc.text(new Date().toLocaleDateString(), W - 14, 11.5, { align: 'right' });

    // Helper: draw section header
    let y2 = 26;
    const sectionHeader = (title, yy) => {
      doc.setFillColor(...BLUE);
      doc.rect(14, yy, 3, 7, 'F');
      doc.setTextColor(...DARK);
      doc.setFontSize(11); doc.setFont('helvetica', 'bold');
      doc.text(title, 20, yy + 5.5);
      doc.setDrawColor(220, 228, 240);
      doc.setLineWidth(0.3);
      doc.line(14, yy + 9, W - 14, yy + 9);
      return yy + 14;
    };

    // Helper: draw a mini horizontal bar chart
    const drawBarChart = (data, xOrig, yOrig, bw, bh, color, formatter) => {
      const maxV = Math.max(...data.map(d => d.v));
      const barH = (bh - 8) / data.length;
      data.forEach((d, i) => {
        const barLen = ((d.v / maxV) * bw * 0.72);
        const by = yOrig + i * barH + 1;
        // Label
        doc.setFontSize(7.5); doc.setFont('helvetica', 'normal'); doc.setTextColor(...GRAY);
        doc.text(d.n, xOrig, by + barH * 0.55);
        // Background bar
        doc.setFillColor(230, 236, 248);
        doc.roundedRect(xOrig + 22, by, bw * 0.72, barH - 3, 1, 1, 'F');
        // Filled bar
        doc.setFillColor(...color);
        if (barLen > 1) doc.roundedRect(xOrig + 22, by, barLen, barH - 3, 1, 1, 'F');
        // Value label
        doc.setTextColor(...color);
        doc.setFont('helvetica', 'bold');
        doc.text(formatter ? formatter(d.v) : String(d.v), xOrig + 22 + barLen + 2, by + barH * 0.55);
      });
    };

    // Revenue chart
    y2 = sectionHeader('Revenue by Month (6-Month Trend)', y2);
    drawBarChart(revenueData, 14, y2, 82, revenueData.length * 9, BLUE, v => '$' + (v / 1000).toFixed(0) + 'k');
    y2 += revenueData.length * 9 + 6;

    // Appointments by Dept
    y2 = sectionHeader('Appointments by Department', y2);
    drawBarChart(deptData, 14, y2, 82, deptData.length * 9, [34, 197, 94]);
    y2 += deptData.length * 9 + 6;

    // Payment methods as colored blocks
    y2 = sectionHeader('Payment Methods Distribution', y2);
    const pmTotal = paymentData.reduce((s, d) => s + d.v, 0);
    let pmX = 14;
    const pmBarW = W - 28;
    const pmColors = [[26, 115, 232], [34, 197, 94], [245, 158, 11]];
    paymentData.forEach((p, i) => {
      const segW = (p.v / pmTotal) * pmBarW;
      doc.setFillColor(...pmColors[i]);
      if (i === 0) doc.roundedRect(pmX, y2, segW, 8, 2, 2, 'F');
      else if (i === paymentData.length - 1) { doc.roundedRect(pmX, y2, segW, 8, 2, 2, 'F'); }
      else doc.rect(pmX, y2, segW, 8, 'F');
      pmX += segW;
    });
    y2 += 11;
    paymentData.forEach((p, i) => {
      doc.setFillColor(...pmColors[i]);
      doc.circle(14 + i * 50, y2 + 2, 2, 'F');
      doc.setTextColor(...DARK); doc.setFontSize(8); doc.setFont('helvetica', 'normal');
      doc.text(`${p.n}: ${p.v}%`, 18 + i * 50, y2 + 2.5);
    });
    y2 += 10;

    // Patient Growth
    y2 = sectionHeader('New Patient Growth', y2);
    drawBarChart(growthData, 14, y2, 82, growthData.length * 9, [167, 139, 250]);
    y2 += growthData.length * 9 + 4;

    addFooter(2, 3);

    // ── PAGE 3: Records ────────────────────────────────────────
    doc.addPage();
    doc.setFillColor(245, 248, 252);
    doc.rect(0, 0, W, H, 'F');
    doc.setFillColor(...BLUE);
    doc.rect(0, 0, W, 18, 'F');
    doc.setTextColor(...WHITE);
    doc.setFontSize(10); doc.setFont('helvetica', 'bold');
    doc.text('MedCare HMS — Patient & Billing Records', 14, 11.5);
    doc.setFontSize(8); doc.setFont('helvetica', 'normal');
    doc.text(new Date().toLocaleDateString(), W - 14, 11.5, { align: 'right' });

    let y3 = 26;
    const drawProfTable = (headers, rows, colWidths, yy, accentColor) => {
      const totalW = colWidths.reduce((a, b) => a + b, 0);
      // Header
      doc.setFillColor(...accentColor);
      doc.roundedRect(14, yy, totalW, 9, 2, 2, 'F');
      doc.setTextColor(...WHITE); doc.setFontSize(8); doc.setFont('helvetica', 'bold');
      let cx = 16;
      headers.forEach((h, i) => { doc.text(h, cx, yy + 6); cx += colWidths[i]; });
      yy += 9;
      rows.forEach((row, idx) => {
        if (idx % 2 === 0) {
          doc.setFillColor(240, 245, 255);
          doc.rect(14, yy, totalW, 7, 'F');
        } else {
          doc.setFillColor(...WHITE);
          doc.rect(14, yy, totalW, 7, 'F');
        }
        doc.setDrawColor(220, 228, 240); doc.setLineWidth(0.1);
        doc.line(14, yy + 7, 14 + totalW, yy + 7);
        doc.setTextColor(...DARK); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5);
        cx = 16;
        row.forEach((cell, ci) => {
          if (ci === row.length - 1) {
            // Status badge coloring
            const val = String(cell);
            if (val === 'Active' || val === 'Paid') doc.setTextColor(22, 163, 74);
            else if (val === 'Overdue' || val === 'Inactive' || val === 'Cancelled') doc.setTextColor(220, 38, 38);
            else if (val === 'Partial' || val === 'Pending') doc.setTextColor(217, 119, 6);
            else doc.setTextColor(...DARK);
            doc.setFont('helvetica', 'bold');
          } else {
            doc.setTextColor(...DARK); doc.setFont('helvetica', 'normal');
          }
          doc.text(String(cell).substring(0, 18), cx, yy + 5);
          cx += colWidths[ci];
        });
        yy += 7;
      });
      return yy + 4;
    };

    y3 = sectionHeader('Patient Records', y3);
    y3 = drawProfTable(
      ['ID', 'Name', 'Age', 'Department', 'Doctor', 'Status'],
      patients.slice(0, 18).map(p => [p.id, (p.name || '').substring(0, 14), String(p.age || ''), (p.department || '').substring(0, 12), (p.doctor || '').substring(0, 14), p.status]),
      [18, 38, 12, 32, 36, 18],
      y3,
      BLUE
    );

    y3 = sectionHeader('Billing Records', y3 + 2);
    drawProfTable(
      ['Invoice', 'Patient', 'Services', 'Total', 'Paid', 'Status'],
      billing.slice(0, 14).map(b => {
        const bTotal = b.amount || b.total || 0;
        const bPaid = b.paid || (b.status === 'Paid' ? bTotal : 0);
        return [b.id, (b.patient || '').substring(0, 12), (b.services || 'Consultation').substring(0, 18), '$' + bTotal.toLocaleString(), '$' + bPaid.toLocaleString(), b.status];
      }),
      [20, 32, 46, 22, 22, 16],
      y3,
      [34, 197, 94]
    );

    addFooter(3, 3);
    addFooter(1, 3); // retroactively set cover footer

    doc.save(`MedCare_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div>
      <div className="page-header-row">
        <div className="page-header">
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Comprehensive hospital performance insights</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-outline" onClick={handleExportPDF}>
            <FileText size={16} /> Export PDF
          </button>
          <button className="btn-primary" onClick={handleExportExcel}>
            <Download size={16} /> Export Excel
          </button>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <StatCard icon={<TrendingUp size={22} color="#1a73e8" />} iconBg="#dbeafe" trend="14.2%" trendUp={true} value="$48,290" label="Total Revenue (Feb)" />
        <StatCard icon={<Users size={22} color="#16a34a" />} iconBg="#dcfce7" trend="9.6%" trendUp={true} value={patients.length.toString()} label="Total Patients" />
        <StatCard icon={<Star size={22} color="#d97706" />} iconBg="#fef3c7" trend="3.1%" trendUp={true} value="4.8/5" label="Patient Satisfaction" />
        <StatCard icon={<Clock size={22} color="#7c3aed" />} iconBg="#ede9fe" trend="8.3%" trendUp={false} value="18 min" label="Avg Wait Time" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        <div className="card">
          <div className="card-body">
            <div style={{ fontSize: '14px', fontWeight: 600 }}>Revenue by Month</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>6-month revenue trend</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} tickFormatter={v => '$' + (v / 1000) + 'k'} />
                <Tooltip formatter={v => ['$' + v.toLocaleString(), 'Revenue']} />
                <Bar dataKey="v" fill="rgba(26,115,232,0.85)" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div style={{ fontSize: '14px', fontWeight: 600 }}>Appointments by Department</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>February 2026</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{ fontSize: 9 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="v" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div style={{ fontSize: '14px', fontWeight: 600 }}>Payment Methods</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>Distribution of payments</div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={paymentData} dataKey="v" nameKey="n" innerRadius={60} outerRadius={80} stroke="none">
                  {paymentData.map((e, i) => <Cell key={i} fill={e.c} />)}
                </Pie>
                <Tooltip formatter={v => [v + '%', 'Share']} />
                <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div style={{ fontSize: '14px', fontWeight: 600 }}>Patient Growth</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>New patients over 6 months</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line type="monotone" dataKey="v" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4, fill: '#7c3aed' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
