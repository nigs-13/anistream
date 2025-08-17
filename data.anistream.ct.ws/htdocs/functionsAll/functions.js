async function getData(animeid) {
  
    const fetchedData = await fetch(`https://${window.location.hostname}/api/takingAnimeData.php/?animeId=${animeid}`);
    const jsonData = await fetchedData.json();
    if(jsonData.error==='not_found')
    {
        return null
    }
    else
    {
        const altNames = [];
    const altTitles = jsonData.alternative_titles;
  
    if (altTitles) {
        Object.keys(altTitles).forEach((key) => {
            const title = altTitles[key];
            if (Array.isArray(title)) {
                title.forEach((synonym) => {
                    altNames.push(synonym);
                });
            } else {
                altNames.push(title);
            }
        });
  
    } else {
        console.log("No alternative titles available.");
    }
    jsonData.alternative_titles_formatted=altNames.join(', ');
  
    const studios = [];
    for (let i = 0; i < jsonData.studios.length; i++) {
        studios.push(jsonData.studios[i].name);
    }
    jsonData.studios_formatted=studios.join(', ');

    const genres = [];
    const genre = jsonData.genres;
    if (genre) {
        genre.forEach((gen) => genres.push(gen["name"]));
    }
    jsonData.genre_formatted=genres.join(', ');
    jsonData.media_type_formatted=jsonData.media_type.toUpperCase();
    jsonData.status_formatted=jsonData.status.replace('_'," ");
    jsonData.status_formatted = jsonData.status_formatted[0].toUpperCase() + jsonData.status_formatted.substring(1);
    jsonData.num_episodes_formatted=jsonData.status!=='finished_airing'?'N/A':jsonData.num_episodes;
    jsonData.synopsis_formatted=jsonData.synopsis.replace("[Written by MAL Rewrite]", "");
    return jsonData;
    }
    
  }

async function getUserData(username) {
    try {
        const response = await fetch(`https://${window.location.hostname}/api/index.php/testusers/${username}/all`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const json = await response.json();
        console.log(json);
        localStorage.clear();
        localStorage.setItem('userAnimeData', JSON.stringify(json));

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function getStatus(animeId) {
    const storedData = JSON.parse(localStorage.getItem('userAnimeData'));
    if (storedData) {
        const anime = storedData.find(item => item.animeid === animeId);
        return anime ? anime.status : false;
    } else {
        return false;
    }
}

async function addData(username,animeid,status) {
    try {
        const response = await fetch(`https://${window.location.hostname}/api/index.php/testusers/${username}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                'type':'POST',
                'animeid': animeid,
                'status':status
            })
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const json = await response.json();
        getUserData(getUsername());
        console.log(json);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

async function updateData(username,animeid,status) {
    try {
        const response = await fetch(`https://${window.location.hostname}/api/index.php/testusers/${username}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                'type':'PUT',
                "referenceColumn": "animeid",
                "referenceValue": animeid,
                "valueColumn": "status",
                "value": status
            })
        });
        if (!response.ok) {
            const errorText = await response.text(); // Get error message
            throw new Error(`HTTP error! Status: ${response.status}, ${errorText}`);
        }
        const json = await response.json();
        getUserData(getUsername());
        console.log(json);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

async function removeStatus(username,animeid) {
    try {
        const response = await fetch(`https://${window.location.hostname}/api/index.php/testusers/${username}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(
                {
                    'type':'DELETE',
                    'referenceColumn':'animeid',
                    'referenceValue':animeid
                }
            )
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const json = await response.json();
        getUserData(getUsername());
        console.log(json);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function getUsername()
{
    if(document.cookie.includes("username="))
    {
        const name = document.cookie.split(';');
        const newArr=name.map(name=>name.trim(' '))
        const usernameParam=newArr.filter(element=>{
            return element[0]==='u'
        })
        username=usernameParam[0].replace(/^username=/, '');
        return username;
    }
    else
    {
        return null
    }
}

async function makeHeader()
{
    let header= document.getElementsByTagName('header')
    header=header[0]
    const code=await fetch(`https://${window.location.hostname}/header/index.html`,{mode:"no-cors"})
    const actualCode=await code.text()
    console.log((actualCode))
    header.innerHTML=actualCode

    let script = document.createElement('script');
    script.src = `https://${window.location.hostname}/header/header.js`;
    script.defer = true; // Ensures script executes after parsing
    document.body.appendChild(script);
}