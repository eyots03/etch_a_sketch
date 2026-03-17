const container = document.querySelector(".container"); // containes the entire grid
const divBtn = document.querySelector(".btn"); // div which includes button 
const btn = document.createElement("button"); // button that ask for grid
let rows;
let columns;
let num = 0; // sets opacity
const grid = document.querySelector(".grid");

btn.textContent = "Select number of grids";

btn.addEventListener("click", () => {
    container.replaceChildren(); // resets
    num = 0;

    rows = prompt("How many rows you want?");
    while(rows>100) {
        alert("Enter below 100!");
        rows = prompt("How many rows you want?");
    }
    columns = prompt("How many columns you want?");
    while(columns>100) {
        alert("Enter below 100!");
        columns = prompt("How many columns you want?");
    }

    grid.textContent = `Your grid is ${rows}X${columns}`;

    for(let i = 0; i<rows ; i++) { // nested loop for rows and columns
        for(let i=0; i<columns; i++) {
            const div = document.createElement("div"); // actual rows & columns
            div.style.setProperty("--width", 750/rows+"px"); // fits for whatever input
            div.style.setProperty("--height", 750/columns+"px");
            div.addEventListener("mouseenter", () => { // leaves a trail
                num += 0.1;
                const randomHex = "#" + Math.floor(Math.random()*16777215).toString(16);
                div.style.backgroundColor = randomHex;
                div.style.opacity = num;
            });
            container.append(div);
        }    
    }
})

divBtn.append(btn);

