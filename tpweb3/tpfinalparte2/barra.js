class Barra {
 constructor() {
 this.nivel = 0;   // de 0 a 100
 this.ancho = 300;
 this.alto = 28;
 this.x = width / 2 - this.ancho / 2;
 this.y = 20;
  }

  subir(cant) {
   this.nivel = min(100, this.nivel + cant);
  }

bajar(cant) {
   this.nivel = max(0, this.nivel - cant);
   }

 llena() {
   return this.nivel >= 100;
}

 dibujar() {
  fill(0, 120);
  stroke(255);
  rect(this.x, this.y, this.ancho, this.alto);

 //verde a rojo
    noStroke();
   fill(lerpColor(color(80, 200, 120), color(220, 60, 60), this.nivel / 100));
    rect(this.x, this.y, this.ancho * this.nivel / 100, this.alto);

  //texto barra
   fill(255);
    textAlign(CENTER, CENTER);
   textSize(25);
    text("Cansancio", this.x + this.ancho / 2, this.y + this.alto / 2);
  }
}
