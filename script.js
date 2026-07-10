// ==========================
// OBTENER ELEMENTOS
// ==========================

const inicio = document.getElementById("inicio");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const contador = document.getElementById("contador");
const historia = document.getElementById("historia");
const razones = document.getElementById("razones");
const final = document.getElementById("final");

const startBtn = document.getElementById("startBtn");
const envelope = document.getElementById("envelope");
const nextBtn = document.getElementById("nextBtn");
const historyBtn = document.getElementById("historyBtn");
const loveBtn = document.getElementById("loveBtn");
const nextReason = document.getElementById("nextReason");
const heartRain = document.getElementById("heartRain");

const typing = document.getElementById("typing");
const music = document.getElementById("music");
const time = document.getElementById("time");

// ==========================
// CARTA
// ==========================

const mensaje = `

Hola mi amor ❤️

Si estás leyendo esto...
Es porque quería hacerte un regalo diferente.
No compré algo costoso
Pero sí hice algo con lo más valioso que tengo...
Mi tiempo.
Gracias por estar conmigo.
Gracias por apoyarme.
Gracias por hacerme feliz.
Espero que este sea solamente uno de los muchísimos mesesitos  que viviremos juntos.
Te amo muchísimo ❤️
Con amor...

 Tu principe ❤️

`;

// ==========================
// EFECTO ESCRITURA
// ==========================

let posicion = 0;

function escribirCarta(){

typing.innerHTML="";

posicion=0;

let intervalo = setInterval(()=>{

typing.innerHTML += mensaje.charAt(posicion);

posicion++;

if(posicion>=mensaje.length){

clearInterval(intervalo);

nextBtn.style.display="inline-block";

}

},45);

}

// ==========================
// BOTÓN INICIO
// ==========================

startBtn.addEventListener("click", async () => {

    try{

        music.volume = 0.35;

        await music.play();

        console.log("La música empezó correctamente.");

    }catch(error){

        console.error("Error al reproducir:", error);

    }

    inicio.style.display = "none";
    sobre.style.display = "flex";

});

// ==========================
// ABRIR SOBRE
// ==========================

envelope.addEventListener("click",()=>{

envelope.classList.add("open");

setTimeout(()=>{

sobre.style.display="none";

carta.style.display="flex";

escribirCarta();

},1000);

});

// ==========================
// SIGUIENTE
// ==========================

nextBtn.addEventListener("click",()=>{

carta.style.display="none";

contador.style.display="flex";

});

// ==========================
// CONTADOR
// ==========================

const fechaInicio = new Date("2025-12-11 00:00:00");

function actualizarTiempo(){

    const ahora = new Date();

    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000*60*60*24));

    const horas = Math.floor((diferencia / (1000*60*60)) % 24);

    const minutos = Math.floor((diferencia / (1000*60)) % 60);

    const segundos = Math.floor((diferencia / 1000) % 60);

    time.innerHTML = `
        ❤️ ${dias} días <br><br>
        🕒 ${horas} horas ${minutos} minutos ${segundos} segundos
    `;

}

setInterval(actualizarTiempo,1000);

actualizarTiempo();

// ==========================
// HISTORIA
// ==========================

historyBtn.addEventListener("click",()=>{

contador.style.display="none";

historia.style.display="flex";

});

// ==========================
// RAZONES
// ==========================

loveBtn.addEventListener("click",()=>{

historia.style.display="none";

razones.style.display="flex";

});

const listaRazones = [

// ==========================
// 50 RAZONES POR LAS QUE TE AMO
// ==========================

"Porque llegaste a mi vida cuando menos lo esperaba.",

"Porque tu sonrisa ilumina hasta mis días más difíciles.",

"Porque contigo aprendí lo que significa amar de verdad.",

"Porque haces que cualquier momento sea especial.",

"Porque siempre consigues sacarme una sonrisa.",

"Porque me haces querer ser una mejor persona.",

"Porque eres mi lugar favorito.",

"Porque me escuchas incluso cuando no sé cómo expresar lo que siento.",

"Porque confías en mí.",

"Porque tus abrazos me hacen sentir en casa.",

"Porque tus ojos tienen una magia que nunca me cansa.",

"Porque contigo los problemas parecen más pequeños.",

"Porque me apoyas en cada paso que doy.",

"Porque celebras mis logros como si fueran tuyos.",

"Porque nunca me siento solo cuando estoy contigo.",

"Porque tu voz siempre logra tranquilizarme.",

"Porque eres una persona increíble por dentro y por fuera.",

"Porque me inspiras todos los días.",

"Porque haces que el tiempo pase demasiado rápido cuando estamos juntos.",

"Porque cada conversación contigo vale la pena.",

"Porque contigo aprendí a valorar los pequeños momentos.",

"Porque eres la primera persona en la que pienso al despertar.",

"Porque eres la última persona en la que pienso antes de dormir.",

"Porque haces que mi corazón lata más fuerte.",

"Porque siempre encuentras la forma de hacerme feliz.",

"Porque me aceptas tal y como soy.",

"Porque tus ocurrencias alegran mis días.",

"Porque me haces sentir querido.",

"Porque contigo puedo ser yo mismo.",

"Porque tus mensajes siempre mejoran mi día.",

"Porque contigo cada recuerdo tiene un significado especial.",

"Porque haces que incluso los silencios sean cómodos.",

"Porque eres mi paz en medio del caos.",

"Porque me das fuerzas cuando las necesito.",

"Porque contigo descubrí un amor sincero.",

"Porque haces que crea más en mí.",

"Porque tu felicidad también se convirtió en la mía.",

"Porque me encanta imaginar un futuro contigo.",

"Porque eres mi persona favorita.",

"Porque nunca dejas de sorprenderme.",

"Porque haces que cada aniversario sea inolvidable.",

"Porque me enseñas cosas nuevas cada día.",

"Porque tus pequeños detalles significan mucho para mí.",

"Porque contigo aprendí que el amor también es amistad.",

"Porque siempre encuentro paz a tu lado.",

"Porque cada día contigo es un regalo.",

"Porque haces que mi vida sea mucho más bonita.",

"Porque no necesito nada más cuando estoy contigo.",

"Porque cada día vuelvo a enamorarme de ti.",

"Porque si volviera a empezar mi vida, volvería a elegirte una y mil veces más. ❤️"

];

