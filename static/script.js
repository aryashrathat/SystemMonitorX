async function updateStats() {
  try {
    const response = await fetch('/stats');
    const data = await response.json();
    document.getElementById('cpu').innerText = data.cpu + '%';
    document.getElementById('memory').innerText = data.memory + '%';
    document.getElementById('disk').innerText = data.disk + '%';
  } catch (error) {
    console.error("Error fetching system stats:", error);
  }
}

setInterval(updateStats, 2000);
window.onload = updateStats;
