
let searchInput=document.getElementById('searchAnime')
let searchIcon=document.getElementById('searchIcon')
let clearIcon=document.getElementById('clear')
let searchResultBox=document.getElementById('searchResult')
clearIcon.style.display='none'
searchResultBox.style.display='none'

searchInput.addEventListener('focus',()=>
{
    searchIcon.style.display='none'
    clearIcon.style.display='block'
})

clearIcon.addEventListener('click',()=>
{
    searchInput.value='';
    searchInput.blur();
    searchIcon.style.display='block'
    clearIcon.style.display='none'
    searchResultBox.style.display='none'
})

async function searchAndShow(like)
{
    let searchResultBox=document.getElementById('searchResult')
    let searchResultCode=''
    const data=await fetch(`https://${window.location.hostname}/api/index.php/aniinfo/mytable/all?limit=10&like=${like}`)
    const searchData=await data.json()       
    searchData.forEach(search => {
        console.log(search.title)
        searchResultCode+=`<div id="result-${search.id}" class="resultCard" onclick="window.open('https://watch.anistream.ct.ws/anime/${search.id}')">
                    <img src="${search.main_picturelarge}" alt="Image">
                        <p class="title">${search.title}</p>
                </div>`
    });
    searchResultBox.innerHTML=searchResultCode
}



searchInput.addEventListener('input',()=>
{
    searchAndShow(searchInput.value)
    searchResultBox.style.display='flex'
})

function openDashboard()
{
  if (getUsername()===null){

    window.location.href='https://anistream.ct.ws/login'
  }
  else
  {
    window.location.href='https://data.anistream.ct.ws/dashboard'
  }
}

let logout=document.getElementById('logout')
let login=document.getElementById('login')
let pfp=document.getElementById('profile')

if(getUsername()===null)
{
  pfp.style.display='none'
  logout.style.display='none'
  login.style.display='flex'
}
else
{
  
  pfp.style.display='block'
  logout.style.display='flex'
  login.style.display='none'
}

logout.addEventListener('click',()=>
{
  document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=anistream.ct.ws";
  window.location.reload()
})

login.addEventListener('click',()=>{
  window.location.href='https://anistream.ct.ws/login' 
})
