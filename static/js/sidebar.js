document.addEventListener("DOMContentLoaded", () =>{
    const toggleBtn = document.getElementById("toggleSidedar");
    const side = document.getElementById("sidebar-toglge");

    toggleBtn.addEventListener("click", () =>{
        side.classList.toggle("closed");
    })
})