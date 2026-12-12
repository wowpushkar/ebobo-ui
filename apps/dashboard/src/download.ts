export function downloadFile(content: string, type: string, filename: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function csvContent(rows: readonly (readonly (string | number)[])[]) {
  const csv = rows.map((row) => row.map((value) => {
    const text = String(value).trimStart();
    const safeText = /^[=+@-]/.test(text) ? "'" + text : text;
    return '"' + safeText.replaceAll('"', '""') + '"';
  }).join(";")).join("\r\n");

  return "\ufeff" + csv;
}

export function downloadCsv(rows: readonly (readonly (string | number)[])[], filename: string) {
  downloadFile(csvContent(rows), "text/csv;charset=utf-8", filename);
}
