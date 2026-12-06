// Index and Search
// ==========================================
// 0. TRACK CATALOG DATA
// Replace these placeholders with your actual audio & cover file paths
// ==========================================
fetch('data/tracks.json')
    .then(response => response.json())
    .then(data => {
        if (Array.isArray(data.tracks)) {
            tracks.length = 0; // Clear existing tracks
            data.tracks.forEach(track => tracks.push(track));
            // Re-render Home and Search pages if they exist
            if (homeTrackList) {
                homeTrackList.innerHTML = '';
                tracks.forEach((track, index) => {
                    homeTrackList.appendChild(createTrackCard(track, index));
                });
            }
            if (searchResultsContainer && searchInput) {
                filterTracks(searchInput.value);
            }
        } else {
            console.error('Invalid tracks data format.');
        }
    })
    .catch(error => console.error('Error loading tracks:', error));

// ==========================================
// 1. SHARED AUDIO & PLAYER BAR LOGIC
// ==========================================
const audioPlayer = document.getElementById('audio-player');
const playerCover = document.getElementById('player-cover');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');

const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');
const volumeSlider = document.getElementById('volume-slider');

let currentTrackIndex = 0;
let isPlaying = false;

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function loadAndPlayTrack(index) {
    if (index < 0 || index >= tracks.length || !audioPlayer) return;

    currentTrackIndex = index;
    const track = tracks[currentTrackIndex];

    audioPlayer.src = track.src;

    // Update bottom player bar UI if it exists on the current page
    if (playerCover) playerCover.src = track.cover;
    if (playerTitle) playerTitle.textContent = track.title;
    if (playerArtist) playerArtist.textContent = track.artist;

    audioPlayer.play();
    isPlaying = true;
    updatePlayButtonUI();
}

function togglePlayPause() {
    if (!audioPlayer) return;

    if (!audioPlayer.src) {
        loadAndPlayTrack(0);
        return;
    }

    if (isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
    } else {
        audioPlayer.play();
        isPlaying = true;
    }
    updatePlayButtonUI();
}

function playNextTrack() {
    const nextIndex = (currentTrackIndex + 1) % tracks.length;
    loadAndPlayTrack(nextIndex);
}

function playPrevTrack() {
    const prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadAndPlayTrack(prevIndex);
}

function updatePlayButtonUI() {
    if (!playBtn) return;
    playBtn.innerHTML = isPlaying
        ? '<i class="fa-solid fa-pause" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-play" aria-hidden="true"></i>';
}

// Player Control Event Listeners
if (playBtn) playBtn.addEventListener('click', togglePlayPause);
if (nextBtn) nextBtn.addEventListener('click', playNextTrack);
if (prevBtn) prevBtn.addEventListener('click', playPrevTrack);

if (audioPlayer) {
    if (volumeSlider) {
        audioPlayer.volume = volumeSlider.value;
    }

    audioPlayer.addEventListener('loadedmetadata', () => {
        if (totalDurationEl) {
            totalDurationEl.textContent = formatTime(audioPlayer.duration);
        }
    });

    audioPlayer.addEventListener('timeupdate', () => {
        if (currentTimeEl) {
            currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
        }
        if (progressBar && audioPlayer.duration) {
            progressBar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        }
    });

    audioPlayer.addEventListener('ended', playNextTrack);
}

if (progressBar && audioPlayer) {
    progressBar.addEventListener('input', () => {
        if (audioPlayer.duration) {
            audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
        }
    });
}

if (volumeSlider && audioPlayer) {
    volumeSlider.addEventListener('input', () => {
        audioPlayer.volume = volumeSlider.value;
    });
}

// Helper to build a track card (used by both Home and Search pages)
function createTrackCard(track, index) {
    const trackElement = document.createElement('div');
    trackElement.classList.add('track-item');
    trackElement.innerHTML = `
        <img src="${track.cover}" alt="${track.title}" width="50">
        <div class="track-details">
            <h4>${track.title}</h4>
            <p>${track.artist} • ${track.album}</p>
        </div>
        <button class="play-track-btn" aria-label="Play ${track.title}">
            <i class="fa-solid fa-play"></i>
        </button>
    `;

    trackElement.addEventListener('click', () => loadAndPlayTrack(index));
    return trackElement;
}

// ==========================================
// 2. HOME PAGE LOGIC (index.html)
// ==========================================
const homeTrackList = document.getElementById('track-list');

if (homeTrackList) {
    tracks.forEach((track, index) => {
        homeTrackList.appendChild(createTrackCard(track, index));
    });
}

// ==========================================
// 3. SEARCH PAGE LOGIC (search.html)
// ==========================================
const searchResultsContainer = document.getElementById('search-results');
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');

if (searchResultsContainer && searchInput) {
    function renderSearchResults(results) {
        searchResultsContainer.innerHTML = '';

        if (results.length === 0) {
            searchResultsContainer.innerHTML = '<p class="no-results">No songs, artists, or albums found.</p>';
            return;
        }

        results.forEach(track => {
            const originalIndex = tracks.indexOf(track);
            searchResultsContainer.appendChild(createTrackCard(track, originalIndex));
        });
    }

    function filterTracks(query) {
        const cleanQuery = query.trim().toLowerCase();
        const filtered = tracks.filter(track =>
            track.title.toLowerCase().includes(cleanQuery) ||
            track.artist.toLowerCase().includes(cleanQuery) ||
            track.album.toLowerCase().includes(cleanQuery)
        );
        renderSearchResults(filtered);
    }

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            filterTracks(searchInput.value);
        });
    }

    searchInput.addEventListener('input', () => {
        filterTracks(searchInput.value);
    });

    // Check if redirected from index.html with ?q=query
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get('q');

    if (initialQuery) {
        searchInput.value = initialQuery;
        filterTracks(initialQuery);
    } else {
        renderSearchResults(tracks);
    }
}