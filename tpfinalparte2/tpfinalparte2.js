//https://youtu.be/8pKZ_rqQQU8

let juego;
let imgTutorial;
let imgFondo;
let imgGanar;
let imgPerder;
let imgsDormir = [];
let fuente;
let musica;

function preload() {
 imgTutorial = loadImage("data/tutorial.jpeg");
  imgFondo = loadImage("data/fondo.jpeg");
  imgGanar = loadImage("data/ganar.jpeg");
  imgPerder = loadImage("data/perder.jpeg");
  imgsDormir[0] = loadImage("data/zzz.png");
  imgsDormir[1] = loadImage("data/ojo.png");
  imgsDormir[2] = loadImage("data/luna.png");

 fuente = loadFont("data/MouseMemoirs-Regular.ttf");
  musica = loadSound("data/cancion.mp3");
}

function setup() {
  createCanvas(800, 400);
  textFont(fuente);
  juego = new Juego();
}

function draw() {
 juego.actualizar();
 juego.dibujar();
}

function mousePressed() {
  juego.clic(mouseX, mouseY);
}
