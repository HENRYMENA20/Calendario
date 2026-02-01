// ==========================================
// CONFIGURACIÓN - CAMBIA ESTO   m: "Esta canción me hace pensar en ti siempre.", type: "youtube", url: "https://www.youtube.com/embed/8LlexDyHvzI" },
// ==========================================
const MODO_PRUEBA = false; //true; // CAMBIA A 'false' CUANDO SE LO MANDES A ELLA   // m: "Eres la persona más increíble que he conocido.", type: "text" },
// ==========================================

const sorpresas = {
    1: { t: "Día 1: Un video mio ", m: "Este video es el comienzo de algo que espero te guste y cada dia que pase te haga feliz y te saque una sonrisa.", type: "youtube", url: "https://www.youtube.com/embed/ttJDLQhptLQ" },
    2: { t: "Día 2: Una canción", m: "Esta canción me hace pensar en ti siempre.", type: "youtube", url: "https://www.youtube.com/embed/8LlexDyHvzI" },
    3: { t: "Día 3: foto favorita", m: "Me encanta esta foto ¡sales hermosa!", type: "image",  url: "nuestra-foto.jpg" }, 
    4: { t: "Día 4: TUS PALABRAS NO SE VAN...", m: "No las guardo en una caja ni en un diario bajo llave Las llevo en el pecho como estrellas que iluminan mis noches en silencio. Cada vez que escribes aunque sea solo un “hola” siento que el mundo se detiene y el ruido desaparece.Porque no son solo letras…son abrazos hechos de tinta invisible.Son promesas suavesque me recuerdan que no estoy solo.Y aunque la distancia nos separe,tus palabras me encuentran.Siempre.Como un faro que nunca se apaga.Hoy, en este cuarto día,quiero devolvértelas con esta verdad:Cada una de las tuyas ha sido un regalo que mi alma no olvidará.", type: "text" },
    5: { t: "Día 5: Un mensaje para ti", m: "Quiero que sepas que cada día que pasa, mi admiración por ti crece más y más. Eres una persona increíble, llena de luz y fuerza, y me siento afortunado de poder conocerte, incluso a la distancia. Gracias por ser tú, por compartir tus pensamientos y sueños conmigo. Estoy aquí, apoyándote en cada paso del camino, esperando con paciencia el día en que podamos estar juntos. Hasta entonces, seguiré valorando cada palabra tuya, cada risa compartida, cada momento que hemos creado a través de nuestras conversaciones. Eres especial para mí, y quiero que nunca lo olvides.", type: "text" },
    6: { t: "Día 6: Playlist", m: "Hice esto para ti. Cuando todo se vuelve ruido…cuando la distancia pesa más de lo habitual…pongo esta lista y siento que estás conmigo. “¿Adónde vamos?” – Morat me recuerda que no necesito tener todas las respuestas. Solo necesito saber que vamos juntos, aunque sea en silencio, aunque sea desde lejos. Porque contigo, hasta la incertidumbre tiene sentido. “Te regalo” – Carlos Baute es lo que quiero decirte cada día: *te regalo mis pensamientos, mis sueños, mis errores, mis mañanas… todo lo que soy, sin condiciones*. Porque amarte no es un acto, es un regalo que renuevo cada vez que pienso en ti.   Y “Sin Maquillar” – Andrés Obregón… esa es tú.No la versión que el mundo quiere ver, sino la que se permite ser vulnerable, fuerte, real. La que sueña sin miedo, que siente profundamente, que no finge.   Esa eres tú. Y esa es la mujer a la que amo.Así que cuando escuches esta lista, imagina que estoy ahí,   sosteniendo tu mano en silencio,   diciéndote sin palabras:  “Estoy contigo. Siempre.”", type: "text"},
    7: { t: "Día 7: 20 QUE ME ENCANTAN DE TI Te amo", m: "1-Tu forma de soñar sin miedo, incluso cuando el mundo te pide que bajes los pies.2-La paciencia con la que construyes lo nuestro, sin apurarnos, sin fingir.3-Tu voz en los mensajes de audio, suave pero segura, como un refugio.4-Que no necesitas demostrar nada para ser real —eres tú, y eso es más que suficiente.5-Cómo eliges creer en nosotros, aunque aún no compartamos el mismo aire.6-Tu manera de escuchar, no solo con los oídos, sino con el alma.7-Que no huyes del silencio, porque sabes que también habla.8-Tu resiliencia callada, esa que no se queja, pero nunca se rinde.9-La ternura con la que escribes “buenos días”, como si fuera un abrazo matutino.10-Que no confundes distancia con ausencia —sabes que estar lejos no es lo mismo que no estar.11-Tu capacidad de esperar sin perder la esperanza, como quien cuida una semilla bajo la tierra.12-Cómo hablas de tus sueños, como si ya los estuvieras viviendo.13-Que no necesitas flores para ser hermosa, pero igual te encantan los tulipanes.14-Tu honestidad emocional, incluso cuando duele decir lo que sientes.15-La fe que pones en lo invisible: en lo que vendrá, en lo que somos, en lo que será.16-Tu risa imaginada, que ya tengo guardada en mi corazón como una melodía.17-Que no buscas perfección, sino verdad y en eso, eres perfecta.18-Cómo eliges amar con los ojos abiertos, consciente, presente, sin máscaras.19-Tu nombre completo, que suena como un poema y se siente como un destino.20-Que existas.Simplemente eso.Que existas, y que me hayas elegido a mí.", type: "text" },
    8: { t: "Día 8: Un sueño  ", m: "Un sueño de lo que será nuestro futuro.", type: "image",  url: "Dia 8.jpeg" },
    9: { t: "Día 9: Paciencia", m: "Te amo con todo mi corazón.",  type: "youtube", url: "https://www.youtube.com/embed/VisV2oovOxs"},
    10: { t: "Día 10: imaginación", m: "Imagino que nuestro primer abrazo será como un tulipán al amanecer:callado, completo, inevitable.No habrá palabras, porque todo lo que necesitamos decir ya lo hemos dicho en mensajes, en silencios, en esperas.Solo estarás tú.Solo estaré yo.Y el mundo, por fin, dejará de moverse.Hasta entonces,sigo regando este jardín con paciencia…porque sé que florecerá contigo Recordar es volver a vivir, y contigo todo es mejor.", type: "text" },
    11: { t: "Día 11: Carta desde mi futuro", m: "Te escribo esta carta desde el futuro, donde ya somos una pareja feliz y donde cada día es un regalo. Me encanta imaginar cómo será nuestro amor, cómo nos amaremos, cómo nos querremos. Y aunque no estemos juntos ahora, sé que algún día lo estaremos.", type: "text" },
    12: { t: "Día 12: ESCUCHA ESTO ", m: "Grabé este mensaje para tiSolo dos días más para nuestra cita.", type: "audio", url: "audio-romantico.mp3" },
    13: { t: "Día 13: Boleto ", m: "tiene de ida pero no de regreso", type: "image",  url: "Pass Ticket.jpg" },
    14: { t: "Día 14: ¡Feliz San Valentín!", m: "Te amo con todo mi corazón. Gracias por ser mi novia.", type: "youtube", url: "https://www.youtube.com/embed/xzjIBuw-61s" }
};

