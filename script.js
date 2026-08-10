const nav = document.querySelector("nav");
const url = window.location.href;

nav.innerHTML = `
<div class="logo">
  <img src="image.png" alt="Logo" />
  <span class="logo-text">
  <h4>
  Knead
  </h4>
  <p>
    culinary LMS
  </p>
  </span>
</div>
      <div class="nav-links">
        <a class="nav-link" href="Home.html">Home</a>
        <a class="nav-link" href="itemList.html">Cusines</a>
        <a class="nav-link" href="Forums.html">Forums</a>
        <a class="nav-link" href="About.html">About</a>
      </div>

      <button class="cta-btn">Sign Up / Sign In</button>
      
      
      `;

      if (url.includes("Home.html")) {
        document.querySelector(".nav-link[href='Home.html']").classList.add("active");
      } else if (url.includes("itemList.html")) {
        document.querySelector(".nav-link[href='itemList.html']").classList.add("active");
      } else if (url.includes("Forums.html")) {
        document.querySelector(".nav-link[href='Forums.html']").classList.add("active");
      } else if (url.includes("About.html")) {
        document.querySelector(".nav-link[href='About.html']").classList.add("active");
      }