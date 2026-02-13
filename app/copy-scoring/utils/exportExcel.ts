'use client';

import * as XLSX from 'xlsx';
import { message } from 'antd';
import { studentAnswerService } from '../../../lib/crudAutoScoring';
import { SUBSOALS, extractSubScoresWotWou } from './extractSubScores';

export async function handleExportExcel() {
  try {
    const { data, error } = await studentAnswerService.getAllAnswers();
    if (error) throw new Error(error);
    if (!data?.length) {
      message.info('Belum ada data untuk diexport.');
      return;
    }

    const detailKeys = SUBSOALS.flatMap(k => [`${k}_WoU`, `${k}_WoT`]);
    const headers = ['Nama', ...detailKeys];

    const rows = data.map((row: any) => {
      const detail = extractSubScoresWotWou(row);
      const obj: Record<string, any> = { Nama: row?.nama ?? '' };
      detailKeys.forEach(key => { obj[key] = detail[key] ?? 0; });
      return obj;
    });

    const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Scores');

    const ts = new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');
    XLSX.writeFile(wb, `export-skor-detail-${ts}.xlsx`);
    message.success('Excel berhasil dibuat.');
  } catch (err: any) {
    console.error(err);
    message.error(`Gagal export Excel: ${err?.message ?? err}`);
  }
}
