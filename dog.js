let a= document.getElementById("Dog");

a.classList.add("change");


setTimeout(function(){
    a.innerHTML="rrrrr";
}, 4000);

a.addEventListener("mouseover",function(){
    a.innerHTML="Event:dog";
});


 a.addEventListener("mousedown",function(){
    a.innerHTML="Event:jimmy";
 });

 