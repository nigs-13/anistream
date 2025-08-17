

getUserData(getUsername());

function createAnimeCard(anime) {
  const container = document.getElementById("container");
  const animeCard = document.createElement("div");
  animeCard.className = "animecard";
  animeCard.id = `animecard-${anime.id}`;
  animeCard.title = anime.title;

  animeCard.innerHTML = `
        <div class="staticinfo" id="staticinfo-${anime.id}">
            <div class="staticinfo-thumbnail" id="staticinfo-thumbnail-${anime.id}">
                <img src="${anime.main_picture.large}" alt="${anime.title}" title="${anime.title}" id="thumbnail-${anime.id}">
            </div>
        </div>
        <div class="slidinginfo" id="slidinginfo-${anime.id}">
            <div class="slidinginfo-header" id="slidinginfo-header-${anime.id}">
                ${anime.title}
            </div>
            <div class="slidinginfo-info" id="slidinginfo-info-${anime.id}">
                <li class="slidinginfo-indiinfo" id="${anime.id}-episodes">
                    <span class="slidinginfo-info-title">Episodes:</span>
                    <span class="slidinginfo-info-desc">${anime.num_episodes_formatted}</span>
                </li>
                <li class="slidinginfo-indiinfo" id="${anime.id}-release_year">
                    <span class="slidinginfo-info-title">Release Year:</span>
                    <span class="slidinginfo-info-desc">${anime.start_season.year}</span>
                </li>
                <li class="slidinginfo-indiinfo" id="${anime.id}-studio">
                    <span class="slidinginfo-info-title">Studio:</span>
                    <span class="slidinginfo-info-desc">${anime.studios_formatted}</span>
                </li>
                <li class="slidinginfo-indiinfo" id="${anime.id}-rating">
                    <span class="slidinginfo-info-title">Rating:</span>
                    <span class="slidinginfo-info-desc">${anime.mean}</span>
                </li>
            </div>
            <button class="slidinginfo-open-button">See More</button>
        </div>
        <div class="biginfo" id="biginfo-${anime.id}" data-animeid="${anime.id}">
            <div class="biginfo-maininfo" id="biginfo-maininfo-${anime.id}">
                <div class="biginfo-maininfo-header" id="biginfo-maininfo-header-${anime.id}">
                    <h1 class="biginfo-maininfo-header-title" id="biginfo-maininfo-header-title-${anime.id}">${anime.title}</h1>
                </div>
                <div class="biginfo-maininfo-generalinfo" id="biginfo-maininfo-generalinfo-${anime.id}">
                    <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-altnames-${anime.id}">
                        <span class="biginfo-maininfo-generalinfo-title">Alternative Names:</span>
                        <span class="biginfo-maininfo-generalinfo-desc">${anime.alternative_titles_formatted}</span>
                    </p>
                    <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-rank-${anime.id}">
                        <span class="biginfo-maininfo-generalinfo-title">Rank:</span>
                        <span class="biginfo-maininfo-generalinfo-desc">&nbsp${anime.rank}</span>
                    </p>
                    <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-status-${anime.id}">
                        <span class="biginfo-maininfo-generalinfo-title">Status:</span>
                        <span class="biginfo-maininfo-generalinfo-desc">&nbsp${anime.status_formatted}</span>
                    </p>
                    <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-type-${anime.id}">
                        <span class="biginfo-maininfo-generalinfo-title">Type:</span>
                        <span class="biginfo-maininfo-generalinfo-desc" style="text-transform:uppercase">&nbsp${anime.media_type_formatted}</span>
                    </p>
                    <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-genre-${anime.id}">
                        <span class="biginfo-maininfo-generalinfo-title">Genre:</span>
                        <span class="biginfo-maininfo-generalinfo-desc">&nbsp${anime.genre_formatted}&nbsp;</span>
                    </p>
                </div>
                <div class="biginfo-body" id="biginfo-body-${anime.id}">
                    ${anime.synopsis_formatted}
                </div>
            </div>
            <div class="biginfo-buttons" id="biginfo-buttons-${anime.id}">
               <button class="readmore" id="readmore-${anime.id}" onclick="window.open('https://data.anistream.ct.ws/anime/${anime.id}')">
                    Read More
                    <ion-icon name="reader-outline"></ion-icon>
                </button>
                <button class="watch" id="watch-${anime.id}" onclick="window.open('https://watch.anistream.ct.ws/watch/${anime.id}')">
                    Watch
                    <ion-icon name="play-circle-outline"></ion-icon>
                </button>
                <button class="addtolist" id="addtolist-${anime.id}">
                    Add to List
                    <ion-icon name="add-circle-outline"></ion-icon>
                </button>
                <select class="status-dropdown" id="dropdown-${anime.id}">
                    <option value="N/A"  disabled>-Please Select One-</option>
                    <option value="Watchlist" selected>Plan To Watch</option>
                    <option value="Watching" >Watching</option>
                    <option value="Completed" >Completed</option>
                </select>             
                <div class="divstatus" title="Double Click to Change" id="status-${anime.id}">
                    <p class="pstatus"></p>
                    <button class="remove" title="Click to Delete" id="remove-${anime.id}">
                        <ion-icon name="trash"></ion-icon>
                    </button>
                </div>
            </div>
            <ion-icon class="biginfo-close-button" name="close-outline"></ion-icon>
        </div>
    `;

  container.appendChild(animeCard);
}

