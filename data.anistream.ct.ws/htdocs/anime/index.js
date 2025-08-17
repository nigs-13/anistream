

// Extract anime ID from query parameter
const path = window.location.pathname;
const animeId = path.split('/').pop();

getUserData(getUsername());

function initializeSwiper()
{
  const swiper = new Swiper('.swiper', {
    slidesPerView: 5,
    spaceBetween: 10,
    loop: true,

    // Optional parameters
    direction: 'horizontal',

    // Pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    // Scrollbar
    scrollbar: {
      el: '.swiper-scrollbar',
    },
  });
}

function makeBody(anime) {

  document.title=anime.title;

  var header = document.getElementById('header');
  var body1 = document.getElementById('body1');
  var body2 = document.getElementById('body2');
  var body3 = document.getElementById('body3');
  var relatedAnime = document.getElementById('relatedAnime');

  //Body1

  header.innerHTML=anime.title

  body1.innerHTML = `
      <div class="body1" id="thumbnail">
        <img src="${anime.main_picture.large}" alt="${anime.title}">
      </div>

      <button class="addtolist" id="addtolist-${anime.id}">
          Add to List
          <ion-icon name="add-circle-outline"></ion-icon>
      </button>

      <button class="watch" id="watch-${anime.id}">
          Watch
          <ion-icon name="play-circle-outline"></ion-icon>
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
`;
//Body 2
body2.innerHTML=`
      <div class="body2-info" id="details-section">
        <h1 class="heading">Details</h1>
        <ul class="detailed-info">
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Number of Episodes:</span>
            <span class="detailed-info-list-info"> ${anime.num_episodes_formatted}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Start Date:</span>
            <span class="detailed-info-list-info"> ${anime.start_season ? anime.start_season.year : 'N/A'}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Mean Rating:</span>
            <span class="detailed-info-list-info"> ${anime.mean || 'N/A'}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Worldwide Ranking:</span>
            <span class="detailed-info-list-info"> ${anime.rank || 'N/A'}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Media Type:</span>
            <span class="detailed-info-list-info"> ${anime.media_type_formatted ? anime.media_type_formatted : 'N/A'}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Genre:</span>
            <span class="detailed-info-list-info"> ${anime.genre_formatted}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Source:</span>
            <span class="detailed-info-list-info"> ${anime.source || 'N/A'}</span>
          </li>
          <li class="detailed-info-list">
            <span class="detailed-info-list-title">Studios:</span>
            <span class="detailed-info-list-info"> ${anime.studios_formatted || 'N/A'}</span>
          </li>
        </ul>
      </div>

      <div class="body2-info" id="synopsis-section">
        <h1 class="heading">Synopsis</h1>
        <p class="body2-info-main">${anime.synopsis_formatted || 'No synopsis available.'}</p>
      </div>

      <div class="body2-info" id="background-section">
        <h1 class="heading">Background</h1>
        <p class="body2-info-main">${anime.background || 'No background information available.'}</p>`

// Body 3
        const recommendations = [];
        anime.recommendations.forEach(recommendation => {
          recommendations.push(recommendation.node.id);  // Push each anime ID into the array
        });

        let body3code = '';

        Promise.all(recommendations.map(id => getData(id)))
          .then(results => {
            results.forEach(data => {
              body3code += `<div class="body3-recommendation-card" id="${data.id}">
                <img src="${data.main_picture.large}" alt="Image">
                <ul class="body3-recommendation-card-info">
                  <li class="animeTitle" onclick=window.open("https://data.anistream.ct.ws/anime/${data.id}")><span class="recommendation-card-title">Title: </span><span class="recommendation-card-info">${data.title}</span></li>
                  <li class="status"><span class="recommendation-card-title">Status:</span><span class="recommendation-card-info"> ${data.status_formatted}</span></li>
                  <li class="noOfEps"><span class="recommendation-card-title">Episodes:</span><span class="recommendation-card-info"> ${data.num_episodes_formatted}</span></li>
                  <li class="startYear"><span class="recommendation-card-title">Year of Release:</span><span class="recommendation-card-info"> ${data.start_season.year}</span></li>
                </ul>
              </div>`;
            });

            body3.innerHTML = `
              <div class="body3" id="recommendations">
                <h1 class="heading">Also Recommended</h1>
                <div class="body3-recommendation-containter">
                  ${body3code}
                </div>
              </div>`;
          })
          .catch(error => console.error('Error fetching data:', error));

  // Related Anime

  const relatedAnimes = [];
  anime.related_anime.forEach(related_ani=> {
    relatedAnimes.push(related_ani.node.id)
  });

  let relatedAnimeCode='';

  Promise.all(recommendations.map(id => getData(id)))
          .then(results => {
            results.forEach(data => {
              relatedAnimeCode+=`
              <div class="animecard swiper-slide" id="animecard-${data.id}" title="${data.title}">

              <div class="staticinfo" id="staticinfo-${data.id}">

                  <div class="staticinfo-thumbnail" id="staticinfo-thumbnail-${data.id}">

                      <img src="${data.main_picture.large}" alt="Cowboy Bebop" title="${data.title}" id="thumbnail-${data.id}">

                  </div>

              </div>

              <div class="slidinginfo" id="slidinginfo-${data.id}">

                  <div class="slidinginfo-header" id="slidinginfo-header-${data.id}" onclick="window.open('https://data.anistream.ct.ws/anime/${data.id}')">

                      ${data.title}

                  </div>


              </div>
          </div>`;
            });

            relatedAnime.innerHTML=`<h1 class="heading">Related Anime</h1>
            <div class="relatedAnimeCards">

                <div class="swiper">

                     <div class="swiper-wrapper">
                     ${relatedAnimeCode}
                     </div>
                     <div class="swiper-pagination"></div>
                     <div class="swiper-button-prev"></div>
                     <div class="swiper-button-next"></div>
                </div>
            </div>`;

            initializeSwiper();

            var manageList = document.querySelector("button.addtolist");
            var divstatus = document.querySelector(".divstatus");
            var pstatus = document.querySelector(".pstatus");
            var dropdown = document.querySelector(".status-dropdown");
            var removeFromList = document.querySelector(".remove");
            let userStatus=getStatus(anime.id);
            var watchButton=document.querySelector('button.watch')
            watchButton.addEventListener('click',()=>
            window.location.href=`https://watch.anistream.ct.ws/watch/${animeId}`)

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
              }

            function updateStatus() {
                let selectedValue = dropdown.value;
                pstatus.textContent = selectedValue;
                divstatus.style.display = "flex";
                dropdown.style.display = "none";
                manageList.style.display = "none";
                if(getStatus(anime.id)!==false)
                {
                  updateData(getUsername(),anime.id,selectedValue)
                }
                else
                {
                  addData(getUsername(),anime.id,selectedValue);
                }
                console.log(`Status changed to ${selectedValue} for ${anime.id}`);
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
                removeStatus(getUsername(),anime.id);
            });
          })
          .catch(error => console.error('Error fetching data:', error));

}


getData(animeId).then(data=>{
  if(data===null)
  {
    window.location.href='https://anistream.ct.ws/error/404.html'
  }
  else
  {
    makeBody(data)
  }
})

makeHeader()