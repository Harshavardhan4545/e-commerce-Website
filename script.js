const bar =document.getElementById('bar');
const close =document.getElementById('close');
const nav =document.getElementById('navbar');

if (bar){
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close){
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}


// Shop Page 

const searchBox = document.getElementById("searchBox");
const products = document.querySelectorAll(".pro");

if (searchBox) {
  searchBox.addEventListener("keyup", () => {
    let value = searchBox.value.toLowerCase();
    products.forEach(item => {
      let name = item.querySelector("h5").innerText.toLowerCase();
      item.style.display = name.includes(value) ? "block" : "none";
    });
  });
}

/// Cart Page 


function manipulateelements() {
  let button = event.target.closest("button"); 
  let row = button.closest("tr"); 
  if (row) {
    row.remove(); 
  }
}

document.getElementById("removeAll").addEventListener("click", () => {
    let tbody = document.querySelector("#cart tbody"); 
    tbody.innerHTML = ""; 
    alert("No cart items ");
    
});


// About Page //


let image = document.getElementById("changeevent");
  let originalSrc = image.src;

  image.addEventListener("mouseover", function () {
    image.src = "img/about/a1.png"
  });

  image.addEventListener("mouseout", function () {
    image.src = originalSrc
  });
  

  

// Sign up page 
function openSignup() {
  document.getElementById("signupPopup").style.display = "flex";
}
function closeSignup() {
  document.getElementById("signupPopup").style.display = "none";
}





