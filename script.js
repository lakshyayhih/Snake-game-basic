

const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");

const box=20;
const canvasSize=600;
const maxcells=canvasSize/box;

let score=0;
let direction="Right";

let snake=[
    {x:10*box,y:10*box}
];

let food={};
let foodTimer=null;
const Food_LIFETIME=4000;

function randomPosition(){
    return{
        x:Math.floor(Math.random()*maxcells)*box,
        y:Math.floor(Math.random()*maxcells)*box
    };
}

function generateFood(){
    food=randomPosition();
    clearTimeout(foodTimer);
    foodTimer=setTimeout(()=>{
        generateFood();
    }, Food_LIFETIME);
}

generateFood();

document.addEventListener("keydown",(event)=>{
    if (event.key==="ArrowLeft" && direction !== "RIGHT") direction="LEFT";
    if (event.key==="ArrowUp" && direction !== "DOWN") direction="UP";
    if (event.key==="ArrowRight" && direction !== "LEFT") direction="RIGHT";
    if (event.key==="ArrowDown" && direction !== "UP") direction="DOWN";
});

function collision(head,body){
    return body.some(segment=>segment.x===head.x && segment.y===head.y);
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    
    snake.forEach((segment,index)=>{
        ctx.strokeStyle = index === 0 ? "#0f0":"#0a0";
        ctx.lineWidth=4;
        ctx.strokeRect(segment.x,segment.y,20,20);

        //ctx.fillRect(segment.x,segment.y,box,box);

    });

    const start=performance.now();


        ctx.fillStyle="#f01";
        ctx.fillRect(food.x,food.y,20,20);
    
    

    
    

    let headX=snake[0].x;
    let headY=snake[0].y;

    if(direction === "LEFT") headX -=box;
    if(direction === "UP") headY -=box;
    if(direction === "RIGHT") headX +=box;
    if(direction === "DOWN") headY+=box ;

    var po=false;
    po= food.x===headX && food.y===headY

    if (po
    ){
        const elapsed=performance.now()-start;

        if(elapsed<=1000){
            score+=4;
        }
        else if (elapsed>1000 && elapsed<=2000){
            score+=3;
        }
        else if(elapsed>2000 && elapsed<=3000){
            score+=2;
        }
        else{
            score++;
        }
        document.getElementById("score").innerText=score;
        generateFood();
    }
    else{
        snake.pop();
    }

    const newHead={x: headX, y: headY };

    if(
        headX<-10 ||
        headY<-10 ||
        headX>2*canvasSize-20 ||
        headY>canvasSize-20 ||
        collision(newHead,snake)
    ){
        clearInterval(game);
        
        location.reload();
        if(score>localStorage.getItem("score")){
             localStorage.setItem("score",score);
             alert ("Game Over ! Score: "+score);
        }
        
    }
    snake.unshift(newHead);
}

const game=setInterval(draw,100);

