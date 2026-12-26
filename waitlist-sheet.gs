// Paste this into your Google Sheet: Extensions > Apps Script.
// It saves each signup in a "Waitlist" tab, and makes that tab if it isn't there.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(8000);
    const email = String(JSON.parse(e.postData.contents).email || "").trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(false);

    const book = SpreadsheetApp.getActiveSpreadsheet();
    let tab = book.getSheetByName("Waitlist");
    if (!tab) {
      tab = book.insertSheet("Waitlist");
      tab.appendRow(["Email", "Joined"]);
      tab.setFrozenRows(1);
    }
    const rows = tab.getLastRow();
    const saved = rows ? tab.getRange(1, 1, rows, 1).getValues().map((r) => String(r[0]).toLowerCase()) : [];
    // The ' makes Sheets treat it as text, never as a formula.
    if (!saved.includes(email)) tab.appendRow([/^[=+\-]/.test(email) ? "'" + email : email, new Date()]);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
