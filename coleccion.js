/* ===== COLECCIÓN POR TEMPORADA =====
   Para una temporada nueva: copia el bloque completo, ponle otra fecha en "desde"
   y deja sus fotos en una carpeta propia, por ejemplo img/2027-otono/.
   La web muestra sola la temporada con la fecha "desde" más reciente ya cumplida.
   Las anteriores quedan guardadas y las futuras se pueden cargar con anticipación.

   linea: varon | dama          corte: estructurado | drape
   foco:  parte de la foto que no se debe cortar (opcional), ej. "50% 30%"
   ancha: true solo para una foto horizontal (opcional)
   diseno: tela (navy, gris, verde, burdeo, beige, negro), solapa (muesca, pico, chal), cruce (1, 2), chaleco (si, no) */
const TEMPORADAS = [
  {
    id: "2026-inicial",
    nombre: "",                       // ej. "Otoño 2027". Vacío = no se muestra nombre
    desde: "2026-12-01",
    video: "taller.mp4",
    portada: "img/paso_coser.jpg",    // imagen mientras carga el video
    piezas: [
      { id:"varon_azul_principal", linea:"varon", titulo:"Traje azul principal", corte:"estructurado", img:"img/azul.jpg", diseno:["navy","muesca","1","si"] },
      { id:"varon_verde", linea:"varon", titulo:"Traje verde botella", corte:"estructurado", img:"img/verde.jpg", diseno:["verde","muesca","1","si"] },
      { id:"varon_gris", linea:"varon", titulo:"Traje gris atelier", corte:"drape", img:"img/gris.jpg", diseno:["gris","muesca","1","si"] },
      { id:"varon_beige", linea:"varon", titulo:"Traje beige clásico", corte:"drape", img:"img/beige.jpg", diseno:["beige","muesca","1","si"] },
      { id:"varon_sastre_azul", linea:"varon", titulo:"Sastre azul ejecutivo", corte:"estructurado", img:"img/sastre.jpg", foco:"50% 0", diseno:["navy","muesca","1","si"] },
      { id:"dama_conjunto_ingles", linea:"dama", titulo:"Conjunto inglés oliva", corte:"estructurado", img:"img/carolina.jpg", foco:"50% 40%", diseno:["verde","muesca","2","no"] },
      { id:"dama_burdeo", linea:"dama", titulo:"Dos piezas burdeo", corte:"drape", img:"img/capa.jpg", foco:"50% 40%", diseno:["burdeo","muesca","2","no"] },
      { id:"dama_gala_azul", linea:"dama", titulo:"Vestido de gala azul", corte:"drape", img:"img/gala.jpg", foco:"100% 50%", diseno:["navy","chal","1","no"] },
      { id:"dama_abrigo_burdeo", linea:"dama", titulo:"Abrigo burdeo cruzado", corte:"estructurado", img:"img/pareja.jpg", foco:"66% 30%", ancha:true, diseno:["burdeo","pico","2","no"] }
    ]
  }
];
