// Time and Date
function startClock() {
    const timeDisplay = document.getElementById('live-time');
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    timeDisplay.innerText = now.toLocaleString('hi-IN', options);
}
setInterval(startClock, 1000);
startClock();

// Headlines
const newsHeadlines = [
    "दुमका: बासुकीनाथ धाम में जलार्पण के लिए श्रद्धालुओं की भारी भीड़...",
    "चुनाव अपडेट: मतदाता सूची पुनरीक्षण का काम शुरू...",
    "राजनीति: सत्ता पक्ष और विपक्ष में वार-पलटवार तेज...",
    "अपराध: पुलिस ने शहर के संवेदनशील बूथों का किया मुआयना..."
];
document.getElementById('news-marquee').innerText = newsHeadlines.join(" | ★ | ");

console.log("Dumka Live Engine: Premium Version Loaded");