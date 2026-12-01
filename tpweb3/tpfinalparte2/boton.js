class Boton {
  constructor(x, y, w, h, texto) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.texto = texto;
  }

 sobre(mx, my) {
   return mx > this.x && mx < this.x + this.w &&
   my > this.y && my < this.y + this.h;
  }

 clickeado(mx, my) {
   return this.sobre(mx, my);
  }

 dibujar() {
    stroke(255);
    if (this.sobre(mouseX, mouseY)) {
    fill(200, 140, 60);
  } else {
      fill(120, 80, 30);
    }
  rect(this.x, this.y, this.w, this.h, 8);
   noStroke();
    fill(255);
   textAlign(CENTER, CENTER);
   textSize(22);
    text(this.texto, this.x + this.w / 2, this.y + this.h / 2);
  }
 }
