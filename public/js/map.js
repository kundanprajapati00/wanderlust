const map = L.map("map").setView([coords[1], coords[0]], 12);

// OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// Marker
L.marker([coords[1], coords[0]])
  .addTo(map)
  .bindPopup(`<b>${locationName}</b><br>Exact Location provided after booking`)
  .openPopup();
