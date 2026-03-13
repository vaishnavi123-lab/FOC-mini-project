let btn=document.getElementById("button");

btn.addEventListener("click",
    function(){
//3. Toggle the 'dark-mode' class
// on the whole body
document.body.classList.toggle("dark-mode");
    })