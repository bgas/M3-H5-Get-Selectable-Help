// popup.js
// Handles popup button click

document.getElementById('getHelp').addEventListener('click', () => {
  const fieldName = document.getElementById('fieldName').value;
  const helpURL = `https://m3prduse1b.m3.inforcloudsuite.com/help/GB/FieldHelp/xml/${encodeURIComponent(fieldName)}.xml`
  window.open(helpURL, "_blank");
});