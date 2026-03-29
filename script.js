function showMessage() {
    alert("Button clicked!");
}

let animal = document.getElementById("animal");

// Change name on mouse over
animal.addEventListener("mouseover", function() {
    animal.textContent = "King of Jungle ";
});

// Change back on mouse out
animal.addEventListener("mouseout", function() {
    animal.textContent = "Lion";
});

// Show message after 3 seconds
setTimeout(function() {
    document.getElementById("message").textContent = 
        "Welcome to the Animal Page!";
}, 3000);