class IconoDormir  {
  constructor(img, duracion) {
    this.img = img;
    this.tam = 70;
    this.x = random(60, width - 60);
    this.y = random(80, height - 60);
    this.nacio = millis();
    this.duracion = duracion;
  }

expiro() {
 return millis() - this.nacio > this.duracion;
  }

 dibujar() {
   let transparencia = map(millis() - this.nacio, 0, this.duracion, 255, 80);
   tint(255, transparencia);
   image(this.img, this.x - this.tam / 2, this.y - this.tam / 2, this.tam, this.tam);
   noTint();
  }

 clickeado(mx, my) {
    return dist(mx, my, this.x, this.y) < this.tam / 2;
  }
}
