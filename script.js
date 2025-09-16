const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


const scriptURL = 'https://script.google.com/macros/s/AKfycbyYlmPIyjLpAZPh8Cce7ZJ8Uhx5QkV9lWBCGw7iFP8WWYqDihq6VAJyxV9fpAA6nyg8/exec';
const form = document.forms['submit-to-google-sheet'];
const thanks = document.querySelector("#thanks");

form.addEventListener('submit', e => {
  e.preventDefault()
  fetch(scriptURL, { method: 'POST', body: new FormData(form) })
    .then(response => {
      thanks.innerHTML = "Thank you for your email...";
      setTimeout(function() {
        thanks.innerHTML = "";
      }, 5000)
    from.reset();
    })
    .catch(error => console.error('Error!', error.message))
});