//====================================
// MOSTRAR 5 RAZONES
//====================================

let pagina = 0;

const groupTitle = document.getElementById("groupTitle");

const reasonList = document.getElementById("reasonList");

function mostrarRazones(){

    reasonList.innerHTML="";

    const inicio = pagina*5;

    const fin = inicio+5;

    groupTitle.innerHTML=`Razones ${inicio+1} - ${Math.min(fin,listaRazones.length)} ❤️`;

    for(let i=inicio;i<fin && i<listaRazones.length;i++){

        const p=document.createElement("p");

p.innerHTML=`❤️ ${listaRazones[i]}`;

p.style.opacity="0";

p.style.transform="translateY(20px)";

reasonList.appendChild(p);

setTimeout(()=>{

p.style.transition=".6s";

p.style.opacity="1";

p.style.transform="translateY(0)";

},(i-inicio)*300);

    }

}

mostrarRazones();

nextReason.addEventListener("click",()=>{

    pagina++;

    if(pagina*5>=listaRazones.length){

        razones.style.display="none";

        final.style.display="flex";

        return;

    }

    mostrarRazones();

});

//====================================
// BOTÓN FINAL
//====================================

heartRain.addEventListener("click",()=>{

    lluviaCorazones();

    explosion();

});

//====================================
// LLUVIA DE CORAZONES
//====================================

function lluviaCorazones(){

    let intervalo = setInterval(crearCorazon,150);

    setTimeout(()=>{

        clearInterval(intervalo);

    },10000);

}

//====================================
// CREAR CORAZÓN
//====================================

function crearCorazon(){

    const corazon=document.createElement("div");

    corazon.classList.add("heart");

    corazon.innerHTML="❤️";

    corazon.style.left=Math.random()*100+"vw";

    corazon.style.fontSize=(20+Math.random()*35)+"px";

    corazon.style.animationDuration=(3+Math.random()*4)+"s";

    document.body.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },7000);

}

//====================================
// CORAZONES SUAVES SIEMPRE
//====================================

setInterval(()=>{

    const corazon=document.createElement("div");

    corazon.classList.add("heart");

    corazon.innerHTML="💖";

    corazon.style.left=Math.random()*100+"vw";

    corazon.style.fontSize=(10+Math.random()*15)+"px";

    corazon.style.animationDuration=(5+Math.random()*3)+"s";

    document.body.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },8000);

},900);

//====================================
// TÍTULO LATIENDO
//====================================

const titulo=document.querySelector("#final h1");

setInterval(()=>{

    titulo.style.transform="scale(1.08)";

    setTimeout(()=>{

        titulo.style.transform="scale(1)";

    },400);

},1000);

//====================================
// EXPLOSIÓN
//====================================

function explosion(){

    for(let i=0;i<40;i++){

        const c=document.createElement("div");

        c.className="heart";

        c.innerHTML=Math.random()>0.5?"💖":"❤️";

        c.style.left="50vw";

        c.style.bottom="50vh";

        c.style.fontSize=(20+Math.random()*30)+"px";

        c.style.animationDuration=(2+Math.random()*2)+"s";

        c.style.transform=

        `translate(${(Math.random()-0.5)*600}px,
        ${(Math.random()-0.5)*600}px)`;

        document.body.appendChild(c);

        setTimeout(()=>{

            c.remove();

        },4000);

    }

}

// ==========================
// BOTÓN DE MÚSICA
// ==========================

let musicaActiva = true;

musicBtn.addEventListener("click",()=>{

    if(musicaActiva){

        music.pause();

        musicBtn.innerHTML="🔇";

    }else{

        music.play();

        musicBtn.innerHTML="🔊";

    }

    musicaActiva=!musicaActiva;

});