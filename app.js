// --- Song Database (using provided Cloudinary URLs) ---
const songs = [
  {
    id: 1,
    title: "Thayya Thayya",
    artist: "Hariharan, A.R. Rahman",
    album: "Dil Se",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189123/Thayya_Thayya_-_Hariharan_lxecbh.mp3",
    cover: "images/dil_se.png",
    duration: "6:49"
  },
  {
    id: 2,
    title: "Kulirudha Pulla",
    artist: "Sid Sriram, Sangeetha Karuppiah, Santhosh Narayanan",
    album: "Lal Salaam",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189117/Kulirudha_Pulla_-_Song_Video_Sid_Sriram_Sangeetha_Karuppiah_Santhosh_Narayanan_-_Divo_Music_voktom.mp3",
    cover: "images/santhosh_narayanan.png",
    duration: "4:57"
  },
  {
    id: 3,
    title: "Veerapandi Kotayyile",
    artist: "A. R. Rahman",
    album: "Thiruda Thiruda",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189117/Thiruda_Thiruda_-_Veerapandi_Kotayyile_Lyric_A._R._Rahman_-_SonyMusicSouthVEVO_nvindl.mp3",
    cover: "images/thiruda_thiruda.png",
    duration: "6:36"
  },
  {
    id: 4,
    title: "Deewaana Deewaana",
    artist: "Shreya Ghoshal, Kunal Ganjawala, AR Rahman",
    album: "Tere Ishk Mein",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189108/Deewaana_Deewaana_Tere_Ishk_Mein_320_Kbps_zkey7l.mp3",
    cover: "images/tere_ishk_mein.png",
    duration: "5:38"
  },
  {
    id: 5,
    title: "Kannae Kanmaniye",
    artist: "Dhanush, Kriti, AR Rahman",
    album: "Tere Ishk Mein",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189108/Full_Video_Kannae_Kanmaniye_Tere_Ishk_Mein_Dhanush_Kriti_AR_Rahman_Aanand_L_Rai_Bhushan_K_-_T-Series_Tamil_twn3ql.mp3",
    cover: "images/tere_ishk_mein.png",
    duration: "5:32"
  },
  {
    id: 6,
    title: "Rasathi",
    artist: "A.R. Rahman",
    album: "Thiruda Thiruda",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189106/Thiruda_Thiruda_-_Rasathi_Lyric_A.R._Rahman_-_SonyMusicSouthVEVO_ox8pha.mp3",
    cover: "images/thiruda_thiruda.png",
    duration: "4:35"
  },
  {
    id: 7,
    title: "Ye Rasa",
    artist: "Yuvan Shankar Raja, Ilayaraaja",
    album: "MaaManithan",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189105/Yuvan_Shankar_Raja_Ft._Ilayaraaja_-_Ye_Rasa_MaaManithan_-_MaaManithan_Movie_-_U1_Records_fiwj8t.mp3",
    cover: "images/yuvan_hits.png",
    duration: "4:05"
  },
  {
    id: 8,
    title: "Vaanam",
    artist: "Yuvan Shankar Raja",
    album: "Vaanam",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189103/Vaanam_-_Yuvan_Shankar_Raja_bjgi53.mp3",
    cover: "images/yuvan_hits.png",
    duration: "3:44"
  },
  {
    id: 9,
    title: "Othaiyila",
    artist: "Vijay Sethupathi, Santhosh Narayanan",
    album: "Iraivi",
    url: "https://res.cloudinary.com/dt6j2n7r5/video/upload/v1781189102/Iraivi_-_Othaiyila_VIdeo_Vijay_Sethupathi_Santhosh_Narayanan_-_SonyMusicSouthVEVO_wdalkp.mp3",
    cover: "images/santhosh_narayanan.png",
    duration: "2:11"
  }
];

// --- App State ---
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let volume = 0.8; // default 80%
let previousVolume = 0.8;
let likedSongsList = [1, 2, 3, 4, 5, 6, 7, 8, 9]; // Initially like all songs
let currentPlaylist = [...songs];

// --- DOM Elements ---
const audio = document.getElementById('main-audio');
const playPauseBtn = document.getElementById('ctrl-play-pause');
const prevBtn = document.getElementById('ctrl-prev');
const nextBtn = document.getElementById('ctrl-next');
const shuffleBtn = document.getElementById('ctrl-shuffle');
const repeatBtn = document.getElementById('ctrl-repeat');

