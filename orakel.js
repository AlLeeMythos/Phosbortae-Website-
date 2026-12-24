(() => {
  "use strict";
  const versions = [
    ["de","Das Orakel ist noch in Arbeit und derzeit nicht nutzbar."],
    ["ru","Оракул ещё в разработке и пока недоступен."],
    ["uk","Оракул ще в розробці й поки що недоступний."],
    ["en","The Oracle is still in development and is currently unavailable."],
    ["es","El oráculo sigue en desarrollo y por ahora no está disponible."]
  ];
  window.oracleStatus = i => (versions[i] || versions[0])[1];
  window.renderOracle = function(i) {
    const [lang, status] = versions[i] || versions[0];
    return '<section class="orakel-gespraech" lang="'+lang+'"><h2 class="orakel-auftakt orakel-status">'+status+'</h2></section>';
  };
})();
