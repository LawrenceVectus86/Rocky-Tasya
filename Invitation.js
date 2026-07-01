const params = new URLSearchParams(window.location.search);

const guest = params.get("to") || "Tamu Undangan";
const table = params.get("table") || "-";
const valid = params.get("valid") || "1";

document.getElementById("guestName").innerHTML = `
<b>${guest}</b><br>
<small>Meja ${table} • Berlaku untuk ${valid} Orang</small>
`;