const seekSlider = document.getElementById('seek-slider');
const progressFill = document.getElementById('progress-fill');
const progressHandle = document.getElementById('progress-handle');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');

const volumeSlider = document.getElementById('volume-slider');
const volumeFill = document.getElementById('volume-fill');
const volumeHandle = document.getElementById('volume-handle');
const volumeMuteBtn = document.getElementById('ctrl-volume-mute');

// Player Left Details
const playerCover = document.getElementById('player-cover');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playerLikeBtn = document.getElementById('player-like-btn');

// Page Tabs
const navHome = document.getElementById('nav-home');
const navSearchMenu = document.getElementById('nav-search-menu');
const libLikedSongs = document.getElementById('lib-liked-songs');

const tabHome = document.getElementById('tab-home');
const tabSearch = document.getElementById('tab-search');
const tabLikedSongs = document.getElementById('tab-liked-songs');

const searchHeaderContainer = document.getElementById('header-search-container');
const searchInput = document.getElementById('search-input');
const searchClearBtn = document.getElementById('search-clear-btn');
const searchBrowse = document.getElementById('search-browse-categories');
const searchResults = document.getElementById('search-results');
const searchSongsList = document.getElementById('search-songs-list');

// Liked Songs table & banner
const likedSongsTbody = document.getElementById('liked-songs-tbody');
const likedBannerCount = document.getElementById('liked-banner-count');
const likedBannerDuration = document.getElementById('liked-banner-duration');
const libLikedCount = document.getElementById('lib-liked-count');
const playlistPlayAllBtn = document.getElementById('playlist-play-all-btn');
const playlistShuffleBtn = document.getElementById('playlist-shuffle-btn');

// --- Initialization ---
window.addEventListener('DOMContentLoaded', () => {
  // Set initial greeting
  setGreeting();
  
  // Set initial audio source
  loadTrack(currentSongIndex);
  
  // Sync initial volume UI
  syncVolumeUI(volume * 100);
  audio.volume = volume;

  // Render initial Liked Songs tab
  renderLikedSongs();
  
  // Bind all event listeners
  bindEvents();
});

// --- Dynamic Greeting ---
function setGreeting() {
  const greetingEl = document.getElementById('dynamic-greeting');
  const hour = new Date().getHours();
  let text = "Good evening";
  if (hour < 12) text = "Good morning";
  else if (hour < 18) text = "Good afternoon";
  greetingEl.textContent = text;
}

// --- Navigation Management (SPA switching) ---
function switchTab(targetTab) {
  // Reset active tabs
  tabHome.classList.remove('active-tab');
  tabSearch.classList.remove('active-tab');
  tabLikedSongs.classList.remove('active-tab');
  
  // Reset active navigation highlights
  navHome.classList.remove('active');
  navSearchMenu.classList.remove('active');
  libLikedSongs.classList.remove('active-playlist');
  
  // Show/Hide search header input
  if (targetTab === 'search') {
    searchHeaderContainer.classList.remove('hidden');
    searchInput.focus();
  } else {
    searchHeaderContainer.classList.add('hidden');
  }

  // Activate target
  if (targetTab === 'home') {
    tabHome.classList.add('active-tab');
    navHome.classList.add('active');
  } else if (targetTab === 'search') {
    tabSearch.classList.add('active-tab');
    navSearchMenu.classList.add('active');
  } else if (targetTab === 'liked') {
    tabLikedSongs.classList.add('active-tab');
    libLikedSongs.classList.add('active-playlist');
    renderLikedSongs();
  }
  
  // Scroll to top
  document.getElementById('content-scroll').scrollTop = 0;
}

// --- Music Player Core Logic ---

// Load a track
function loadTrack(index, playImmediately = false) {
  if (index < 0 || index >= currentPlaylist.length) return;
  
  currentSongIndex = index;
  const track = currentPlaylist[currentSongIndex];
  
  audio.src = track.url;
  audio.load();
  
  // Update Player Details
  playerCover.src = track.cover;
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  timeTotal.textContent = track.duration;
  timeCurrent.textContent = "0:00";
  
  // Sync Like button state
  updateLikeBtnState(track.id);
  
  // Sync seekbar visuals
  updateProgressUI(0);
  
  if (playImmediately) {
    playAudio();
  } else {
    pauseAudio();
  }
}

