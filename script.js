// Controles visuales de la recreación histórica; no se envían datos.
document.querySelectorAll("a").forEach(function(enlace){
  enlace.addEventListener("click",function(evento){evento.preventDefault();});
});
document.querySelectorAll("button").forEach(function(boton){
  boton.addEventListener("click",function(evento){evento.preventDefault();});
});
