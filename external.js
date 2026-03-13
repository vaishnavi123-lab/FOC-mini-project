let a= document.getElementById("Welcome to the web bootcamp");
a.innerHTML="Welcome to CSE";

a.classList.add("change");


setTimeout(function(){
    a.innerHTML="rrrrr";
}, 4000);

a.addEventListener("mouseover",function(){
    a.innerHTML="Event:Mouse over";
});


 a.addEventListener("mousedown",function(){
    a.innerHTML="Event:Mouse down";
 });

 