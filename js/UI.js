class UI {
  constructor() {
    // burada html elementlerini alcaz;
    this.menuList = document.querySelector("#music-list");
    this.form = document.querySelector("form");
    this.title = document.querySelector("#section-title");
    this.player = document.querySelector(".player");
  }

  renderLoader() {
    this.menuList.innerHTML = `
      
      <!-- From Uiverse.io by alexruix --> 
  <div class="loader">
    <div class="cell d-0"></div>
    <div class="cell d-1"></div>
    <div class="cell d-2"></div>
  
    <div class="cell d-1"></div>
    <div class="cell d-2"></div>
    
    
    <div class="cell d-2"></div>
    <div class="cell d-3"></div>
    
    
    <div class="cell d-3"></div>
    <div class="cell d-4"></div>
    
    
  </div>
      
      `;
  }

  renderCard(songs) {
    this.menuList.innerHTML = "";
    songs.forEach((song) => {
      const newDiv = document.createElement("div");
      newDiv.className = "card";
      newDiv.innerHTML = `
                 <figure>
                <img
                  src="${song.images.coverarthq}"
                  alt=""
                />
                <div class="play">
                  <i class="bi bi-play-circle-fill"></i>
                </div>
              </figure>
              <div class="card-info">
                <h4>${song.subtitle}</h4>
                <h4>${song.title}</h4>
              </div>
            
            
            `;
      newDiv.dataset.title = song.title;
      newDiv.dataset.subtitle = song.subtitle;
      newDiv.dataset.image = song.images.coverarthq;
      newDiv.dataset.mp3 = song.hub.actions[1].uri;
      this.menuList.appendChild(newDiv);
    });
  }

  renderPlayer(song) {
    this.player.innerHTML = `
    
         <div class="player-image">
        <img id ="turn-image"
          src="${song.image}"
          alt="poster"
        />
        <div class="player-info">
          <h3 id="music-title">${song.title}</h3>
          <h4 id="artist-title">${song.subtitle}</h4>
        </div>
      </div>
      <audio class="player-controls" src="${song.mp3}" controls autoplay ></audio>
      <div class="player-icons">
        <a href="#"><i class="bi bi-music-note-list"></i></a>
        <a href="#"><i class="bi bi-boombox"></i></a>
        <a href="#"><i class="bi bi-pc-display"></i></a>
      </div>
    
    `;

    const musicElement = document.querySelector("audio");
    const img = document.querySelector("#turn-image");
    musicElement.addEventListener("play", () => {
      this.toogleAnimation(img);
    });

    musicElement.addEventListener("pause", () => {
      this.toogleAnimation(img);
    });
  }

  toogleAnimation(element) {
    element.classList.toggle("animate");
  }
}

export { UI };
