

const path = window.location.pathname;
let animeId = parseInt(path.split('/').pop(), 10);

const animeIds = [23273, 38671, 2471, 31478, 32281, 36098, 20583, 28851, 1535, 30276, 37430, 16782, 41120, 22319, 512, 43692, 42897];

if (!animeIds.includes(animeId)) {
    const randomIndex = Math.floor(Math.random() * animeIds.length);
    animeId = animeIds[randomIndex];
}

//Managing Data
async function getEpisodes()
{
    const response = await fetch(`https://watch.anistream.ct.ws/api/index.php/episodes/_${animeId}/all`);
    const episodeList = await response.json();
    episodes=episodeList;
    console.log(episodes)
    return episodes
}

getEpisodes().then(result=>
{
  let episodes=result

// Elements
let selectElement=document.getElementById('episodeIndexSelector')
let player =document.querySelector('div#video iframe')
let previousButton=document.getElementById('prev')
let nextButton=document.getElementById('next')
let episodeButtonBox=document.getElementById('episodeButtonBox')
// Variables
let noOfEpisodes=result.length
let noOfPages=Math.ceil(noOfEpisodes/100)
let currentEpisode=1
let currentPage=Math.floor(currentEpisode/100)
let startIndex=(currentPage*100)+1
let endIndex=noOfEpisodes<100?noOfEpisodes:(currentPage*100)+100

console.log(currentPage)
console.log(startIndex)
console.log(endIndex)

// SHOWING RANGES
rangesCode=''
for(let i=0;i<noOfPages;i++)
{
  rangesCode+=`<option class='episodeRangeList' id='range${i}' value='${i}'>${(i*100)+1}-${noOfEpisodes<100?noOfEpisodes:(currentPage*100)+100}</option>`
}
selectElement.innerHTML=rangesCode

function updateRange()
{
  selectElement.value=currentPage
}


//Buttons
function createButtons()
{
  currentPage=selectElement.value
  startIndex=(currentPage*100)+1
  let endIndex=noOfEpisodes<100?noOfEpisodes:(currentPage*100)+100  
  let episodeButtonsCode=''
  for(let i=startIndex;i<endIndex+1;i++)
  {
    episodeButtonsCode+=`<div class='episodeButton' value='${i}' data-epNo='${i}'>${i}</div>`
  }
  episodeButtonBox.innerHTML=episodeButtonsCode

  let episodeButtons=document.getElementsByClassName('episodeButton')
  Array.from(episodeButtons).forEach(button=>{
    button.addEventListener('click',()=>
    {
      currentEpisode=parseInt(button.getAttribute('value'))
      console.log(currentEpisode)
      activeButton(currentEpisode)
      updateRange()
      manageMotionButton()
        sourcePlayer(episodes[currentEpisode-1].link);

    })
  }
  )
}

//Creating Button at Change of Range
selectElement.addEventListener('change',()=>createButtons())

function manageMotionButton()
{
  if(currentEpisode>1&&currentEpisode<noOfEpisodes)
  {
    nextButton.removeAttribute('disabled')
    previousButton.removeAttribute('disabled')
  }
  else if(currentEpisode===noOfEpisodes)
  {
    nextButton.setAttribute('disabled',true)
    previousButton.removeAttribute('disabled')
  }
  else if(currentEpisode===1)
  {
    previousButton.setAttribute('disabled',true)
    nextButton.removeAttribute('disabled')
  }
}

//Next and Prev buttons
nextButton.addEventListener('click', () => {
  currentEpisode += 1;
  newPage = Math.floor(currentEpisode / 100);
  console.log(currentEpisode);
  createButtons(); // Ensure buttons are created first
  activeButton(currentEpisode); // Then highlight the correct one
  updateRange();
  manageMotionButton();
    sourcePlayer(episodes[currentEpisode-1].link);;
});


previousButton.addEventListener('click', () => {
  currentEpisode -= 1;
  newPage = Math.floor(currentEpisode / 100);
  console.log(currentEpisode);
  createButtons(); // Move createButtons() before activeButton()
  activeButton(currentEpisode); // Call after new buttons are created
  updateRange();
  manageMotionButton();
  sourcePlayer(episodes[currentEpisode-1].link);
});


function sourcePlayer(link)
{
player.setAttribute('src',link)
}

function activeButton(episodeNo) {
  let episodeButtons = document.getElementsByClassName('episodeButton');
  Array.from(episodeButtons).forEach(button => {
    if (parseInt(button.getAttribute('value')) === episodeNo) {
      button.classList.add('activeEpisode'); // Adding the class
    } else {
      button.classList.remove('activeEpisode'); // Removing from others
    }
  });
}

sourcePlayer(episodes[0].link)
createButtons()
activeButton(currentEpisode)
previousButton.setAttribute('disabled',true)

}
);

//AnimeInfo

getData(animeId).then(anime=>
{
  let infoDiv=document.getElementById('info')
  let infoDivCode=`<div class="biginfo-maininfo" id="biginfo-maininfo-${anime.id}">
                          <div class="biginfo-maininfo-header" id="biginfo-maininfo-header-${anime.id}">
                              <h1 class="biginfo-maininfo-header-title" id="biginfo-maininfo-header-title-${anime.id}" onclick="window.open('https://watch.anistream.ct.ws/anime/${anime.id}')">${anime.title}</h1>        
                          </div>
  
                          <div id="top">
                              <div id="thumbnail">
                                  <img src="${anime.main_picture.large}" alt="${anime.title}" title="${anime.title}" id="thumbnail-${anime.id}">
                              </div>
              
                              <div class="biginfo-maininfo-generalinfo" id="biginfo-maininfo-generalinfo-${anime.id}">
              
              
              
                                  <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-altnames-${anime.id}">
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-title">Alternative Names:</span>
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-desc">${anime.alternative_titles_formatted}</span>
              
              
              
                                  </p>
              
              
              
                                  <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-rank-${anime.id}">
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-title">Rank:</span>
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-desc">&nbsp;${anime.rank}</span>
              
              
              
                                  </p>
              
              
              
                                  <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-status-${anime.id}">
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-title">Status:</span>
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-desc">&nbsp;${anime.status_formatted}</span>
                                  </p>
              
              
              
                                  <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-type-${anime.id}">
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-title">Type:</span>
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-desc" style="text-transform:uppercase">&nbsp;${anime.media_type_formatted} </span>
              
              
              
                                  </p>
              
              
              
                                  <p class="biginfo-maininfo-generalinfo-individualinfo" id="biginfo-maininfo-generalinfo-genre-${anime.id}">
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-title">Genre:</span>
              
              
              
                                      <span class="biginfo-maininfo-generalinfo-desc">&nbsp${anime.genre_formatted}</span>
              
              
              
                                  </p>
              
              
              
                              </div>
                          </div>
                          <div id="notTop">
                              <div class="biginfo-body" id="biginfo-body-${anime.id}">
                              ${anime.synopsis_formatted}
                              </div>
                          </div> 
                      </div>
  `
  infoDiv.innerHTML=infoDivCode;
}
)

makeHeader()