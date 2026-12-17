const result = document.getElementById("nativeResult");
document.getElementById("nativeBtn").addEventListener("click", async () => {
  result.textContent = "Checking…";
  const info = await window.grid.nativeInfo();
  result.textContent = info.ok ? `C++ helper online · ${info.name} ${info.version}` : `Helper unavailable: ${info.message}`;
});
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("alt");
});
