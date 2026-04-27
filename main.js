function showMenu() {
    var btn = document.getElementById("navlinks")
    var nav = document.getElementsByClassName("navbar")
    if (nav[0].classList.contains("active")) {
        btn.innerText = "x"
    } else {
        btn.innerText = "≡"
    }
    nav[0].classList.toggle("active")
}