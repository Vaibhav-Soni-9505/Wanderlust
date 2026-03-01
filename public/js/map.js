const mapElement = document.getElementById("map");
if (mapElement) {
  const coords = JSON.parse(mapElement.dataset.coords);
  const title = mapElement.dataset.title;

  const map = L.map("map").setView([coords[1], coords[0]], 13);

  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    {
      attribution: "&copy; OpenStreetMap & CARTO",
    },
  ).addTo(map);

  L.marker([coords[1], coords[0]]).addTo(map).bindPopup(title).openPopup();
}