// Play Audio
function playAudio() {
  audio.play()
    .then(() => {
      isPlaying = true;
      playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      syncPlayPauseStateUI();
    })
    .catch(err => {
      console.error("Playback failed:", err);
      isPlaying = false;
      playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      syncPlayPauseStateUI();
    });
}

// Pause Audio
function pauseAudio() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  syncPlayPauseStateUI();
}

// Toggle Play/Pause
function togglePlayPause() {
  if (isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

// Next Track
function nextTrack() {
  if (isShuffle) {
    const randomIndex = Math.floor(Math.random() * currentPlaylist.length);
    loadTrack(randomIndex, true);
  } else {
    let nextIndex = currentSongIndex + 1;
    if (nextIndex >= currentPlaylist.length) {
      nextIndex = 0; // loop back to first
    }
    loadTrack(nextIndex, true);
  }
}

// Previous Track
function prevTrack() {
  // If track is more than 3 seconds in, restart it instead of going back
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    updateProgressUI(0);
    playAudio();
  } else {
    let prevIndex = currentSongIndex - 1;
    if (prevIndex < 0) {
      prevIndex = currentPlaylist.length - 1; // loop to last
    }
    loadTrack(prevIndex, true);
  }
}

// --- Like Songs System ---
function toggleLikeSong(songId) {
  const index = likedSongsList.indexOf(songId);
  if (index === -1) {
    // Like it
    likedSongsList.push(songId);
  } else {
    // Unlike it
    likedSongsList.splice(index, 1);
  }
  
  // Sort list to preserve original database order
  likedSongsList.sort((a, b) => a - b);
  
  // Sync UI
  updateLikeBtnState(songs[currentSongIndex].id);
  renderLikedSongs();
  
  // Highlight active sidebar counts
  libLikedCount.textContent = likedSongsList.length;
}

function updateLikeBtnState(songId) {
  const isLiked = likedSongsList.includes(songId);
  
  // Player Bar heart
  if (isLiked) {
    playerLikeBtn.classList.add('liked');
    playerLikeBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
  } else {
    playerLikeBtn.classList.remove('liked');
    playerLikeBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
  }
}

// Calculate total duration for liked tracks
function calculateLikedDuration(likedTracks) {
  let totalSec = 0;
  likedTracks.forEach(song => {
    const parts = song.duration.split(':');
    const min = parseInt(parts[0], 10);
    const sec = parseInt(parts[1], 10);
    totalSec += (min * 60) + sec;
  });
  
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  
  if (h > 0) {
    return `${h} hr ${m} min`;
  }
  return `${m} min ${s} sec`;
}

// Render the Liked Songs tab content
function renderLikedSongs() {
  likedSongsTbody.innerHTML = "";
  
  const likedTracks = songs.filter(song => likedSongsList.includes(song.id));
  
  // Update banner headers
  likedBannerCount.textContent = `${likedTracks.length} song${likedTracks.length === 1 ? '' : 's'}`;
  likedBannerDuration.textContent = calculateLikedDuration(likedTracks);
  libLikedCount.textContent = likedSongsList.length;
  
  if (likedTracks.length === 0) {
    likedSongsTbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 40px 0;">
          <i class="fa-regular fa-heart" style="font-size: 2.5rem; margin-bottom: 12px; display: block;"></i>
          <span>Songs you like will appear here</span>
        </td>
      </tr>
    `;
    return;
  }
  
  likedTracks.forEach((song, index) => {
    const isCurrentSong = currentPlaylist[currentSongIndex]?.id === song.id;
    const isPlayingRow = isCurrentSong && isPlaying;
    
    const tr = document.createElement('tr');
    tr.dataset.songId = song.id;
    tr.className = isCurrentSong ? 'active-row' : '';
    if (isPlayingRow) tr.classList.add('playing');
    
    // Custom number cell (showing index or play icon or animated equalizer)
    let indexCellContent = "";
    if (isCurrentSong) {
      indexCellContent = `
        <div class="equalizer-icon">
          <div class="equalizer-bar"></div>
          <div class="equalizer-bar"></div>
          <div class="equalizer-bar"></div>
        </div>
      `;
    } else {
      indexCellContent = `
        <span class="table-index-span">${index + 1}</span>
        <i class="fa-solid fa-play table-play-icon"></i>
      `;
    }
    
    tr.innerHTML = `
      <td class="col-num">${indexCellContent}</td>
      <td class="col-title">
        <div class="table-title-cell">
          <img src="${song.cover}" alt="cover" class="table-song-img">
          <div class="table-title-details">
            <span class="table-song-title">${song.title}</span>
            <span class="table-song-artist">${song.artist}</span>
          </div>
        </div>
      </td>
      <td class="col-album"><span class="table-song-album">${song.album}</span></td>
      <td class="col-date"><span class="table-song-date">Jun 11, 2026</span></td>
      <td class="col-like">
        <button class="table-like-btn liked" data-id="${song.id}">
          <i class="fa-solid fa-heart"></i>
        </button>
      </td>
      <td class="col-time"><span class="table-song-time">${song.duration}</span></td>
    `;
    
    // Play on row double click or single click (except when clicking on heart button)
    tr.addEventListener('click', (e) => {
      if (e.target.closest('.table-like-btn')) return;
      
      // Load and play song
      const songDbIndex = songs.findIndex(s => s.id === song.id);
      currentPlaylist = [...songs];
      loadTrack(songDbIndex, true);
    });
    
    // Heart click binder
    const trHeart = tr.querySelector('.table-like-btn');
    trHeart.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLikeSong(song.id);
    });
    
    likedSongsTbody.appendChild(tr);
  });
}

// --- UI Sync States ---
function syncPlayPauseStateUI() {
  // Sync cards play buttons
  document.querySelectorAll('.song-card, .quick-card').forEach(card => {
    const cardId = parseInt(card.dataset.songId, 10);
    const playBtn = card.querySelector('.card-play-btn, .quick-play-btn');
    
    const isCurrent = currentPlaylist[currentSongIndex]?.id === cardId;
    
    if (isCurrent && isPlaying) {
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      card.classList.add('playing-card');
    } else {
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      card.classList.remove('playing-card');
    }
  });
  
  // Sync Top search result card play button
  const topResultCard = document.getElementById('search-top-result-card');
  if (topResultCard) {
    const cardId = parseInt(topResultCard.dataset.songId, 10);
    const playBtn = document.getElementById('top-res-play-btn');
    const isCurrent = currentPlaylist[currentSongIndex]?.id === cardId;
    if (isCurrent && isPlaying) {
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
  }

  // Sync Search results list rows
  document.querySelectorAll('.song-result-row').forEach(row => {
    const rowId = parseInt(row.dataset.songId, 10);
    const playOverlay = row.querySelector('.row-play-overlay');
    const isCurrent = currentPlaylist[currentSongIndex]?.id === rowId;
    if (isCurrent && isPlaying) {
      playOverlay.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
      playOverlay.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
  });

  // Sync Liked Songs table rows
  renderLikedSongs();
}

// --- Search Bar Engine ---
function filterSearchSongs(query) {
  const trimmed = query.trim().toLowerCase();
  
  if (trimmed === "") {
    searchBrowse.classList.remove('hidden');
    searchResults.classList.add('hidden');
    searchClearBtn.classList.add('hidden');
    return;
  }
  
  searchBrowse.classList.add('hidden');
  searchResults.classList.remove('hidden');
  searchClearBtn.classList.remove('hidden');
  
  const matches = songs.filter(song => 
    song.title.toLowerCase().includes(trimmed) ||
    song.artist.toLowerCase().includes(trimmed) ||
    song.album.toLowerCase().includes(trimmed)
  );
  
  renderSearchResults(matches);
}

function renderSearchResults(matches) {
  searchSongsList.innerHTML = "";
  
  if (matches.length === 0) {
    // Show empty state
    searchSongsList.innerHTML = `<span style="color: var(--text-muted); font-size: 0.9rem;">No results found.</span>`;
    
    // Default Top Result Card to first song as default placeholder
    const firstSong = songs[0];
    document.getElementById('top-res-img').src = firstSong.cover;
    document.getElementById('top-res-title').textContent = firstSong.title;
    document.getElementById('top-res-artist').textContent = firstSong.artist;
    document.getElementById('search-top-result-card').dataset.songId = firstSong.id;
    return;
  }
  
  // Render Top Result Card (First match)
  const topMatch = matches[0];
  document.getElementById('top-res-img').src = topMatch.cover;
  document.getElementById('top-res-title').textContent = topMatch.title;
  document.getElementById('top-res-artist').textContent = topMatch.artist;
  
  const topResultCard = document.getElementById('search-top-result-card');
  topResultCard.dataset.songId = topMatch.id;
  
  const isCurrentTop = currentPlaylist[currentSongIndex]?.id === topMatch.id;
  document.getElementById('top-res-play-btn').innerHTML = (isCurrentTop && isPlaying) 
    ? '<i class="fa-solid fa-pause"></i>' 
    : '<i class="fa-solid fa-play"></i>';

  // Render song rows
  matches.forEach(song => {
    const isCurrent = currentPlaylist[currentSongIndex]?.id === song.id;
    const isLiked = likedSongsList.includes(song.id);
    const isRowPlaying = isCurrent && isPlaying;
    
    const row = document.createElement('div');
    row.className = `song-result-row ${isCurrent ? 'active-row' : ''}`;
    row.dataset.songId = song.id;
    
    row.innerHTML = `
      <div class="row-left">
        <div class="row-img-container">
          <img src="${song.cover}" alt="cover">
          <div class="row-play-overlay">
            <i class="fa-solid ${isRowPlaying ? 'fa-pause' : 'fa-play'}"></i>
          </div>
        </div>
        <div class="row-text-details">
          <span class="row-title" style="color: ${isCurrent ? 'var(--spotify-green)' : 'inherit'}">${song.title}</span>
          <span class="row-artist">${song.artist}</span>
        </div>
      </div>
      <div class="row-right">
        <button class="row-like-btn ${isLiked ? 'liked' : ''}">
          <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
        </button>
        <span class="row-duration">${song.duration}</span>
      </div>
    `;
    
    // Row click
    row.addEventListener('click', (e) => {
      if (e.target.closest('.row-like-btn')) return;
      const dbIndex = songs.findIndex(s => s.id === song.id);
      currentPlaylist = [...songs];
      loadTrack(dbIndex, true);
    });
    
    // Heart click
    const heartBtn = row.querySelector('.row-like-btn');
    heartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLikeSong(song.id);
      
      // Update this row's heart state instantly
      const nowLiked = likedSongsList.includes(song.id);
      heartBtn.className = `row-like-btn ${nowLiked ? 'liked' : ''}`;
      heartBtn.innerHTML = `<i class="fa-${nowLiked ? 'solid' : 'regular'} fa-heart"></i>`;
    });
    
    searchSongsList.appendChild(row);
  });
}

// --- Player Volume Sliders UI sync ---
function syncVolumeUI(percent) {
  volumeFill.style.width = percent + '%';
  volumeHandle.style.left = percent + '%';
  volumeSlider.value = percent;
  
  // Icon updates
  if (percent === 0) {
    volumeMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  } else if (percent < 40) {
    volumeMuteBtn.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
  } else {
    volumeMuteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  }
}

// Seekbar progression UI sync
function updateProgressUI(percent) {
  progressFill.style.width = percent + '%';
  progressHandle.style.left = percent + '%';
  seekSlider.value = percent;
}

// Format Time (Seconds -> mm:ss)
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}


// --- Event Binding ---
function bindEvents() {
  
  // --- Sidebar navigation ---
  navHome.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('home');
  });
  
  navSearchMenu.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('search');
  });
  
  libLikedSongs.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('liked');
  });

  document.querySelector('.add-playlist-btn').addEventListener('click', () => {
    alert("Spotify Premium Feature: Creating new custom playlists is locked for Guest Accounts!");
  });

  document.querySelector('.install-btn').addEventListener('click', () => {
    alert("This Spotify Clone is running as a modern PWA web page locally!");
  });
  
  // --- Search input listener ---
  searchInput.addEventListener('input', (e) => {
    filterSearchSongs(e.target.value);
  });
  
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = "";
    filterSearchSongs("");
    searchInput.focus();
  });
  
  // Click on search category pill to auto fill search input
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const topic = card.querySelector('h3').textContent;
      searchInput.value = topic;
      filterSearchSongs(topic);
    });
  });

  // Top Result play button click
  document.getElementById('search-top-result-card').addEventListener('click', (e) => {
    const cardId = parseInt(e.currentTarget.dataset.songId, 10);
    const dbIndex = songs.findIndex(s => s.id === cardId);
    
    const isCurrent = currentPlaylist[currentSongIndex]?.id === cardId;
    if (isCurrent) {
      togglePlayPause();
    } else {
      currentPlaylist = [...songs];
      loadTrack(dbIndex, true);
    }
  });

  // --- Home Card Playback Bindings ---
  document.querySelectorAll('.song-card, .quick-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const songId = parseInt(card.dataset.songId, 10);
      const dbIndex = songs.findIndex(s => s.id === songId);
      
      const playBtnClicked = e.target.closest('.card-play-btn, .quick-play-btn');
      const isCurrent = currentPlaylist[currentSongIndex]?.id === songId;
      
      if (playBtnClicked && isCurrent) {
        togglePlayPause();
      } else {
        currentPlaylist = [...songs];
        loadTrack(dbIndex, true);
      }
    });
  });

  // --- Bottom Player controls ---
  playPauseBtn.addEventListener('click', togglePlayPause);
  nextBtn.addEventListener('click', nextTrack);
  prevBtn.addEventListener('click', prevTrack);
  
  shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
  });
  
  repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
  });

  playerLikeBtn.addEventListener('click', () => {
    const currentTrack = currentPlaylist[currentSongIndex];
    if (currentTrack) {
      toggleLikeSong(currentTrack.id);
    }
  });

  // --- Banner Actions (Liked playlist view play/shuffle) ---
  playlistPlayAllBtn.addEventListener('click', () => {
    const likedTracks = songs.filter(song => likedSongsList.includes(song.id));
    if (likedTracks.length === 0) return;
    
    currentPlaylist = likedTracks;
    loadTrack(0, true);
  });

  playlistShuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    playlistShuffleBtn.classList.toggle('active-shuffle', isShuffle);
    shuffleBtn.classList.toggle('active', isShuffle);
    
    const likedTracks = songs.filter(song => likedSongsList.includes(song.id));
    if (likedTracks.length === 0) return;
    
    currentPlaylist = likedTracks;
    
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * currentPlaylist.length);
      loadTrack(randomIndex, true);
    } else {
      loadTrack(0, true);
    }
  });

  // --- Audio timeline trackers ---
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const current = audio.currentTime;
      const duration = audio.duration;
      const percentage = (current / duration) * 100;
      
      updateProgressUI(percentage);
      timeCurrent.textContent = formatTime(current);
    }
  });
  
  audio.addEventListener('durationchange', () => {
    if (audio.duration) {
      timeTotal.textContent = formatTime(audio.duration);
    }
  });
  
  audio.addEventListener('ended', () => {
    if (isRepeat) {
      audio.currentTime = 0;
      playAudio();
    } else {
      nextTrack();
    }
  });

  // Seekbar click / dragging input
  seekSlider.addEventListener('input', (e) => {
    if (audio.duration) {
      const percentage = parseFloat(e.target.value);
      const current = (percentage / 100) * audio.duration;
      
      // Update UI immediately (smooth feedback)
      progressFill.style.width = percentage + '%';
      progressHandle.style.left = percentage + '%';
      timeCurrent.textContent = formatTime(current);
    }
  });
  
  seekSlider.addEventListener('change', (e) => {
    if (audio.duration) {
      const percentage = parseFloat(e.target.value);
      audio.currentTime = (percentage / 100) * audio.duration;
      if (!isPlaying) {
        playAudio();
      }
    }
  });

  // --- Audio Volume control ---
  volumeSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    volume = val / 100;
    audio.volume = volume;
    syncVolumeUI(val);
    if (val > 0) {
      previousVolume = volume;
    }
  });

  volumeMuteBtn.addEventListener('click', () => {
    if (audio.volume > 0) {
      // Mute it
      previousVolume = audio.volume;
      audio.volume = 0;
      syncVolumeUI(0);
    } else {
      // Unmute it
      audio.volume = previousVolume;
      syncVolumeUI(previousVolume * 100);
    }
  });
}
