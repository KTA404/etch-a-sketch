let color = 'black'
let click = true

function populate(size){
    let board = document.querySelector('#board')
    let box = board.querySelectorAll('div')
    box.forEach((div) => div.remove());
    board.style.gridTemplateColumns = `repeat(${size} , 1fr)`
    board.style.gridTemplateRows = `repeat(${size} , 1fr)`

    let amount = size * size

    for (let i = 0; i < amount; i++){
        let box = document.createElement("div");
        box.addEventListener('mouseover', (boxColor));
        box.style.backgroundColor = "white";
        board.insertAdjacentElement("beforeend", box);  
    }
}

populate(16);

function changeBoardSize(input){
    if (input >= 2 && input <= 100){
        populate(input)
    }
        else {
            console.log("WOAH TO FUCKING MANY BOXES MAN")
        }
    
}


function boxColor(){
    if(click){
        if(color === 'random'){
        this.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }
        else{
            this.style.backgroundColor = color
        }
    }
}   

function colorChanger(choice){
    color = choice;
}

function resetBoard(){
     let board = document.querySelector('#board')
    let box = board.querySelectorAll('div')
    box.forEach((div) => div.remove());
}

document.querySelector('body').addEventListener('click', (e) =>{
    click = !click

    if (e.target.tagname != BUTTON){
         if(click){
            document.querySelector('#mode').textContent = 'Mode: Coloring'
        }
            else{
                document.querySelector('#mode').textContent = 'Mode: Not Coloring'
            }
    }
       
})

