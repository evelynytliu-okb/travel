/* ============================================================
   三個網頁（報名表／後台／掃碼頁）共用的設定。
   部署 Apps Script 後，只要把網址貼在這一行（不用改三個 html）。
   ============================================================ */
window.TRIP_CFG = {
  ENDPOINT: "請貼上_你的_Apps_Script_網址"
};

/* 本機測試（localhost）時改連模擬後端 dev/gas_mock_server.js，不碰正式試算表 */
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  window.TRIP_CFG.ENDPOINT = location.origin + "/exec";
}
