import './style.css';
import { DoublyLinkedList } from './DoublyLinkedList';
import { SongMetadata } from './SongNode';
import { songs } from './data/songs';

// UI Elements
const coverArt = document.getElementById('cover-art') as HTMLDivElement;
const songTitle = document.getElementById('song-title') as HTMLHeadingElement;
const songArtist = document.getElementById('song-artist') as HTMLParagraphElement;
const currentTimeEl = document.getElementById('current-time') as HTMLSpanElement;
const durationEl = document.getElementById('duration') as HTMLSpanElement;
const progressFill = document.getElementById('progress-fill') as HTMLDivElement;
const progressBar = document.getElementById('progress-bar') as HTMLDivElement;
const playPauseBtn = document.getElementById('play-pause-btn') as HTMLButtonElement;
const playIcon = document.getElementById('play-icon') as unknown as SVGElement;
const pauseIcon = document.getElementById('pause-icon') as unknown as SVGElement;
const prevBtn = document.getElementById('prev-btn') as HTMLButtonElement;
const nextBtn = document.getElementById('next-btn') as HTMLButtonElement;
const playlistContainer = document.getElementById('playlist-items') as HTMLUListElement;
const audio = document.getElementById('audio-player') as HTMLAudioElement;

// Queue State
const musicQueue: SongMetadata[] = [];

// Initialize List
const playlist = new DoublyLinkedList();
songs.forEach(song => playlist.append(song));

let isPlaying = false;
let currentFromQueue: SongMetadata | null = null;

// Functions
function updatePlayerUI() {
  const current = currentFromQueue ? { data: currentFromQueue } : playlist.getCurrent();
  if (!current) return;

  const { title, artist, cover, url } = current.data;
  
  songTitle.textContent = title;
  songArtist.textContent = artist;
  coverArt.style.backgroundImage = `url(${cover})`;
  
  if (audio.src !== url) {
    audio.src = url;
    if (isPlaying) audio.play();
  }

  // Update Playlist UI Highlights
  const items = document.querySelectorAll('.playlist-item');
  items.forEach(item => {
    const itemUrl = item.getAttribute('data-url');
    if (itemUrl === url) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Animation effect
  coverArt.classList.remove('playing');
  void coverArt.offsetWidth; // Trigger reflow
  if (isPlaying) coverArt.classList.add('playing');
}

function initPlaylist() {
  playlistContainer.innerHTML = '';
  playlist.toArray().forEach(song => {
    const li = document.createElement('li');
    li.className = 'playlist-item';
    li.setAttribute('data-url', song.url);
    li.innerHTML = `
      <div class="item-thumb" style="background-image: url(${song.cover})"></div>
      <div class="item-info">
        <h4>${song.title}</h4>
        <p>${song.artist}</p>
      </div>
      <button class="add-queue-btn" title="Añadir a la cola">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </button>
    `;
    
    // Click on item to play now
    li.onclick = (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('.add-queue-btn')) {
            addToQueue(song);
            return;
        }
        currentFromQueue = null;
        playlist.setCurrentByUrl(song.url);
        if (!isPlaying) togglePlay();
        else updatePlayerUI();
    };

    playlistContainer.appendChild(li);
  });
}

function addToQueue(song: SongMetadata) {
    musicQueue.push(song);
    // Show a small notification or update queue UI (to be implemented)
    console.log(`Added to queue: ${song.title}`);
    
    // Simple visual feedback
    const activeItem = Array.from(document.querySelectorAll('.playlist-item')).find(item => item.getAttribute('data-url') === song.url);
    if (activeItem) {
        activeItem.classList.add('queued');
        setTimeout(() => activeItem.classList.remove('queued'), 1000);
    }
}

function playNext() {
    if (musicQueue.length > 0) {
        currentFromQueue = musicQueue.shift() || null;
        updatePlayerUI();
    } else {
        currentFromQueue = null;
        playlist.next();
        updatePlayerUI();
    }
}

function playPrev() {
    currentFromQueue = null;
    playlist.previous();
    updatePlayerUI();
}

function togglePlay() {
  if (isPlaying) {
    audio.pause();
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    coverArt.classList.remove('playing');
  } else {
    audio.play().catch(e => console.error("Playback failed:", e));
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    coverArt.classList.add('playing');
  }
  isPlaying = !isPlaying;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlay);

prevBtn.addEventListener('click', playPrev);

nextBtn.addEventListener('click', playNext);

audio.addEventListener('timeupdate', () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = `${percent}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('ended', playNext);

progressBar.addEventListener('click', (e) => {
  const rect = progressBar.getBoundingClientRect();
  const pos = (e.clientX - rect.left) / rect.width;
  audio.currentTime = pos * audio.duration;
});

// Start
initPlaylist();
updatePlayerUI();
