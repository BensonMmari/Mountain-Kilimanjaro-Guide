const journey = document.getElementById("journey");
const routesBtn = document.getElementById("routesbtn");

const goToRoutes = () =>{
    journey.scrollIntoView()
}

routesBtn.addEventListener("click", goToRoutes);

const yesBtn = document.getElementById("yesbtn");
const noBtn = document.getElementById("nobtn");


const messageOfNo = () =>{
    document.getElementById("no").textContent = "No problem. Take your time, the mountain will wait. Read the steps again when you are ready";
    document.getElementById("yes").textContent = "⏳";
    yes.style.color="green"
    no.style.color="green"
}

const  messageOfYes = () =>{
    document.getElementById("yes").textContent = "Great choice! Your journey to the Roof of Africa begins. Pole pole!";
    document.getElementById("no").textContent = "✅";
    yes.style.color="green"
    no.style.color="green"
}

yesBtn.addEventListener("click", messageOfYes);
noBtn.addEventListener("click", messageOfNo);

const menuButton = document.getElementById("menu");
const headLinks = document.getElementById("head-links");
const topBar = document.getElementById("top-bar");
const toggleSidebarMenu = () =>{
    if (headLinks.classList.contains("show")){
        headLinks.classList.remove("show");
        topBar.style.backgroundColor = "transparent";
        menuButton.textContent = "☰";
    } else {
        headLinks.classList.add("show");
        menuButton.textContent = "X";
        topBar.style.backgroundColor = "hsla(0, 0%, 100%, 0.62)";

    }
}
menuButton.addEventListener("click", toggleSidebarMenu);
