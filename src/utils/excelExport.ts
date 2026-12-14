import ExcelJS from 'exceljs';
import { ADMA_LOGO_PNG } from '../data/assets';
import { ReportCategory, SubmittedReport } from '../types/erp';
import { BRANCHES, CATEGORIES, todayISO } from './erpStore';

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

export async function exportReportsToExcel(
  list: SubmittedReport[],
  tag?: string,
  options: { includeCost?: boolean } = {}
): Promise<{ success: boolean; filename?: string; error?: string }> {
  const includeCost = options.includeCost !== false;
  try {
    const wb = new ExcelJS.Workbook();
    const logoId = wb.addImage({ base64: ADMA_LOGO_PNG, extension: 'png' });
    const fontName = 'Arial';
    const thinBorder: Partial<ExcelJS.Borders> = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' },
    };

    const usedNames = new Set<string>();
    const safeSheetName = (raw: string) => {
      const cleaned = raw.replace(/[\\/?*[\]:]/g, ' ').slice(0, 28);
      let candidate = cleaned;
      let suffix = 2;
      while (usedNames.has(candidate)) {
        candidate = `${cleaned} ${suffix++}`.slice(0, 31);
      }
      usedNames.add(candidate);
      return candidate;
    };

    const styleCell = (
      cell: ExcelJS.Cell,
      opts: {
        sz?: number;
        b?: boolean;
        h?: ExcelJS.Alignment['horizontal'];
        fill?: string;
        nf?: string;
      } = {}
    ) => {
      cell.font = { name: fontName, size: opts.sz || 11, bold: !!opts.b };
      cell.alignment = {
        horizontal: opts.h || 'center',
        vertical: 'middle',
        wrapText: true,
      };
      cell.border = thinBorder;
      if (opts.fill) {
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: opts.fill },
        };
      }
      if (opts.nf) cell.numFmt = opts.nf;
    };

    list.forEach((report) => {
      CATEGORIES.forEach((cat: ReportCategory) => {
        const items = report.items.filter((i) => i.category === cat);
        if (!items.length) return;

        const ws = wb.addWorksheet(safeSheetName(`${report.branch} ${cat}`));
        ws.views = [{ showGridLines: false }];

        if (includeCost) {
          [4, 14, 52, 9, 9, 15, 14, 16, 24].forEach((w, i) => {
            ws.getColumn(i + 1).width = w;
          });

          for (let r = 3; r <= 8; r++) {
            for (let c = 2; c <= 9; c++) {
              styleCell(ws.getCell(r, c));
            }
          }

          ws.mergeCells('B3:B6');
          ws.mergeCells('C3:H3');
          ws.mergeCells('C4:H4');
          ws.mergeCells('D5:E5');
          ws.mergeCells('B7:C7');
          ws.mergeCells('D7:E7');
          ws.getRow(3).height = 26;
          ws.getRow(4).height = 22;

          ws.addImage(logoId, {
            tl: { col: 1.1, row: 2.1 },
            ext: { width: 90, height: 90 },
          });

          ws.getCell('C3').value = 'Adma Shamran Trading Co.';
          styleCell(ws.getCell('C3'), { sz: 14, b: true });
          ws.getCell('C4').value = `${cat.toUpperCase()} ITEMS STOCK REPORT`;
          styleCell(ws.getCell('C4'), { sz: 12, b: true });

          ws.getCell('I4').value = 'Dated';
          styleCell(ws.getCell('I4'), { b: true });
          ws.getCell('I5').value = new Date(`${report.submittedAt.slice(0, 10)}T00:00:00Z`);
          styleCell(ws.getCell('I5'), { b: true, nf: 'd-mmm-yyyy' });

          ws.getCell('G5').value = 'Branch:';
          styleCell(ws.getCell('G5'), { b: true });
          ws.getCell('H5').value = report.branch;
          styleCell(ws.getCell('H5'), { b: true });

          ws.getCell('G6').value = 'Report Prepared by:';
          styleCell(ws.getCell('G6'), { b: true, h: 'right' });
          ws.mergeCells('G6:H6');
          ws.getCell('I6').value = report.preparedBy || '';
          styleCell(ws.getCell('I6'), { b: true });

          ws.getCell('D7').value = 'Quantity';
          styleCell(ws.getCell('D7'), { sz: 12, b: true });

          ['Sr.', 'Item Description', 'CTN', 'Loose', 'Unit Cost', 'Total Cost', 'Expiry Date', 'Remarks'].forEach(
            (header, idx) => {
              const cell = ws.getCell(8, idx + 2);
              cell.value = header;
              styleCell(cell, { sz: 12, b: true, fill: 'FFD9E2F3' });
            }
          );

          const rowCount = Math.max(items.length, 25);
          for (let k = 0; k < rowCount; k++) {
            const r = 9 + k;
            const item = items[k];
            for (let c = 2; c <= 9; c++) {
              styleCell(ws.getCell(r, c), { h: c === 3 || c === 9 ? 'left' : 'center' });
            }
            ws.getCell(r, 2).value = k + 1;
            if (item) {
              ws.getCell(r, 3).value = item.productName;
              ws.getCell(r, 4).value = item.ctn;
              ws.getCell(r, 5).value = item.loose;
              ws.getCell(r, 6).value = item.cost;
              ws.getCell(r, 6).numFmt = '#,##0.00';
              ws.getCell(r, 7).value = {
                formula: item.pack ? `D${r}*F${r}+E${r}*F${r}/${item.pack}` : `D${r}*F${r}`,
              };
              ws.getCell(r, 7).numFmt = '#,##0.00';
              ws.getCell(r, 8).value = new Date(`${item.expiry}T00:00:00Z`);
              ws.getCell(r, 8).numFmt = 'd-mmm-yyyy';
              ws.getCell(r, 9).value = item.remarks || '';
            }
          }

          const totalRow = 9 + rowCount;
          ws.mergeCells(totalRow, 2, totalRow, 6);
          ws.getCell(totalRow, 2).value = 'TOTAL';
          for (let c = 2; c <= 9; c++) {
            styleCell(ws.getCell(totalRow, c), { b: true, fill: 'FFD9E2F3' });
          }
          ws.getCell(totalRow, 7).value = { formula: `SUM(G9:G${totalRow - 1})` };
          ws.getCell(totalRow, 7).numFmt = '#,##0.00';
        } else {
          // Quantity-only worksheet layout for non-admin branch users
          [4, 14, 52, 11, 11, 16, 26].forEach((w, i) => {
            ws.getColumn(i + 1).width = w;
          });

          for (let r = 3; r <= 8; r++) {
            for (let c = 2; c <= 7; c++) {
              styleCell(ws.getCell(r, c));
            }
          }

          ws.mergeCells('B3:B6');
          ws.mergeCells('C3:F3');
          ws.mergeCells('C4:F4');
          ws.mergeCells('D5:E5');
          ws.mergeCells('B7:C7');
          ws.mergeCells('D7:E7');
          ws.getRow(3).height = 26;
          ws.getRow(4).height = 22;

          ws.addImage(logoId, {
            tl: { col: 1.1, row: 2.1 },
            ext: { width: 90, height: 90 },
          });

          ws.getCell('C3').value = 'Adma Shamran Trading Co.';
          styleCell(ws.getCell('C3'), { sz: 14, b: true });
          ws.getCell('C4').value = `${cat.toUpperCase()} ITEMS STOCK REPORT`;
          styleCell(ws.getCell('C4'), { sz: 12, b: true });

          ws.getCell('G4').value = 'Dated';
          styleCell(ws.getCell('G4'), { b: true });
          ws.getCell('G5').value = new Date(`${report.submittedAt.slice(0, 10)}T00:00:00Z`);
          styleCell(ws.getCell('G5'), { b: true, nf: 'd-mmm-yyyy' });

          ws.getCell('D5').value = `Branch: ${report.branch}`;
          styleCell(ws.getCell('D5'), { b: true });

          ws.getCell('F6').value = 'Prepared by:';
          styleCell(ws.getCell('F6'), { b: true, h: 'right' });
          ws.getCell('G6').value = report.preparedBy || '';
          styleCell(ws.getCell('G6'), { b: true });

          ws.getCell('D7').value = 'Quantity';
          styleCell(ws.getCell('D7'), { sz: 12, b: true });

          ['Sr.', 'Item Description', 'CTN', 'Loose', 'Expiry Date', 'Remarks'].forEach(
            (header, idx) => {
              const cell = ws.getCell(8, idx + 2);
              cell.value = header;
              styleCell(cell, { sz: 12, b: true, fill: 'FFD9E2F3' });
            }
          );

          const rowCount = Math.max(items.length, 25);
          for (let k = 0; k < rowCount; k++) {
            const r = 9 + k;
            const item = items[k];
            for (let c = 2; c <= 7; c++) {
              styleCell(ws.getCell(r, c), { h: c === 3 || c === 7 ? 'left' : 'center' });
            }
            ws.getCell(r, 2).value = k + 1;
            if (item) {
              ws.getCell(r, 3).value = item.productName;
              ws.getCell(r, 4).value = item.ctn;
              ws.getCell(r, 5).value = item.loose;
              ws.getCell(r, 6).value = new Date(`${item.expiry}T00:00:00Z`);
              ws.getCell(r, 6).numFmt = 'd-mmm-yyyy';
              ws.getCell(r, 7).value = item.remarks || '';
            }
          }

          const totalRow = 9 + rowCount;
          ws.mergeCells(totalRow, 2, totalRow, 3);
          ws.getCell(totalRow, 2).value = 'TOTAL QUANTITY';
          for (let c = 2; c <= 7; c++) {
            styleCell(ws.getCell(totalRow, c), { b: true, fill: 'FFD9E2F3' });
          }
          ws.getCell(totalRow, 4).value = { formula: `SUM(D9:D${totalRow - 1})` };
          ws.getCell(totalRow, 5).value = { formula: `SUM(E9:E${totalRow - 1})` };
        }

        ws.pageSetup = {
          orientation: 'portrait',
          fitToPage: true,
          fitToWidth: 1,
          fitToHeight: 0,
        };
      });
    });

    if (includeCost && (new Set(list.map((r) => r.branch)).size > 1 || list.length > 1)) {
      const ws = wb.addWorksheet('Consolidated');
      ws.views = [{ showGridLines: false, state: 'frozen', ySplit: 3 }];
      const map: Record<
        string,
        {
          cat: ReportCategory;
          name: string;
          cost: number;
          pack: number | null;
          q: Record<string, { ctn: number; loose: number }>;
        }
      > = {};

      list.forEach((r) =>
        r.items.forEach((i) => {
          const key = `${i.category}|${i.productCode}`;
          if (!map[key]) {
            map[key] = {
              cat: i.category,
              name: i.productName,
              cost: i.cost,
              pack: i.pack,
              q: {},
            };
          }
          if (!map[key].q[r.branch]) {
            map[key].q[r.branch] = { ctn: 0, loose: 0 };
          }
          map[key].q[r.branch].ctn += i.ctn;
          map[key].q[r.branch].loose += i.loose;
        })
      );

      const rows = Object.values(map).sort(
        (a, b) => a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name)
      );

      ws.getColumn(1).width = 6;
      ws.getColumn(2).width = 13;
      ws.getColumn(3).width = 52;
      ws.getColumn(4).width = 13;

      ws.mergeCells('A1', ws.getCell(1, 4 + BRANCHES.length * 2 + 2).address);
      ws.getCell('A1').value = 'Adma Shamran Trading Co. — CONSOLIDATED BRANCH REPORT';
      ws.getCell('A1').font = { name: fontName, size: 14, bold: true };
      ws.getCell('A1').alignment = { horizontal: 'center' };

      ['Sr.', 'Category', 'Item Description', 'Unit Cost'].forEach((h, i) => {
        ws.mergeCells(2, i + 1, 3, i + 1);
        styleCell(ws.getCell(2, i + 1), { b: true, fill: 'FFD9E2F3' });
        ws.getCell(2, i + 1).value = h;
        styleCell(ws.getCell(3, i + 1), { b: true, fill: 'FFD9E2F3' });
      });

      BRANCHES.forEach((b, i) => {
        const c = 5 + i * 2;
        ws.mergeCells(2, c, 2, c + 1);
        ws.getCell(2, c).value = b;
        styleCell(ws.getCell(2, c), { b: true, fill: 'FFB4C6E7' });
        styleCell(ws.getCell(2, c + 1), { b: true, fill: 'FFB4C6E7' });
        ['CTN', 'Loose'].forEach((h, j) => {
          const cell = ws.getCell(3, c + j);
          cell.value = h;
          styleCell(cell, { b: true, fill: 'FFD9E2F3' });
          ws.getColumn(c + j).width = 10;
        });
      });

      const tc = 5 + BRANCHES.length * 2;
      ws.mergeCells(2, tc, 3, tc);
      ws.getCell(2, tc).value = 'Total CTN (all)';
      styleCell(ws.getCell(2, tc), { b: true, fill: 'FFD9E2F3' });
      styleCell(ws.getCell(3, tc), { b: true });

      ws.mergeCells(2, tc + 1, 3, tc + 1);
      ws.getCell(2, tc + 1).value = 'Total Cost (all)';
      styleCell(ws.getCell(2, tc + 1), { b: true, fill: 'FFD9E2F3' });
      styleCell(ws.getCell(3, tc + 1), { b: true });
      ws.getColumn(tc).width = 14;
      ws.getColumn(tc + 1).width = 16;

      rows.forEach((o, k) => {
        const r = 4 + k;
        for (let c = 1; c <= tc + 1; c++) {
          styleCell(ws.getCell(r, c), { h: c === 3 ? 'left' : 'center' });
        }
        ws.getCell(r, 1).value = k + 1;
        ws.getCell(r, 2).value = o.cat;
        ws.getCell(r, 3).value = o.name;
        ws.getCell(r, 4).value = o.cost;
        ws.getCell(r, 4).numFmt = '#,##0.00';

        BRANCHES.forEach((b, i) => {
          const q = o.q[b] || { ctn: 0, loose: 0 };
          ws.getCell(r, 5 + i * 2).value = q.ctn;
          ws.getCell(r, 6 + i * 2).value = q.loose;
        });

        const ctns = BRANCHES.map((_, i) => ws.getCell(r, 5 + i * 2).address).join('+');
        const looseSum = BRANCHES.map((_, i) => ws.getCell(r, 6 + i * 2).address).join('+');
        ws.getCell(r, tc).value = {
          formula: `${ctns}${o.pack ? `+(${looseSum})/${o.pack}` : ''}`,
        };
        ws.getCell(r, tc).numFmt = '#,##0.00';
        ws.getCell(r, tc + 1).value = {
          formula: `${ws.getCell(r, tc).address}*D${r}`,
        };
        ws.getCell(r, tc + 1).numFmt = '#,##0.00';
      });

      const totalRow = 4 + rows.length;
      ws.mergeCells(totalRow, 1, totalRow, 3);
      ws.getCell(totalRow, 1).value = 'TOTAL';
      for (let c = 1; c <= tc + 1; c++) {
        styleCell(ws.getCell(totalRow, c), { b: true, fill: 'FFD9E2F3' });
      }
      if (rows.length > 0) {
        const lastCell = ws.getCell(totalRow - 1, tc + 1).address;
        const firstCell = ws.getCell(4, tc + 1).address;
        ws.getCell(totalRow, tc + 1).value = { formula: `SUM(${firstCell}:${lastCell})` };
      } else {
        ws.getCell(totalRow, tc + 1).value = 0;
      }
      ws.getCell(totalRow, tc + 1).numFmt = '#,##0.00';
    }

    const buffer = await wb.xlsx.writeBuffer();
    const filename = `Adma_Damage_Report_${list.length === 1 ? `${list[0].branch}_` : ''}${tag || todayISO()}.xlsx`;
    downloadBlob(
      new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      }),
      filename
    );
    return { success: true, filename };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to generate Excel workbook.',
    };
  }
}
