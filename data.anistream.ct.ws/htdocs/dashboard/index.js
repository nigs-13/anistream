

if(getUsername()===null)
{
    window.location.href="https://anistream.ct.ws/login/"
}
else
{
    document.addEventListener('DOMContentLoaded', () => {
        var usernameLabel = document.getElementById('usernameLabel');    
        
        usernameLabel.textContent=getUsername()
        getUserData(getUsername());
    
    let table = document.getElementById('list-table');
    let userRecord = JSON.parse(localStorage.getItem('userAnimeData'));
    let i = 1;
    console.log(`Userrecord: ${userRecord}`)
    if (userRecord && Array.isArray(userRecord)) {
        let promises = userRecord.map((record) => {
            return getData(record.animeid).then(animeRecord => {
                return `<tr>
                    <td class="sn">${i++}</td>
                    <td class="title">${animeRecord.title}</td>
                    <td class="status">${record.status}</td>
                    <td class="dateAdded">${record.created_at}</td>
                </tr>`;
            });
        });
    
        Promise.all(promises).then(rows => {
            table.innerHTML = `
                <tr class="heading">
                    <th class="sn">S.N</th>
                    <th class="title">Anime Title</th>
                    <th class="status">Status</th>
                    <th class="dateAdded">Date Added</th>
                </tr>
                ${rows.join('')}
            `;
        }).catch(error => {
            console.error("Error fetching data:", error);
        });
    } else {
        console.log("No data found or userRecord is not an array.");
    }
    });
}

makeHeader()