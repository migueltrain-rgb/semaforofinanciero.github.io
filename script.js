/*=========================================================
        PREGUNTAS DEL SEMÁFORO FINANCIERO
=========================================================*/

const preguntas = [

{
    pregunta:"¿Qué porcentaje de tus ingresos logras ahorrar cada mes?",

    respuestas:[
        {texto:"Ahorro más del 20% de mis ingresos.", puntaje:20},
        {texto:"Ahorro entre el 5% y el 20%.", puntaje:39},
        {texto:"No logro ahorrar.", puntaje:41}
    ]
},

{
    pregunta:"¿Cómo describiría su situación financiera actual?",

    respuestas:[
        {texto:"Significativamente más aliviada.", puntaje:20},
        {texto:"Igual que antes.", puntaje:39},
        {texto:"Ligeramente más complicada.", puntaje:41}
    ]
},

{
    pregunta:"¿Qué haces con el dinero que logras ahorrar?",

    respuestas:[
        {texto:"Lo invierto o genera rendimientos.", puntaje:20},
        {texto:"Lo guardo sin invertir.", puntaje:39},
        {texto:"No tengo ahorros.", puntaje:41}
    ]
},

{
    pregunta:"¿Cuál es el principal destino de su crédito?",

    respuestas:[
        {texto:"Inversión.", puntaje:20},
        {texto:"Adquisición de vivienda.", puntaje:39},
        {texto:"Gastos personales o de consumo.", puntaje:41}
    ]
},

{
    pregunta:"¿Qué porcentaje de su salario mensual neto destina al pago de deudas (tarjetas, préstamos, etc.)?",

    respuestas:[
        {texto:"Del 0% al 20%", puntaje:20},
        {texto:"Del 21% al 40%", puntaje:39},
        {texto:"Más del 60%", puntaje:41}
    ]
}

];

/*=========================================================
            VARIABLES
=========================================================*/

let indicePreguntaActual = 0;

let puntajeTotal = 0;

let respuestasSeleccionadas = [];

/*=========================================================
        ELEMENTOS DEL HTML
=========================================================*/

const pantallaInicio = document.getElementById("pantallaInicio");

const pantallaResultado = document.getElementById("pantallaResultado");

const modalPregunta = document.getElementById("modalPregunta");

const textoPregunta = document.getElementById("textoPregunta");

const contenedorRespuestas = document.getElementById("contenedorRespuestas");

const numeroPregunta = document.getElementById("numeroPregunta");

const progreso = document.getElementById("progreso");

const imagenResultado = document.getElementById("imagenResultado");

const estadoResultado = document.getElementById("estadoResultado");

const puntajeFinal = document.getElementById("puntajeFinal");

const mensajeFinal = document.getElementById("mensajeFinal");

const resumenRespuestas = document.getElementById("resumenRespuestas");

/*=========================================================
            BOTONES
=========================================================*/

document
.getElementById("btnIniciar")
.addEventListener("click", iniciarEvaluacion);

document
.getElementById("btnReiniciar")
.addEventListener("click", reiniciar);

/*=========================================================
        INICIAR
=========================================================*/

function iniciarEvaluacion(){

    pantallaInicio.classList.add("oculto");

    modalPregunta.classList.add("activo");

    mostrarPregunta();

}

/*=========================================================
        MOSTRAR PREGUNTA
=========================================================*/

function mostrarPregunta(){

    const preguntaActual = preguntas[indicePreguntaActual];

    numeroPregunta.textContent =
    "Pregunta " +
    (indicePreguntaActual+1) +
    " de " +
    preguntas.length;

    textoPregunta.textContent =
    preguntaActual.pregunta;

    progreso.style.width =
    ((indicePreguntaActual)/preguntas.length)*100 + "%";

    contenedorRespuestas.innerHTML = "";

    preguntaActual.respuestas.forEach(function(respuesta){

        const boton = document.createElement("button");

        boton.className="botonRespuesta";

        boton.textContent=respuesta.texto;

        boton.onclick=function(){

            responder(
                respuesta.texto,
                respuesta.puntaje
            );

        };

        contenedorRespuestas.appendChild(boton);

    });

}

/*=========================================================
        RESPONDER
=========================================================*/

function responder(texto,puntaje){

    puntajeTotal += puntaje;

    respuestasSeleccionadas.push({

        pregunta:preguntas[indicePreguntaActual].pregunta,

        respuesta:texto

    });

    indicePreguntaActual++;

    if(indicePreguntaActual<preguntas.length){

        mostrarPregunta();

    }else{

        finalizar();

    }

}

/*=========================================================
        FINALIZAR
=========================================================*/

function finalizar(){

    modalPregunta.classList.remove("activo");

    pantallaResultado.classList.remove("oculto");

    const promedio =
    puntajeTotal /
    preguntas.length;

    progreso.style.width="100%";

    puntajeFinal.textContent =
    "Porcentaje obtenido: " +
    promedio.toFixed(0) +
    "%";

    resumenRespuestas.innerHTML="";

    respuestasSeleccionadas.forEach(function(item){

        resumenRespuestas.innerHTML +=

        "<div class='respuestaResumen'>" +

        "<strong>"+item.pregunta+"</strong><br><br>"+

        item.respuesta+

        "</div>";

    });

    if(promedio<21){

        imagenResultado.src="img/sv.png";

        estadoResultado.textContent=
        "SEMÁFORO VERDE";

        estadoResultado.style.color="green";

        mensajeFinal.innerHTML=
		"<h3>¡Felicidades!</h3>"+

        "<br>"+

        "Tus finanzas personales muestran una excelente administración.<br><br>"+

        "Continúa con tus hábitos de ahorro e inversión y mantén un fondo de emergencia.";
		
    }

    else if(promedio<40){

        imagenResultado.src="img/sa.png";

        estadoResultado.textContent=
        "SEMÁFORO AMARILLO";

        estadoResultado.style.color="yellow";

        mensajeFinal.innerHTML=
		
		 "<h3>Vas por buen camino, pero aún puedes mejorar.</h3>"+

        "<br>"+

        "• Incrementa tu ahorro.<br>"+
        "• Controla tus gastos.<br>"+
        "• Crea un fondo de emergencia.<br>"+
        "• Considera invertir parte de tus ahorros.";

    }

    else{

        imagenResultado.src="img/sr.png";

        estadoResultado.textContent=
        "SEMÁFORO ROJO";

        estadoResultado.style.color="red";

        mensajeFinal.innerHTML=
		"<h3>Tu situación financiera requiere atención.</h3>"+

        "<br>"+

        "• Elabora un presupuesto mensual.<br>"+
        "• Reduce gastos innecesarios.<br>"+
        "• Evita nuevas deudas.<br>"+
        "• Comienza a ahorrar aunque sea una pequeña cantidad.<br>"+
        "• Busca incrementar tus ingresos.";

    }

}

/*=========================================================
        REINICIAR
=========================================================*/

function reiniciar(){

    indicePreguntaActual=0;

    puntajeTotal=0;

    respuestasSeleccionadas=[];

    pantallaResultado.classList.add("oculto");

    pantallaInicio.classList.remove("oculto");

}