function initializeAnimeCards() {
    var animecards = document.querySelectorAll(".animecard");

    animecards.forEach(function (animecard, index) {
      var open = animecard.querySelector(".slidinginfo-open-button");

      var biginfo = animecard.querySelector(".biginfo");

      if (open) {
        open.addEventListener("click", function () {
          animecards.forEach(function (otherCard, otherIndex) {
            if (otherIndex !== index) {
              var otherBigInfo = otherCard.querySelector(".biginfo");

              otherBigInfo.style.transform =
                otherIndex % 4 === 0 || otherIndex % 4 === 1
                  ? "translateX(-100%)"
                  : "translateX(100%)";

              otherBigInfo.style.visibility = "hidden";

              otherBigInfo.style.opacity = "0";

              otherBigInfo.style.zIndex = "0";
            }
          });

          // Open the current biginfo

          biginfo.style.transform = "translateX(0%)";

          biginfo.style.visibility = "visible";

          biginfo.style.opacity = "1";

          biginfo.style.zIndex = "1";
        });
      }

      var closediv = biginfo.querySelector(".biginfo-close-button");

      if (closediv) {
        closediv.addEventListener("click", function () {
          biginfo.style.transform =
            index % 4 === 0 || index % 4 === 1
              ? "translateX(-100%)"
              : "translateX(100%)";

          biginfo.style.visibility = "hidden";

          biginfo.style.opacity = "0";

          biginfo.style.zIndex = "0";
        });
      }

      var manageList = biginfo.querySelector("button.addtolist");

      var divstatus = biginfo.querySelector(".divstatus");

      var pstatus = biginfo.querySelector(".pstatus");

      var dropdown = biginfo.querySelector(".status-dropdown");

      var removeFromList = biginfo.querySelector(".remove");

      var buttonsDiv=biginfo.querySelector('.biginfo-buttons')

      let userStatus=getStatus(parseInt(biginfo.dataset.animeid));

      if(getUsername()!==null)
      {
        console.log('Not Null')
        if (userStatus !== false) {
          pstatus.textContent = userStatus;
          divstatus.style.display = "flex";
          dropdown.style.display = "none";
          manageList.style.display = "none";
        } else {
          divstatus.style.display = "none";
          dropdown.style.display = "none";
          manageList.style.display = "flex";
        }
      }
      else
      {
        console.log('Null')
        pstatus.style.display="none";
        divstatus.style.display = "none";
        dropdown.style.display = "none";
        manageList.style.display = "none";
        buttonsDiv.style.gridTemplateColumns='repeat(2,1fr)';
      }

      function updateStatus() {
        let selectedValue = dropdown.value;
        pstatus.textContent = selectedValue;
        divstatus.style.display = "flex";
        dropdown.style.display = "none";
        manageList.style.display = "none";
        
        if (getStatus(parseInt(biginfo.dataset.animeid)) !== false) {
          updateData(getUsername(),parseInt(biginfo.dataset.animeid),selectedValue);
          console.log(`Status updated as ${selectedValue} for ${parseInt(biginfo.dataset.animeid)}`);
        } 
        else {
          addData(getUsername(),parseInt(biginfo.dataset.animeid),selectedValue);
          console.log(`Status added as ${selectedValue} for ${parseInt(biginfo.dataset.animeid)}`);
        }
      }

      manageList.addEventListener("click", () => {
        dropdown.style.display = "block";

        manageList.style.display = "none";

        divstatus.style.display = "none";
      });

      divstatus.addEventListener("dblclick", () => {
        dropdown.style.display = "block";

        manageList.style.display = "none";

        divstatus.style.display = "none";
      });

      dropdown.addEventListener("focusout", updateStatus);

      removeFromList.addEventListener("click", () => {
        manageList.style.display = "flex";

        dropdown.style.display = "none";

        divstatus.style.display = "none";

        removeStatus(getUsername(), parseInt(biginfo.dataset.animeid));
      });
    });
  // Fetch anime data and create cards
};

document.addEventListener("DOMContentLoaded", async function () {
    const animeIds = [23273, 38671, 2471, 31478, 32281, 36098,20583, 28851, 1535, 30276, 37430, 16782,41120, 22319, 512, 43692,42897];
  
    const promises = animeIds.map(id => getData(id).then(data => createAnimeCard(data)));
    
    await Promise.all(promises); // Wait for all cards to be created
  
    initializeAnimeCards(); // Now add the event handlers
  });


makeHeader()