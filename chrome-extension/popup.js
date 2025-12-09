const API_URL = 'http://localhost:8000';

let currentData = null;

// Event listeners
document.getElementById('closeBtn').addEventListener('click', () => window.close());
document.getElementById('analyzeBtn').addEventListener('click', analyzePage);
document.getElementById('playAudioBtn').addEventListener('click', showAudioControls);
document.getElementById('downloadPdfBtn').addEventListener('click', downloadPDF);
document.getElementById('playBtn').addEventListener('click', playAudio);
document.getElementById('pauseBtn').addEventListener('click', pauseAudio);
document.getElementById('stopBtn').addEventListener('click', stopAudio);

async function analyzePage() {
  const analyzeBtn = document.getElementById('analyzeBtn');
  const loading = document.getElementById('loading');
  const results = document.getElementById('results');
  const error = document.getElementById('error');
  
  analyzeBtn.disabled = true;
  loading.classList.remove('hidden');
  results.classList.add('hidden');
  error.classList.add('hidden');
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getPageContent' });
    
    if (!response || !response.content) {
      throw new Error('Sayfa içeriği alınamadı');
    }
    
    const apiResponse = await fetch(`${API_URL}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: response.content,
        url: tab.url,
        title: tab.title
      })
    });
    
    if (!apiResponse.ok) {
      throw new Error('API hatası: ' + apiResponse.statusText);
    }
    
    const data = await apiResponse.json();
    currentData = data;
    displayResults(data);
    
  } catch (err) {
    showError(err.message);
  } finally {
    analyzeBtn.disabled = false;
    loading.classList.add('hidden');
  }
}

function displayResults(data) {
  const results = document.getElementById('results');
  const summary = document.getElementById('summary');
  const keypoints = document.getElementById('keypoints');
  const audioPlayer = document.getElementById('audioPlayer');
  
  summary.textContent = data.summary;
  
  keypoints.innerHTML = '';
  data.keypoints.forEach(point => {
    const li = document.createElement('li');
    li.textContent = point;
    keypoints.appendChild(li);
  });
  
  if (data.audio_url) {
    audioPlayer.src = `${API_URL}${data.audio_url}`;
    setupAudioPlayer();
  }
  
  results.classList.remove('hidden');
}

function showAudioControls() {
  const audioControls = document.getElementById('audioControls');
  audioControls.classList.remove('hidden');
  playAudio();
}

function setupAudioPlayer() {
  const audioPlayer = document.getElementById('audioPlayer');
  const progressBar = document.getElementById('progressBar');
  const currentTime = document.getElementById('currentTime');
  const duration = document.getElementById('duration');
  
  audioPlayer.addEventListener('loadedmetadata', () => {
    duration.textContent = formatTime(audioPlayer.duration);
  });
  
  audioPlayer.addEventListener('timeupdate', () => {
    const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBar.value = progress;
    currentTime.textContent = formatTime(audioPlayer.currentTime);
  });
  
  progressBar.addEventListener('input', (e) => {
    const time = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = time;
  });
  
  audioPlayer.addEventListener('ended', () => {
    document.getElementById('playBtn').classList.remove('hidden');
    document.getElementById('pauseBtn').classList.add('hidden');
  });
}

function playAudio() {
  const audioPlayer = document.getElementById('audioPlayer');
  audioPlayer.play();
  document.getElementById('playBtn').classList.add('hidden');
  document.getElementById('pauseBtn').classList.remove('hidden');
}

function pauseAudio() {
  const audioPlayer = document.getElementById('audioPlayer');
  audioPlayer.pause();
  document.getElementById('playBtn').classList.remove('hidden');
  document.getElementById('pauseBtn').classList.add('hidden');
}

function stopAudio() {
  const audioPlayer = document.getElementById('audioPlayer');
  audioPlayer.pause();
  audioPlayer.currentTime = 0;
  document.getElementById('playBtn').classList.remove('hidden');
  document.getElementById('pauseBtn').classList.add('hidden');
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

async function downloadPDF() {
  if (!currentData) return;
  
  // Text dosyası olarak indir
  let content = '=================================\n';
  content += '       SAYFA OZETI\n';
  content += '=================================\n\n';
  
  content += 'OZET:\n';
  content += '---------------------------------\n';
  content += currentData.summary + '\n\n';
  
  content += 'ONEMLI NOKTALAR:\n';
  content += '---------------------------------\n';
  currentData.keypoints.forEach((point, index) => {
    content += `${index + 1}. ${point}\n\n`;
  });
  
  content += '---------------------------------\n';
  content += `Olusturulma: ${new Date().toLocaleString('tr-TR')}\n`;
  
  // Blob oluştur ve indir
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sayfa-ozeti.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function showError(message) {
  const error = document.getElementById('error');
  error.textContent = '❌ Hata: ' + message;
  error.classList.remove('hidden');
}
