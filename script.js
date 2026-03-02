// Copy IP Function
function copyIP() {
    const ip = "PLAY.MYSERVER.COM"; // Change this
    navigator.clipboard.writeText(ip);
    alert("IP Copied: " + ip);
}

// Simple API to get Player Count (Change 'play.hypixel.net' to your IP)
fetch('https://api.mcsrvstat.us/2/play.hypixel.net')
    .then(response => response.json())
    .then(data => {
        if(data.online) {
            document.getElementById('player-count').innerText = data.players.online;
        }
    });