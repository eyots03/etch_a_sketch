const container = document.querySelector(".container");

for(let i = 0; i<256 ; i++) {
    const div = document.createElement("div");
    div.addEventListener("mouseenter", () => div.style.backgroundColor = "black");
    div.addEventListener("mouseleave", () => div.style.backgroundColor = "aqua")
    container.append(div);
}

