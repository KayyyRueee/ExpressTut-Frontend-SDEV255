//making an event listener to trigger when the page loads, no trigger button needed
addEventListener("DOMContentLoaded", async function(){
    const response = await fetch("http://localhost:3010/api/songs"); //This pulls the info from the API/backened we created
    const songs = await response.json();
    
    let html = "";
    for (let song of songs){
        html += `<li>${song.title} - ${song.artist}</li>`
    }
    document.querySelector("#addedsong").innerHTML = html; //this helps to display the info from the API/backened we created on the front end
})