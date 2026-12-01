class Juego {

 constructor() {
  this.total = 25; // iconos en partida
  this.btnJugar = new Boton(300, 330, 90, 40, "Jugar");
  this.btnCreditos = new Boton(410, 330, 90, 40, "Créditos");
  this.btnReiniciar = new Boton(350, 330, 100, 40, "Reiniciar");
  this.btnVolver = new Boton(350, 340, 100, 40, "Volver");
  this.reiniciar();
  }

 //volver a empezar
   reiniciar() {
    this.estado = "instrucciones";
    this.barra = new Barra();
    this.elementos = [];
    this.creados = 0;
    this.ultimaAparicion = 0;
    musica.stop();
   }

//jugar
  empezar() {
   this.reiniciar();
   this.estado = "jugando";
   this.ultimaAparicion = millis();
   musica.setVolume(0.4);
    musica.loop();
  }

//juego
  actualizar() {
     if (this.estado !== "jugando") return;   // si no estoy jugando, no hace nada

//aparecen mas duran menos
   let espera   = max(250, 820 - this.creados * 25);
  let duracion = max(800, 1200 - this.creados * 30);

//aparecen
    if (this.creados < this.total && millis() - this.ultimaAparicion > espera) {
   this.elementos.push(new IconoDormir (random(imgsDormir), duracion));
   this.creados++;
   this.ultimaAparicion = millis();
  }

//suman a la barra
    for (let i = this.elementos.length - 1; i >= 0; i--) {
    if (this.elementos[i].expiro()) {
      this.elementos.splice(i, 1);
       this.barra.subir(13);
      }
     }

//define si se termino
    if (this.barra.llena()) {
     this.estado = "perdio";
      musica.stop();
    } else if (this.creados === this.total && this.elementos.length === 0) {
      this.estado = "gano";
     musica.stop();
    }
  }

//segun pantalla
  dibujar() {
    if (this.estado === "instrucciones") {
   this.pantallaInstrucciones();
     } else if (this.estado === "jugando") {
     image(imgFondo, 0, 0, 800, 400);
    for (let e of this.elementos) {
        e.dibujar();
   }
   this.barra.dibujar();
    } else if (this.estado === "gano") {
    this.pantallaFinal(imgGanar, "¡Ganaste!",
      "Combatiste el sueño y seguiste adelante, terminando con éxito tu recorrido.");
    } else if (this.estado === "perdio") {
     this.pantallaFinal(imgPerder, "Perdiste",
        "El sueño te ganó y se quedaron, pero durante la noche unos bandidos los secuestraron.");
    }else if (this.estado === "creditos") {
      this.pantallaCreditos();
   }
  }

//instrucciones
   pantallaInstrucciones() {
   image(imgTutorial, 0, 0, 800, 400);

   fill(255);
   stroke(120, 80, 30);   // borde de las letras, del color del botón
   strokeWeight(5);
   textAlign(CENTER, TOP);
   textSize(32);
   text("Instrucciones", width / 2, 40);

  textSize(22);
   text("Los mercaderes te invitan a pasar la noche...\n" +
         "pero el cansancio del viaje te pesa en los párpados.\n\n" +
         "Hacé clic en los íconos antes de que desaparezcan.\n" +
         "Cada ícono que se escapa llena la barra de cansancio.\n" +
         "Si la barra se llena, el sueño te vence.\n\n" +
         "¡Resistí hasta el final!",
         width / 2, 90);

   strokeWeight(1);   // vuelvo al borde fino para los botones
    this.btnJugar.dibujar();
   this.btnCreditos.dibujar();
  }

//ganar y perder
  pantallaFinal(img, titulo, mensaje) {
  image(img, 0, 0, 800, 400);
  fill(0, 170);          // recuadro oscuro semitransparente
  noStroke();
  rect(40, 170, 720, 140, 10);
  fill(255);
  textAlign(CENTER, TOP);
  textSize(40);
  text(titulo, width / 2, 180);
  textSize(26);
  text(mensaje, 60, 232, 680, 75);
    this.btnReiniciar.dibujar();
   }

//creditos
  pantallaCreditos() {
  background(20, 20, 40);
   fill(255);
   noStroke();
   textAlign(CENTER, TOP);
   textSize(32);
   text("Créditos", width / 2, 40);
   textSize(24);
   text("Juego: Clementina Andruetto\n" +
   "Basado en \"En globo por el Sahara\"\n" +
   "Autor: Douglas Terman\n" +
   "Música: Cancion de cuna de Brahms\n",
      width / 2, 100);
    this.btnVolver.dibujar();
    }

//clics
  clic(mx, my) {
   if (this.estado === "instrucciones") this.clicInstrucciones(mx, my);
  else if (this.estado === "jugando") this.clicJugando(mx, my);
   else if (this.estado === "gano" || this.estado === "perdio") this.clicFinal(mx, my);
   else if (this.estado === "creditos") this.clicCreditos(mx, my);
  }

//btn jugar o creditosIconoDormir 
  clicInstrucciones(mx, my) {
     if (this.btnJugar.clickeado(mx, my)) this.empezar();
    if (this.btnCreditos.clickeado(mx, my)) this.estado = "creditos";
    }

//desaparece icono clickeado
  clicJugando(mx, my) {
    for (let i = this.elementos.length - 1; i >= 0; i--) {
      if (this.elementos[i].clickeado(mx, my)) {
        this.elementos.splice(i, 1);
        break;  
      }
    }
   }

//reiniciar
  clicFinal(mx, my) {
     if (this.btnReiniciar.clickeado(mx, my)) this.reiniciar();
  }

//creditos a volver
  clicCreditos(mx, my) {
   if (this.btnVolver.clickeado(mx, my)) this.estado = "instrucciones";
  }
}
