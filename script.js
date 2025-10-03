// مثال لخريطة وهمية (ممكن تستبدلها بخريطة جوجل)
document.addEventListener("DOMContentLoaded", function() {
  let mapDiv = document.getElementById("mapContainer");
  mapDiv.style.width = "100%";
  mapDiv.style.height = "300px";
  mapDiv.style.background = "lightgreen";
  mapDiv.innerHTML = "<h3 style='text-align:center;padding:100px'>هنا الخريطة التفاعلية 🌍</h3>";
});