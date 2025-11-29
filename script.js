addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--posx", e.clientX + "px");
    document.documentElement.style.setProperty("--posy", e.clientY + "px");
});