const calendar = document.getElementById('calendar');
const modal = document.getElementById('modal');
const container = document.getElementById('media-container');

const hoy = new Date();
const diaActual = hoy.getDate();
const mesActual = hoy.getMonth(); // 1 = Febrero

for (let i = 1; i <= 14; i++) {
    const card = document.createElement('div');
    card.classList.add('day-card');
    card.innerText = i;

    // Lógica: Si estamos en modo prueba, deja abrir todo.
    // Si no, solo deja abrir si es Febrero y el día ya llegó.
    const estaBloqueado = !MODO_PRUEBA && (mesActual !== 1 || i > diaActual);

    if (estaBloqueado) {
        card.classList.add('locked');
        card.onclick = () => alert("¡No hagas trampa! Espera al día correspondiente ❤️");
    } else {
        card.onclick = () => mostrarSorpresa(i);
    }
    calendar.appendChild(card);
}

function crearCorazon() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Crea un corazón cada 500 milisegundos
setInterval(crearCorazon, 500);

function mostrarSorpresa(dia) {
    const data = sorpresas[dia];
    document.getElementById('modal-title').innerText = data.t;
    document.getElementById('modal-text').innerText = data.m;
    container.innerHTML = "";

    if (data.type === "youtube") {
        container.innerHTML = `<iframe height="200" src="${data.url}" allowfullscreen></iframe>`;
    } else if (data.type === "spotify") {
        container.innerHTML = `<iframe src="${data.url}" height="80" allow="encrypted-media"></iframe>`;
    }
    else if (data.type === "image") {
        // Esta es la parte nueva para las fotos
        container.innerHTML = `<img src="${data.url}" style="width: 100%; border-radius: 15px; margin-bottom: 15px;">`;
    }
   else if (data.type === "audio") {
        container.innerHTML = `<audio controls><source src="${data.url}" type="audio/mpeg">Your browser does not support the audio element.</audio>`;
    }
    modal.style.display = "block";
}

document.querySelector('.close').onclick = () => {
    modal.style.display = "none";
    // Esto detiene el audio si se está reproduciendo
    const audio = container.querySelector('audio');
    if (audio) audio.pause();
};

window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };


