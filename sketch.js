let d,x,y;
let columSize;
let offSet;
let xDir,yDir;
let r, g, b;

let angle, aSpeed;

let space,diameter, numCircle;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);

  angleMode(DEGREES);
  angle = 0;
  aSpeed = 1;

  speed = 2;

  x = width/2;
  y = height/2;

  xDir = random(-1,1);
  yDir = random(-1,1);

 d = 160;

 offSet = width/4;
}

function draw() {
background(80,170,100);

circle(x,y,60); noStroke();fill (220,250,190);
circlesRow(200,100,40); fill (220,250,190);
circlesRow(200,500,60); fill(190,200,220);

display(r,g,b);
keepInCanvas();
update(speed);


circle(width/4,height/2,d);
d = map(sin(angle),-1,1,10,100);
circle(width*3/4,height/2,d);fill(20,40,90);
d = map(cos(angle),-1,1,10,100);

angle += aSpeed;
////////////////////////
diameter = 350; 
space = 50; 
numCircle = 20; 
  

let i = 0; 
 while (i < numCircle)
   {
     ellipse(x, y, diameter); stroke(6);fill(230,30,200,20);
     rotate (angle);angle = 4;
     diameter = diameter - space; 
     
     i++;
   }

}

function circlesRow(x,y,d){

circle(x,y,d);
circle(x+offSet,y,d);
circle(x-offSet,y,d);

}

function display(cr,cg,cb){

fill(cr,cg,cb);
circle(100,100,300);
fill(cr+30,cg+50,cb+10);
circle(300,100,100);

}


function keepInCanvas(){

if ((x > width)||(x < 0))
  {
    xDir = -xDir;
}


if ((y > height)||(y < 0))
{
  yDir = -yDir;
}

x += xDir*speed;
y += yDir*speed;

}


function update(s){

x += xDir*s;
y += yDir*s;
}


function sinMap(start2,stop2){

  let myMap;
  myMap = map(sin(angle,-1,1,start2,stop2));
return myMap;


}