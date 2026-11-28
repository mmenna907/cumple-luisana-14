'use strict';
/* ================== DATOS ================== */
const KEY = 'cumple-luisana-v12';
const GUESTS = ['Vale', 'Facu', 'Tomi', 'Bauti'];
const PLAYERS = ['Aylin', 'Mía', 'Zari', 'Zoe', 'Delfi', 'Ori'];
const TEAM = [{ n: 'Rosa', c: '#ff2bd6' }, { n: 'Verde', c: '#39ff14' }, { n: 'Azul', c: '#00e5ff' }, { n: 'Amarillo', c: '#fff200' }];

const DEF = {
conoce: `Decime 3 famosos con los que Luisana se casaría
Si Luisana fuera un animal, ¿cuál sería?
¿Qué canción canta Luisana en la ducha?
¿Qué haría Luisana si se cruza a su famoso favorito en la calle?
Decime 3 cosas que Luisana NUNCA comería
¿Cuál es la comida que Luisana comería todos los días de su vida?
¿A qué hora se despertaría Luisana un domingo si nadie la llama?
¿Qué es lo más raro que Luisana comió en su vida?
¿A qué le tiene más miedo Luisana? (vale reírse)
¿Cuál es el emoji que más usa Luisana?
¿Qué app abre Luisana apenas se despierta?
Si Luisana ganara un millón de dólares, ¿en qué gasta lo primero?
¿Cuál es la frase que Luisana dice todo el tiempo?
¿Qué superpoder elegiría Luisana?
¿Qué personaje de serie o peli sería Luisana?
¿Qué es lo que más la hace enojar al toque?
¿Cuál fue el momento más vergonzoso de Luisana que se pueda contar?
Si Luisana fuera profe, ¿qué materia daría? ¿Y qué materia prohibiría?
¿Qué haría Luisana en un día entero sin celular?
Decime 3 palabras que describan a Luisana
¿Dulce o salado? ¿Playa o montaña? ¿Perro o gato? (tiene que acertar las 3)
¿Qué baile de TikTok sabe Luisana de memoria?`,
quiz: `Si un gallo pone un huevo en la punta del techo, ¿para qué lado cae? | ¡Para ningún lado! Los gallos no ponen huevos 🐓
¿Qué pesa más: un kilo de plumas o un kilo de piedras? | Pesan lo mismo: ¡un kilo!
¿Cuántos meses del año tienen 28 días? | ¡Todos!
Si en una carrera pasás a la que va segunda, ¿en qué puesto quedás? | Segunda (no primera 😏)
¿Qué cosa se moja mientras más seca? | La toalla
¿Qué tiene dientes pero no muerde? | El peine
¿Cuántos corazones tiene un pulpo? | Tres 🐙
¿De qué color es la sangre de un pulpo? | Azul
¿Por qué los flamencos son rosas? | Por lo que comen (camarones y algas)
¿Cuántos huesos tiene un tiburón? | ¡Ninguno! Su esqueleto es de cartílago
¿Qué parte de un perro es única, como nuestra huella digital? | La nariz 🐶
¿Qué animal NO puede saltar? | El elefante 🐘
¿Qué mascota tiene Bob Esponja? | Gary, un caracol
¿Qué animal es Patricio, el amigo de Bob Esponja? | Una estrella de mar
¿Cuál es el emoji más usado del mundo? | 😂 (la cara llorando de risa)
¿A quién le dicen "La Triple T"? | A Tini
¿Quién canta "Waka Waka"? | Shakira
¿Qué princesa de Disney tiene el pelo larguísimo y mágico? | Rapunzel
¿Cómo se llama la emoción naranja nueva de "Intensamente 2"? | Ansiedad
¿Cuántas patas tiene una araña? | Ocho 🕷️`,
cancion: `Tini – Cupido | 4k1fm6YNsg8 | 8 | 48
Tini & María Becerra – Miénteme | mmRBXjVENDQ | 5 | 40
María Becerra – Automático | H0Gk2wGNtIk | 5 | 45
Emilia – Cuatro Veinte | SG3dSWd5t6c | 5 | 45
Lali – Disciplina | 84GLUqD3Qyc | 10 | 50
Nicki Nicole – Wapo Traketero | 0wLrPWueUJI | 5 | 40
Bizarrap & Shakira – Session #53 | CocEMWdc7Ck | 3 | 60
Bizarrap & Quevedo – Quédate | A_g3lMcWVy0 | 3 | 45
Karol G – Provenza | ca48oMV59LU | 5 | 50
Bad Bunny – Tití Me Preguntó | Cr8K88UcO0s | 20 | 60
Shakira – Waka Waka | dzsuE5ugxf4 | 10 | 60
La Mosca – Muchachos | i4t1bGD-j9M | 0 | 10
Taylor Swift – Shake It Off | nfWlot6h_JM | 5 | 40
Sabrina Carpenter – Espresso | eVli-tstM5E | 5 | 40
Rosé & Bruno Mars – APT. | ekr2nIex040 | 0 | 8
Lady Gaga & Bruno Mars – Die With A Smile | kPa7bsKwL-c | 10 | 70
Billie Eilish – Birds of a Feather | V9PVRfjEBTI | 5 | 50
Miley Cyrus – Flowers | G7KNmW9a75Y | 5 | 50
Olivia Rodrigo – Vampire | RlPNh_PBZb4 | 5 | 75
Harry Styles – As It Was | H5v3kku4y6Q | 5 | 40`,
virales: `🕺 De serios a fiesta: todos quietos en fila con cara seria hasta que explota "Everybody Dance Now" y se vuelven locos | https://vt.tiktok.com/ZSsAPvC7H/
🤪 Esto es el descontrol: coreo grupal todos en bloque, copiando los pasos del video lo más exagerado posible | https://vt.tiktok.com/ZSsA5RwLG/
💃 Trend de "APT.": coreo grupal con los papás bailando con cara de muy serios | https://vt.tiktok.com/ZSsA58WbP/
😏 Los pasos prohibidos: un papá se suelta con el baile "sensual" más exagerado y ridículo, y el resto del grupo reacciona | https://vt.tiktok.com/ZSsAPwW6f/
🏆 Messi levanta la Copa: recreen el momento del Mundial, con el baile de Messi y todo el festejo en cámara lenta | https://youtube.com/shorts/izL0qjI2964
⏳ "Antes vs. ahora": actúen cómo era antes y cómo es ahora | https://youtube.com/shorts/HW-Uij3tmfk
🎉 "Cha Cha Slide" en familia | https://youtube.com/shorts/xvbyQOHiqpM
🕺 "Miren su baile": copien la coreo de la familia | https://youtube.com/shorts/MM3qs3iftLw
🏖️ "YMCA": los papás bailando como en el video | https://youtube.com/shorts/rujdEa3MVYo
🌙 Moonwalk: ¿quién lo hace mejor? | https://youtube.com/shorts/uLvWDJIeGcU
🐧 Los pingüinos de Madagascar: recreen el baile | https://youtube.com/shorts/hxd7vlJNHGo
👨‍👦 Papá e hijo bailando: copien la coreo | https://youtube.com/shorts/WL9w63_ZlDg
🐴 "Gangnam Style": el baile del caballito | https://youtube.com/shorts/_1eM70TWLhc
🎩 La inclinación de Michael Jackson ("Smooth Criminal") | https://youtube.com/shorts/4axy6K3UYQY
💃 Bailecito en familia | https://youtube.com/shorts/xLxJP6xqCBA
🌋 "El piso es lava": actúenlo en familia | https://youtube.com/shorts/Cc6iITHGJ0Q
🪩 "Fiebre de sábado por la noche": el baile de los Bee Gees | https://youtube.com/shorts/DuxR-K5zqVI
🎺 Trend de salsa | https://youtube.com/shorts/qXPgtinoGMc
🦆 Caminar como pato: el tutorial | https://youtube.com/shorts/Z5cxsGQavy8
🤸 Poses acrobáticas en familia | https://youtube.com/shorts/6qqy0YGpgfM
🐢 Desafío cámara lenta: el salto en cámara lenta | https://youtube.com/shorts/mPAJksdCbcs
🕷️ Estatua congelada con Spider-Man | https://youtube.com/shorts/jBsFVu64Wp4
🪗 Cumbia con papá | https://youtube.com/shorts/kK7EdifQEAI
😠 Messi: "¿Qué mirás, bobo?": recreen la escena | https://youtube.com/shorts/DqwxvNdmrKQ
📼 Bailes de los 70, 80 y 90: un paso de cada época | https://youtube.com/shorts/bCUdjXiS3aA
🎶 "Muchachos" en el vestuario: el festejo de la Selección | https://youtube.com/shorts/CDdtW4H1mfQ
🧤 El baile del Dibu Martínez | https://youtube.com/shorts/bc_7oLonwUc`,
viralesSab: `🖤 Baile de Merlina / Wednesday ("Bloody Mary") | https://youtube.com/shorts/e2ks4X-rP0w
😎 "Sigma Boy": la coreo con caras de canchera | https://youtube.com/shorts/vtqn0eUfDSk
⭐ Shuffle de "Astronomía" (Tuzelity): pasitos rápidos con los pies | https://youtube.com/shorts/46QeWkH2xn0
🥤 "Soda Pop" (Guerreras del K-pop): la coreo de los Saja Boys | https://youtube.com/shorts/LFUdr9hy6s4
💃 Trend "Acelerada": coreo en grupo copiando el video paso por paso | https://vt.tiktok.com/ZSsA5f5A7/
🐱 "Gata Only": el baile viral de TikTok | https://youtube.com/shorts/jUjb8XxIfAg
✨ "Golden" (Guerreras del K-pop): la coreo de Huntrix | https://youtube.com/shorts/fB6pofm4klQ
🥶 "Aura farming": el baile del nene en el bote, con cara de que nada les importa | https://youtube.com/shorts/xlynXeZi4tQ
🎬 Baile de Merlina: copien la escena de la serie tal cual | https://youtube.com/shorts/sdTqItJcYdc
🌷 "Like Jennie": la coreo K-pop | https://youtube.com/shorts/flrmGZAy_s8
🧲 "Magnetic": la coreo K-pop más pegadiza | https://youtube.com/shorts/prt0fyKeagg
👯 Baile de mejores amigas: la coreo de a dos | https://youtube.com/shorts/QDUwsm2htc8
🇧🇷 El trend viral de Brasil (versión argentina) | https://youtube.com/shorts/6TJnLN_YYOk
☕ Trend de "Espresso" (Sabrina Carpenter) | https://youtube.com/shorts/ACexW6QRecE
💞 "Die With A Smile": baile en pareja bien dramático | https://youtube.com/shorts/h7D41aP3DFk
🦝 Trend "Pedro Pedro Pedro" | https://youtube.com/shorts/GfXMasMhoUo
🐍 "Mamushi": el baile viral (el video lo enseña en cámara lenta) | https://youtube.com/shorts/xqSufMfIXRc
💘 "Cupid" (Fifty Fifty): el baile más tierno de TikTok | https://youtube.com/shorts/pvT3ws99Ayw
🐨 "Super Shy" (NewJeans) | https://youtube.com/shorts/FAg1xtscjmg
🤪 "Chipi chipi chapa chapa" | https://youtube.com/shorts/11z2j-bpYgI
⚡ Challenge de "APT." (Rosé y Bruno Mars) | https://youtube.com/shorts/bjuGAmxyJoY
🐺 El trend de Shakira | https://youtube.com/shorts/7hiW_BHDSbY
🍏 "Apple" (Charli XCX): el baile de la manzana | https://youtube.com/shorts/3SIqiqJm0Ew
💦 "Water" (Tyla): la clase de baile | https://youtube.com/shorts/LBqchqzku_w
🇦🇷 Trend "Argentina y Brasil": la coreo de a dos o en grupo | https://youtube.com/shorts/aYbrGcjyUUA
🔥 Coreo de "Hot To Go!" (Chappell Roan) | https://youtube.com/shorts/kI7I-vEUyrY
💙 "Mi bebito fiu fiu": actúenlo con todo el drama | https://youtube.com/shorts/XWwsp6xpfwI
🪄 "Abracadabra" (Lady Gaga) | https://youtube.com/shorts/M3KemUYcUjg
🎉 "Cha Cha Slide": la coreo de fiesta | https://youtube.com/shorts/O2pNXWzjDI0`,
circuito: `🌀 Dar 5 vueltas con la frente apoyada en un palo de escoba y correr mareada hasta el cono | https://youtube.com/shorts/CEnExxuoGkQ
🐧 Caminar como pingüino con un globo entre las rodillas hasta la línea | https://youtube.com/shorts/GTTvAjQV1K0
🥄 Llevar un limón en una cuchara agarrada con la boca (si se cae, vuelve a empezar) | https://youtube.com/shorts/16-aBE9L1wg
🍪 Pasar una galletita de la frente a la boca sin usar las manos | https://youtube.com/shorts/9l7W7Ztjxgo
🎯 Embocar 3 pelotitas en un balde desde 2 metros | https://youtube.com/shorts/fBxvTxoS2y0
🐸 Saltos de rana hasta la línea | https://youtube.com/shorts/ymvemYCBXVU
🥤 Armar una pirámide de 6 vasos y desarmarla | https://youtube.com/shorts/Hvx_h82FjAQ
💦 Llenar una botella con una esponja mojada en la pileta | https://youtube.com/shorts/14V54h6tcIc`
};
const WORDS = ['Messi', 'Taylor Swift', 'Shrek', 'Barbie', 'Harry Potter', 'Spider-Man', 'Elsa (Frozen)', 'Bad Bunny', 'Tini', 'Stitch', 'Merlina', 'Un Minion', 'Bob Esponja', 'Moana', 'Dibu Martínez', 'Shakira', 'Pikachu', 'La Sirenita', 'Un dinosaurio', 'Una influencer haciendo un unboxing', 'Alguien que pisó un Lego', 'Grabar un TikTok', 'Sacarse una selfie', 'Perder el colectivo', 'Cocinar una pizza', 'Un gato tirando cosas de la mesa', 'Hacer un asado', 'Una profe enojada', 'Bailar en una fiesta de 15', 'Dormirse en clase', 'Ir al dentista', 'Surfear', 'Un pingüino', 'Ser modelo en una pasarela', 'Tirarse a la pileta', 'Una guerra de espuma'];
const CLASSICS = [
['🙊 Mímica por equipos', 'Una del equipo actúa lo que le muestro en el celular, sin hablar ni hacer ruidos. Su equipo tiene 1 minuto para adivinar. Si aciertan, suman 1 punto la que actuó y 1 punto la que adivinó.'],
['🤔 ¿Quién soy?', 'Una se pone el celular en la frente sin mirarlo: ahí aparece un personaje. Solo puede hacer preguntas que se respondan con sí o no. Si lo adivina con menos de 10 preguntas, suma 2 puntos.'],
['🧊 Estatuas', 'Mientras suena la música, bailan. Cuando se corta, quedan quietas como estatuas. La que se mueve queda afuera. La última en pie suma 2 puntos.'],
['🪑 Sillas musicales', 'Hay una silla menos que jugadoras. Bailan alrededor y, cuando se corta la música, cada una se tiene que sentar. La que queda parada sale y sacamos otra silla. La ganadora suma 3 puntos y la segunda, 1.'],
['✍️ Stop', 'Digo una letra. Cada una escribe una palabra que empiece con esa letra en cada categoría: nombre, país, animal, comida, cantante, serie o peli, cosa y color. La primera que termina grita "¡Stop!" y todas dejan de escribir. Respuesta que nadie más puso: 2 puntos. Repetida: 1 punto.'],
['🔥 Papa caliente', 'Se pasan este objeto mientras suena la música. Cuando se corta, la que lo tiene responde una pregunta. Si acierta, suma 1 punto.'],
['😜 Adiviná con emojis', 'Mando al grupo de WhatsApp una canción o una peli escrita con emojis. La primera que responde bien suma 1 punto.'],
['📞 Teléfono descompuesto', 'Le digo una frase al oído a la primera y se la van pasando en secreto, una por una. La última la dice en voz alta. Si llega igual, todas suman 1 punto.'],
['🙋 Yo nunca nunca', 'Levanten 5 dedos. Por turno, cada una dice algo que nunca hizo, por ejemplo: "Yo nunca me dormí en clase". La que sí lo hizo baja un dedo. La última con dedos levantados suma 2 puntos.'],
['🎯 Verdad o reto', 'Por turno, cada una elige verdad o reto. Verdad: responde con sinceridad una pregunta. Reto: cumple un desafío cortito, como cantar, imitar a alguien o bailar 10 segundos. Si lo cumple, suma 1 punto.']
];
const RULES = {
conoce: {
  leer: ['Este juego es para ver quién conoce más a Luisana.',
    'Les voy a hacer preguntas sobre ella, de a una y por turno.',
    'Cuando les toque, respondan en voz alta. Luisana es la jueza: si la respuesta está bien, levanta el pulgar 👍. Si está mal, lo baja 👎.',
    'Respuesta correcta: suman 1 punto. Respuesta incorrecta: restan 1 punto. ¡Piénsenlo bien antes de contestar!',
    'Si la pregunta pide 3 cosas, tienen que acertar las 3.'],
  app: 'Arriba dice a quién le toca. Marcá 👍 o 👎 según lo que diga Luisana y tocá Siguiente.' },
circuito_sab: {
  leer: ['Llegó el circuito de coordinación. Se juega por equipos.',
    'Es una posta: sale una del equipo, hace todas las estaciones en orden, vuelve y le choca la mano a la siguiente, que sale a hacer lo mismo.',
    'El tiempo corre desde que sale la primera hasta que llega la última.',
    'Si se saltean una estación o hacen trampa, es falta y les suma 5 segundos.',
    'Gana el equipo más rápido. Puntos para cada una: primer puesto 5, segundo 3, tercero 2.',
    'Ahora les muestro las estaciones.'],
  app: 'Leé las estaciones en voz alta (están abajo). Tocá Largar cuando sale la primera y Llegó cuando termina la última. Cada falta: +5.',
  need: 'Palo de escoba, cono o botella de meta, globos, cuchara y limón, galletitas, pelotitas y balde, vasos y una esponja (o lo que pidan las estaciones del video de Selva).' },
circuito_dom: {
  leer: ['¡Revancha del circuito! Ahora juegan todos: chicas, chicos y papás, en equipos mezclados.',
    'Mismas reglas: es una posta. Sale uno, hace todas las estaciones, vuelve y le choca la mano al siguiente, que sale a hacer lo mismo.',
    'Saltearse una estación es falta y suma 5 segundos.',
    'Esta vez es para divertirse: no suma a la tabla de las chicas, pero el ranking del domingo queda para la historia. Papás, no se lesionen 😅.'],
  app: 'Igual que el sábado: Largar, Llegó y +5 por falta. El ranking se manda por WhatsApp con Compartir.' },
cancion: {
  leer: ['Juego de adivinar la canción, por equipos.',
    'Voy a poner 10 segundos de un tema. Apenas lo reconozcan, aprieten el pulsador.',
    'El equipo que aprieta primero tiene 5 segundos para decir el nombre del tema o cantarlo.',
    'Si aciertan, cada integrante del equipo suma 1 punto.',
    'Si se equivocan, cada una resta 1 punto y el otro equipo puede intentar. Así que no aprieten de nervios 😉.',
    'Si nadie lo saca, les pongo el estribillo como ayuda.',
    'Y si ganan, ¡les dejo el tema sonando para que lo canten bien fuerte! 🎤'],
  app: '▶ 10 s: suena y corta sola. Cuando aprietan el pulsador, tocá 🎤 5 s. Después marcá el equipo: ✅ suma el punto; ❌ le da la chance al otro equipo. 🎶 pone 15 s de estribillo. 🔊 deja el tema sonando desde el estribillo hasta que toques ■ o Siguiente.' },
quiz: {
  leer: ['Quiz de preguntas rápidas, por turnos.',
    'Le hago una pregunta a cada una, en orden. Cuando les toque, respondan en voz alta.',
    'Solo contesta la que tiene el turno: las demás, calladitas y sin soplar.',
    'Respuesta correcta: suma 1 punto. Si se equivoca, no resta.'],
  app: 'Arriba dice a quién le toca. Leé la pregunta, esperá su respuesta, tocá Ver respuesta y marcá ✅ o ❌. Después, Siguiente.' },
virales_sab: {
  leer: ['Desafío de virales, versión chicas.',
    'Las voy a dividir en grupos. A cada grupo le mando por privado el video del baile que tiene que recrear: ¡no le cuenten a nadie cuál les tocó!',
    'Tienen unos minutos para ensayarlo y después lo bailan delante de todos.',
    'El jurado somos Selva y yo. Cada uno pone una nota del 1 al 10.',
    'Se fijan en que salga igual al video, que estén sincronizadas y en la actitud. ¡Cuanto más se lo crean, mejor!',
    'Cada integrante del grupo suma a la tabla el promedio de las dos notas.'],
  app: 'Armá los grupos. En cada grupo elegí el viral; si no tiene video, tocá 🔗 Pegar link. Mandáselo por privado a alguien del grupo con 📲, largá el timer de ensayo y cargá las notas (la de Selva y la tuya).' },
virales_dom: {
  leer: ['Desafío de virales, versión familia. Grupos mezclados: chicas, chicos y papás. Acá nadie se salva 😅.',
    'A cada grupo le mando por privado el video del viral que tiene que recrear: ¡es secreto hasta que lo presenten!',
    'Tienen unos minutos para ensayarlo y después lo actúan delante de todos.',
    'Selva y yo somos el jurado y ponemos una nota del 1 al 10. Gana el grupo que más nos haga reír: vale exagerar, disfrazarse y hacer el ridículo.',
    'Las chicas suman a la tabla el promedio de su grupo.'],
  app: 'Armá los grupos. En cada grupo elegí el viral; si no tiene video, tocá 🔗 Pegar link. Mandáselo por privado a alguien del grupo con 📲, largá el timer de ensayo y cargá las notas.' },
clasicos: {
  leer: ['Ronda de juegos clásicos para la pijamada.',
    'Les explico cada juego antes de arrancar. En todos se pueden ganar puntos extra para la tabla.'],
  app: 'Abrí el juego que elijas y leé su explicación. Usá el generador para la mímica, ¿Quién soy? y el Stop, y sumá los puntos con + y −.' },
espuma: {
  leer: ['¡Llegó la guerra de espuma! Juegan todos: chicas contra chicos y papás, 6 tarritos por bando.',
    'Reglas de oro: nada a la cara ni a los ojos, y nadie tira cerca de la comida ni de la parrilla.',
    'Primero, la ganadora de la tabla general tiene 5 segundos de ventaja: nadie le puede tirar.',
    'Después, la cumpleañera elige a quién atacar primero.',
    'Y cuando diga "¡Ya!", tienen 1 minuto de todos contra todos.',
    'Antes de meterse a la pileta, se enjuagan con la manguera.'],
  app: 'Usá los timers de abajo: 5 s de ventaja, 10 s para el blanco móvil (los papás cruzan el patio y las chicas los manchan) y 1 min libre.',
  need: 'Los 12 tarritos, toallas y la manguera a mano.' }
};
const GAMES = {
conoce: { n: '¿Cuánto conocés a Luisana?', s: 'Conoce', e: '💖', help: 'Le hacés la pregunta a la que le toca (o a todas). Luisana responde con 👍 o 👎. Correcta: +1. Incorrecta: −1.' },
circuito: { n: 'Circuito de coordinación', s: 'Circuito', e: '🏃', help: 'Postas por parejas: sale una, hace todas las estaciones, vuelve y sale la compañera. Tocá "Largar" al arrancar y "Llegó" al terminar. Cada falta suma 5 s. El del sábado (chicas) suma a la tabla: 1.º 5, 2.º 3, 3.º 2, 4.º 1. El del domingo (con chicos y papás) es para divertirse y tiene su propio ranking.' },
cancion: { n: 'Adiviná la canción', s: 'Canción', e: '🎵', help: 'Tocá ▶ y suenan 10 s. El equipo que aprieta primero el pulsador responde. ✅ suma +1 a cada integrante y pasa solo al tema siguiente. ❌ resta −1 y el otro equipo puede intentar (podés poner el estribillo).' },
quiz: { n: 'Quiz', s: 'Quiz', e: '🧠', help: 'Por turnos: cada una responde su pregunta. Acierto: +1.' },
virales: { n: 'Desafío de virales', s: 'Virales', e: '📱', help: 'Dos rondas. Sábado a la noche: grupos de chicas con bailes virales de su edad. Domingo: grupos mezclados con chicos y papás, con virales para hacer el ridículo. Cada grupo recibe la consigna y el video por WhatsApp, ensaya unos minutos y lo presenta. Selva y Maxi ponen nota del 1 al 10. Las chicas suman a la tabla el promedio de su grupo en cada ronda.' },
clasicos: { n: 'Ronda de clásicos', s: 'Clásicos', e: '🎲', help: 'Elegí un juego de la lista y sumá o restá puntos a mano.' }
};
const DAYS = [
['☀️ Sábado · mediodía', [['conoce', 'Para romper el hielo después de las empanadas']]],
['🏊 Sábado · tarde', [['circuito@sab', 'Equipos de chicas, con cronómetro']]],
['🌙 Sábado · noche', [['cancion', 'Por equipos, con el pulsador'], ['quiz', 'Preguntas rápidas, por turnos'], ['virales@sab', 'Ronda de chicas: bailes virales'], ['clasicos', 'Para la pijamada']]],
['🍖 Domingo', [['virales@dom', 'Ronda con papás · jurado: Selva y Maxi'], ['circuito@dom', 'Equipos con chicos y papás'], ['espuma', '12 tarritos, juegan todos'], ['lb', 'Premiación final 🏆']]]
];
const SCORED = ['conoce', 'circuito', 'cancion', 'quiz', 'virales', 'clasicos'];

/* ================== ESTADO ================== */
function ytId(s) { s = (s || '').trim(); const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(s) ? s : ''); }
function parseList(g, t) {
  return t.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split('|').map(x => x.trim());
    if (g === 'cancion') { const st = Number(p[2]) || 0; return { q: p[0], id: ytId(p[1]), start: st, chorus: p[3] !== undefined && p[3] !== '' ? Number(p[3]) || 0 : st + 30 }; }
    return p.length > 1 ? { q: p[0], a: p.slice(1).join(' | ') } : { q: p[0] };
  });
}
function listText(g, arr) { return arr.map(x => g === 'cancion' ? [x.q, x.id, x.start, x.chorus].join(' | ') : (x.a ? x.q + ' | ' + x.a : x.q)).join('\n'); }
function fresh() {
  const lists = {}; for (const g in DEF) lists[g] = parseList(g, DEF[g]);
  return { players: PLAYERS.slice(), guests: GUESTS.slice(), teams: [], lists, idx: { conoce: 0, quiz: 0, cancion: 0 }, marks: { conoce: {}, quiz: {}, cancion: {} }, cmode: 'sab', pairs: { sab: [], dom: [] }, race: { sab: {}, dom: {} }, vmode: 'sab', vt: { sab: [], dom: [] }, jury: { sab: {}, dom: {} }, viral: { sab: {}, dom: {} }, cnt: { clasicos: {} } };
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.players ? s : null; } catch (e) { return null; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento: sigue en memoria */ } }
let S = load() || fresh();
const CONTENIDO = 6;
if ((S.contenido || 1) < CONTENIDO) {
  const f = fresh();
  for (const g of ['conoce', 'quiz']) if (!Object.keys(S.marks[g]).length) { S.lists[g] = f.lists[g]; S.idx[g] = 0; }
  if (!Object.keys(S.race.sab).length && !Object.keys(S.race.dom).length) S.lists.circuito = f.lists.circuito;
  if (!Object.keys(S.jury.sab).length) { S.lists.viralesSab = f.lists.viralesSab; S.vt.sab.forEach((_, k) => { if (S.viral.sab[k] >= f.lists.viralesSab.length) S.viral.sab[k] = 0; }); }
  if (!Object.keys(S.jury.dom).length) { S.lists.virales = f.lists.virales; S.vt.dom.forEach((_, k) => { if (S.viral.dom[k] >= f.lists.virales.length) S.viral.dom[k] = 0; }); }
  S.sent = {};
  S.contenido = CONTENIDO; save();
}
let view = 'home', reveal = false, word = '', T = null, sw = null;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(m) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 1800); }
const teamName = k => TEAM[k].n;
const dot = k => `<span class="dot" style="color:${TEAM[k].c}"></span>`;

/* ================== PUNTAJES ================== */
function zero() { const r = {}; S.players.forEach(p => r[p] = 0); return r; }
function add(r, who, v) { (who || []).forEach(p => { if (p in r) r[p] += v; }); }
function raceRank(m) { const R = S.race[m]; return Object.keys(R).filter(k => R[k].ms != null).sort((a, b) => raceTotal(m, a) - raceTotal(m, b)); }
function raceTotal(m, k) { const x = S.race[m][k]; return x.ms + (x.pen || 0) * 5000; }
const VL = m => S.lists[m === 'sab' ? 'viralesSab' : 'virales'];
function juryPts(m, k) { const j = S.jury[m][k] || {}; const a = [j.s, j.m].filter(x => x !== undefined && x !== '').map(Number); return a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0; }
function gameScores(g) {
  const r = zero();
  if (g === 'conoce' || g === 'quiz') { const no = g === 'conoce' ? -1 : 0; for (const i in S.marks[g]) for (const p in S.marks[g][i]) if (p in r) r[p] += S.marks[g][i][p] === 'ok' ? 1 : no; }
  else if (g === 'cancion') { for (const i in S.marks.cancion) for (const k in S.marks.cancion[i]) { const m = S.marks.cancion[i][k]; add(r, m.who, m.r === 'ok' ? 1 : -1); } }
  else if (g === 'circuito') raceRank('sab').forEach((k, pos) => add(r, S.race.sab[k].who, [5, 3, 2, 1][pos] || 0));
  else if (g === 'virales') { for (const m of ['sab', 'dom']) for (const k in S.jury[m]) { const j = S.jury[m][k]; if (j.s && j.m) add(r, j.who, juryPts(m, k)); } }
  else if (S.cnt[g]) { for (const p in S.cnt[g]) if (p in r) r[p] += S.cnt[g][p]; }
  for (const p in r) r[p] = Math.round(r[p] * 10) / 10;
  return r;
}
function totals() { const all = {}; SCORED.forEach(g => all[g] = gameScores(g)); const t = {}; S.players.forEach(p => t[p] = Math.round(SCORED.reduce((s, g) => s + all[g][p], 0) * 10) / 10); return { all, t }; }
const medal = i => ['🥇', '🥈', '🥉'][i] || (i + 1) + '.';
const ranking = sc => S.players.slice().sort((a, b) => sc[b] - sc[a]);
const posOf = (sc, p) => 1 + S.players.filter(q => sc[q] > sc[p]).length;

/* ================== COMPARTIR ================== */
function shareText(text) { if (navigator.share) navigator.share({ text }).catch(() => {}); else location.href = 'https://wa.me/?text=' + encodeURIComponent(text); }
function copyText(text) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast('Copiado ✔')).catch(() => prompt('Copiá el texto:', text)); }

const fmtN = n => String(n).replace('.', ',');
const yJoin = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a.join('');
function gameText(g) {
  const sc = gameScores(g);
  return `Así terminó "${GAMES[g].n}" ${GAMES[g].e}\n\n` + ranking(sc).map(p => `${sc[p] > 0 ? medal(posOf(sc, p) - 1) : '▫️'} ${p}: ${fmtN(sc[p])}`).join('\n') + `\n\n¡Bien ahí, chicas! 👏`;
}
function lbText() {
  const { all, t } = totals();
  return `Así va la competencia del cumple de Luisana 🎂🔥\n\n` +
    ranking(t).map(p => { const d = SCORED.filter(g => all[g][p]).map(g => `${GAMES[g].e} ${fmtN(all[g][p])}`).join('  '); return `${t[p] > 0 ? medal(posOf(t, p) - 1) : '▫️'} *${p}*: ${fmtN(t[p])}${d ? '\n      ' + d : ''}`; }).join('\n\n') +
    `\n\n¡Todavía queda mucho por jugar! 💪`;
}
function playerText(p) {
  const { all, t } = totals(), pos = posOf(t, p), H = history(p);
  let s = `${p}, así sumaste tus ${fmtN(t[p])} puntos 👇 (vas ${pos}.ª)\n`;
  SCORED.forEach(g => { if (!H[g].length) return; s += `\n${GAMES[g].e} *${GAMES[g].n}*: ${fmtN(all[g][p])}\n` + H[g].map(x => `   ${fmtN(sg(x.v))}  ${x.txt}`).join('\n') + '\n'; });
  return s;
}
function raceText(m) {
  const rank = raceRank(m);
  return `Así quedó el circuito ${m === 'sab' ? 'de las chicas' : 'del domingo'} 🏃\n\n` + rank.map(k => `${medal(rank.filter(o => raceTotal(m, o) < raceTotal(m, k)).length)} ${yJoin(S.pairs[m][k])}: ${fmtMs(raceTotal(m, k)).replace('.', ',')}`).join('\n') + (m === 'dom' ? `\n\n¡Grandes los papás! 😅` : `\n\n¡Bien ahí, chicas! 👏`);
}

/* ================== TIMER ================== */
let ac;
function beep(f, d) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.35, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.start(); o.stop(ac.currentTime + d); } catch (e) { /* sin audio */ } }
const fmt = s => s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : String(s);
function startTimer(secs, label, onEnd) {
  stopTimer(true);
  const t0 = Date.now(); T = { secs, left: secs, label, done: false, onEnd, last: secs };
  if (!onEnd) beep(520, .15);
  paint();
  T.iv = setInterval(() => {
    const left = Math.max(0, secs - Math.floor((Date.now() - t0) / 1000));
    if (left !== T.last && left > 0 && left <= 3 && !onEnd) beep(660, .12);
    T.left = T.last = left;
    if (left <= 0) { clearInterval(T.iv); T.done = true; if (onEnd) onEnd(); beep(990, .6); if (navigator.vibrate) navigator.vibrate([300, 100, 300]); }
    paint();
  }, 200);
}
function stopTimer(silent) { if (T) { clearInterval(T.iv); if (T.onEnd && !T.done) T.onEnd(); } T = null; if (!silent) paint(); }
function paint() { const e = $('tnum'); if (!e) return; e.textContent = !T ? '–' : T.done ? '⏰ ¡Tiempo!' : fmt(T.left); e.style.fontSize = T && T.done ? '42px' : ''; $('tlab').textContent = T ? T.label : ''; }
const timerBox = btns => `<div class="card timer"><div class="tnum" id="tnum">–</div><div class="tlab" id="tlab"></div><div class="row mt">${btns}<button class="btn ghost" data-a="stop" style="flex:0 0 60px">■</button></div></div>`;

/* ================== YOUTUBE ================== */
let P = null, ytReady = false, ytLoading = false, ytMsg = '', prep = { id: null, ready: false }, ytMode = 'idle';
const ytErr = {};
const curSong = () => S.lists.cancion[S.idx.cancion];
function setYT(m) { ytMsg = m; const e = $('ytst'); if (e) e.textContent = m; }
function ensureYT() {
  if (ytLoading) return; ytLoading = true; setYT('⏳ Conectando con YouTube…');
  window.onYouTubeIframeAPIReady = () => {
    P = new YT.Player('yt', { width: '100%', height: '100%', playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0, fs: 0, iv_load_policy: 3 },
      events: { onReady: () => { ytReady = true; preload(); }, onStateChange: onYTState, onError: onYTErr } });
  };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => { ytLoading = false; setYT('📵 Sin conexión con YouTube: usá el timer y poné el tema desde YT Music.'); };
  document.head.appendChild(s);
}
function preload() {
  const s = curSong(); if (!ytReady || !s) return;
  if (!s.id) { setYT('Este tema no tiene video: usá el timer y YT Music.'); return; }
  if (ytErr[s.id]) { onYTErr({ data: ytErr[s.id] }); return; }
  if (prep.id === s.id && prep.ready) { setYT('✅ Listo para sonar'); return; }
  prep = { id: s.id, ready: false }; ytMode = 'preload';
  P.mute(); P.loadVideoById({ videoId: s.id, startSeconds: s.start }); setYT('⏳ Cargando el tema…');
}
function onYTState(e) {
  if (ytMode === 'preload' && e.data === YT.PlayerState.PLAYING) { P.pauseVideo(); P.seekTo(curSong().start, true); prep.ready = true; ytMode = 'idle'; setYT('✅ Listo para sonar'); }
}
function onYTErr(e) {
  const s = curSong(); if (s && s.id) ytErr[s.id] = e.data; ytMode = 'idle';
  setYT(e.data === 101 || e.data === 150 || e.data === 153 ? '🚫 YouTube no deja reproducir este video acá. Cambiá el link en ✏️ o usá YT Music.' : '⚠️ No se pudo cargar el tema. Probá de nuevo o usá YT Music.');
}
function playFrom(sec, dur, label) {
  const s = curSong();
  if (!ytReady || !s || !s.id || ytErr[s.id]) { startTimer(dur, label); return; }
  ytMode = 'play'; P.unMute(); P.setVolume(100); P.seekTo(sec, true); P.playVideo();
  startTimer(dur, label, () => { if (P) P.pauseVideo(); ytMode = 'idle'; });
}

/* ================== HISTORIAL ================== */
const sg = v => (v > 0 ? '+' : '') + v;
function history(p) {
  const H = {}; SCORED.forEach(g => H[g] = []);
  const put = (g, txt, v) => H[g].push({ txt, v: Math.round(v * 10) / 10 });
  for (const g of ['conoce', 'quiz']) {
    Object.keys(S.marks[g]).map(Number).sort((a, b) => a - b).forEach(i => {
      const r = S.marks[g][i][p]; if (!r) return; const it = S.lists[g][i];
      put(g, `${r === 'ok' ? (g === 'conoce' ? '👍' : '✅') : (g === 'conoce' ? '👎' : '❌')} ${it ? it.q : 'Pregunta ' + (i + 1)}`, r === 'ok' ? 1 : (g === 'conoce' ? -1 : 0));
    });
  }
  Object.keys(S.marks.cancion).map(Number).sort((a, b) => a - b).forEach(i => {
    for (const k in S.marks.cancion[i]) { const m = S.marks.cancion[i][k]; if (!m.who.includes(p)) continue; const it = S.lists.cancion[i];
      put('cancion', `${m.r === 'ok' ? '✅ Adivinó' : '❌ Erró'} "${it ? it.q : 'Tema ' + (i + 1)}" (equipo ${teamName(k)})`, m.r === 'ok' ? 1 : -1); }
  });
  raceRank('sab').forEach((k, pos) => { const x = S.race.sab[k]; if (!x.who.includes(p)) return;
    put('circuito', `${medal(pos)} ${pos + 1}.º puesto con ${x.who.filter(y => y !== p).join(' y ') || 'su pareja'} (${fmtMs(raceTotal('sab', k))}${x.pen ? ', ' + x.pen + ' falta' + (x.pen > 1 ? 's' : '') : ''})`, [5, 3, 2, 1][pos] || 0); });
  for (const m of ['sab', 'dom']) for (const k in S.jury[m]) { const j = S.jury[m][k]; if (!(j.who || []).includes(p) || !j.s || !j.m) continue; const v = VL(m)[S.viral[m][k]];
    put('virales', `${m === 'sab' ? 'Sábado' : 'Domingo'}: ${v ? v.q.split(':')[0] : 'viral'} · Selva ${j.s || '–'}, Maxi ${j.m || '–'}`, juryPts(m, k)); }
  const c = S.cnt.clasicos[p]; if (c) put('clasicos', 'Puntos de la ronda de clásicos', c);
  return H;
}
function vPlayer(p) {
  const { all, t } = totals(), pos = posOf(t, p) - 1, H = history(p);
  let h = `<div class="card hero"><div class="glow">${esc(p)}</div><div class="podium">${medal(pos)} ${t[p]} puntos</div><p class="muted">Va ${pos + 1}.ª de ${S.players.length}</p></div>`;
  h += `<div class="card"><h2>Por juego</h2>${SCORED.map(g => `<div class="pl"><div class="n">${GAMES[g].e} ${GAMES[g].s}</div><div class="val">${all[g][p]}</div></div>`).join('')}</div>`;
  SCORED.forEach(g => {
    if (!H[g].length) return;
    h += `<details class="card"><summary>${GAMES[g].e} ${GAMES[g].n} · ${all[g][p]} pts</summary>${H[g].map(x => `<div class="pl"><div class="n" style="font-weight:600;font-size:15px">${esc(x.txt)}</div><div class="val" style="font-size:16px">${sg(x.v)}</div></div>`).join('')}</details>`;
  });
  if (!SCORED.some(g => H[g].length)) h += `<div class="card"><p class="muted">Todavía no sumó puntos.</p></div>`;
  return h + `<div class="row"><button class="btn wa" data-a="sharePlayer" data-v="${esc(p)}">📲 Mandar su detalle</button><button class="btn ghost" data-a="go" data-v="lb">🏆 Tabla</button></div>`;
}

/* ================== VISTAS ================== */
function vHome() {
  const { t } = totals(); const top = Math.max(...S.players.map(p => t[p])); const leads = S.players.filter(p => t[p] === top);
  let h = `<div class="card hero"><div class="glow">✨ CUMPLE 14 DE LUISANA ✨</div><div class="chips">${S.players.map(p => `<button class="chip" data-a="go" data-v="p:${esc(p)}">${esc(p)} · ${t[p]}</button>`).join('')}</div>${top > 0 ? `<p class="muted" style="margin:8px 0 0">${leads.length > 1 ? 'Van ganando' : 'Va ganando'}: <b>${leads.map(esc).join(' y ')}</b> 👑</p>` : ''}</div>`;
  h += `<div class="row"><button class="btn alt" data-a="go" data-v="lb">🏆 Tabla</button></div>`;
  DAYS.forEach(([d, items]) => {
    h += `<div class="day">${d}</div>`;
    items.forEach(([gv, sub]) => { const g = gv.split('@')[0];
      const e = g === 'espuma' ? '🫧' : g === 'lb' ? '🏆' : GAMES[g].e, n = g === 'espuma' ? 'Guerra de espuma' : g === 'lb' ? 'Premiación' : GAMES[g].n;
      h += `<button class="game" data-a="go" data-v="${g === 'espuma' || g === 'lb' ? g : 'g:' + gv}"><span class="em">${e}</span><span><b>${n}</b><small>${sub}</small></span></button>`;
    });
  });
  h += `<button class="btn ghost full mt" data-a="go" data-v="ajustes">⚙️ Jugadoras y ajustes</button>`;
  return h;
}
const rulesOpen = {};
const helpBox = (key, open) => { const r = RULES[key]; if (!(key in rulesOpen)) rulesOpen[key] = !!open; return `<details class="card rules" data-k="${key}"${rulesOpen[key] ? ' open' : ''}><summary>📣 Explicar el juego</summary><ol class="read">${r.leer.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${r.need ? `<p class="muted">🧺 <b>Necesitás:</b> ${esc(r.need)}</p>` : ''}<p class="muted">📱 <b>En la app:</b> ${esc(r.app)}</p></details>`; };
const isFresh = g => !Object.keys(g === 'clasicos' ? S.cnt.clasicos : S.marks[g]).length;
const needTeams = () => `<div class="card"><p>Primero armá los equipos.</p><button class="btn full" data-a="go" data-v="teams">👥 Armar equipos</button></div>`;
const footer = (g, label) => `<div class="row"><button class="btn ghost" data-a="share" data-v="${g}">📲 Compartir</button>${label ? `<button class="btn ghost" data-a="go" data-v="edit:${g === 'virales' && S.vmode === 'sab' ? 'viralesSab' : g}">✏️ ${label}</button>` : ''}</div>`;
const navBar = (i, n) => `<div class="sticky"><button class="btn ghost" data-a="nav" data-v="-1" ${i === 0 ? 'disabled' : ''}>‹ Anterior</button><button class="btn" data-a="nav" data-v="1" ${i === n - 1 ? 'disabled' : ''}>Siguiente ›</button></div>`;

function renameEverywhere(a, b) {
  const sw2 = arr => (arr || []).map(x => x === a ? b : x);
  for (const g of ['conoce', 'quiz']) for (const i in S.marks[g]) { const m = S.marks[g][i]; if (a in m) { m[b] = m[a]; delete m[a]; } }
  for (const i in S.marks.cancion) for (const k in S.marks.cancion[i]) S.marks.cancion[i][k].who = sw2(S.marks.cancion[i][k].who);
  for (const m of ['sab', 'dom']) {
    for (const k in S.race[m]) S.race[m][k].who = sw2(S.race[m][k].who);
    for (const k in S.jury[m]) S.jury[m][k].who = sw2(S.jury[m][k].who);
  }
  if (a in S.cnt.clasicos) { S.cnt.clasicos[b] = S.cnt.clasicos[a]; delete S.cnt.clasicos[a]; }
  Object.values(SLOTS).forEach(c => c.set(c.get().map(sw2)));
}
const lastCard = (L, i, g) => i === L.length - 1 && L.length > 1 ? `<div class="card" style="border-color:var(--yellow)"><b>🏁 ¡${g === 'cancion' ? 'Último tema' : 'Última pregunta'}!</b><p class="muted">Cuando terminen, mandá los resultados al grupo.</p><button class="btn wa full" data-a="share" data-v="${g}">📲 Mandar resultados</button></div>` : '';

function vMarks(g) {
  const L = S.lists[g]; if (!L.length) return `<div class="card">No hay preguntas.</div>` + footer(g, 'Cargar preguntas');
  const i = S.idx[g] = Math.min(S.idx[g] || 0, L.length - 1), it = L[i], m = S.marks[g][i] || {}, sc = gameScores(g);
  let h = helpBox(g, isFresh(g));
  h += `<div class="card"><div class="counter"><span>Pregunta ${i + 1} de ${L.length}</span>${g === 'conoce' || g === 'quiz' ? `<span class="turn">Le toca: ${esc(S.players[i % S.players.length])}</span>` : ''}</div><div class="q">${esc(it.q)}</div>
  ${it.a ? (reveal ? `<div class="ans">✔ ${esc(it.a)}</div>` : `<button class="btn alt full mt" data-a="reveal">👀 Ver respuesta</button>`) : ''}</div>`;
  h += `<div class="card">${S.players.map(p => `<div class="pl"><div class="n">${esc(p)}<small>${sc[p]} pts</small></div><button class="mk ok ${m[p] === 'ok' ? 'on' : ''}" data-a="mark" data-v="ok" data-p="${esc(p)}">${g === 'conoce' ? '👍' : '✅'}</button><button class="mk no ${m[p] === 'no' ? 'on' : ''}" data-a="mark" data-v="no" data-p="${esc(p)}">${g === 'conoce' ? '👎' : '❌'}</button></div>`).join('')}</div>`;
  return h + lastCard(L, i, g) + footer(g, 'Editar preguntas') + navBar(i, L.length);
}

function vCancion() {
  const L = S.lists.cancion; if (!S.teams.length) return helpBox('cancion', true) + teamBuilder('cancion');
  if (!L.length) return `<div class="card">No hay temas.</div>` + footer('cancion', 'Cargar temas');
  const i = S.idx.cancion = Math.min(S.idx.cancion || 0, L.length - 1), s = L[i], m = S.marks.cancion[i] || {}, sc = gameScores('cancion');
  let h = helpBox('cancion', isFresh('cancion')) + teamBuilder('cancion') + `<div class="card"><div class="counter"><span>Tema ${i + 1} de ${L.length}</span></div>
  <div class="q">🎵 ${esc(s.q)}</div><p class="st" id="ytst">${esc(ytMsg)}</p></div>`;
  h += `<div class="card timer"><div class="tnum" id="tnum">–</div><div class="tlab" id="tlab"></div><div class="row mt"><button class="btn big" data-a="play">▶ 10 s</button><button class="btn alt big" data-a="answer">🎤 5 s</button></div><div class="row mt"><button class="btn alt" data-a="chorus">🎶 Estribillo</button><button class="btn alt" data-a="full">🔊 Que siga</button><button class="btn ghost" data-a="stop" style="flex:0 0 60px">■</button></div></div>`;
  h += `<div class="card"><h2>¿Qué equipo apretó?</h2>${S.teams.map((t, k) => `<div class="pl"><div class="n">${dot(k)}${teamName(k)}<small>${t.map(esc).join(', ')}</small></div><button class="mk ok ${m[k] && m[k].r === 'ok' ? 'on' : ''}" data-a="tmark" data-v="ok" data-p="${k}">✅</button><button class="mk no ${m[k] && m[k].r === 'no' ? 'on' : ''}" data-a="tmark" data-v="no" data-p="${k}">❌</button></div>`).join('')}</div>`;
  h += `<details class="card"><summary>🎚️ Ajustar este tema (arranca en ${s.start} s · estribillo en ${s.chorus} s)</summary><p class="muted">Poné el tema con ▶ o 🎶 y tocá cuando suene la parte justa.</p><div class="row"><button class="btn alt" data-a="setmark" data-v="start">📍 Arranque acá</button><button class="btn alt" data-a="setmark" data-v="chorus">📍 Estribillo acá</button></div><div class="row mt"><button class="btn ghost" data-a="nudge" data-v="-5">−5 s</button><button class="btn ghost" data-a="nudge" data-v="5">+5 s</button></div><p class="muted">Los botones ±5 s mueven el arranque.</p></details>`;
  h += `<div class="card"><h2>Puntos</h2>${ranking(sc).map(p => `<div class="pl"><div class="n">${esc(p)}</div><div class="val">${sc[p]}</div></div>`).join('')}</div>`;
  return h + lastCard(L, i, 'cancion') + footer('cancion', 'Editar temas') + navBar(i, L.length);
}

const COL = ['#ff2bd6', '#39ff14', '#00e5ff', '#fff200', '#ff8c00', '#b04bff', '#ff4d6d', '#00ffa3', '#ffffff', '#7cc4ff'];
const pdot = k => `<span class="dot" style="color:${COL[k % COL.length]}"></span>`;
const shuffle = a => a.slice().sort(() => Math.random() - .5);
function chunk2(a) { const out = []; for (let i = 0; i + 1 < a.length; i += 2) out.push([a[i], a[i + 1]]); return { out, left: a.length % 2 ? a[a.length - 1] : null }; }

const SLOTS = {
  cancion: { get: () => S.teams, set: v => { S.teams = v; }, mix: false, sizes: [2, 3], name: k => 'Equipo ' + TEAM[k % TEAM.length].n, col: k => TEAM[k % TEAM.length].c, busy: () => false, reset() {} },
  circ_sab: { get: () => S.pairs.sab, set: v => { S.pairs.sab = v; }, mix: false, sizes: [2, 3], name: k => 'Equipo ' + (k + 1), col: k => COL[k % COL.length], busy: () => Object.keys(S.race.sab).length, reset() { S.race.sab = {}; } },
  circ_dom: { get: () => S.pairs.dom, set: v => { S.pairs.dom = v; }, mix: true, sizes: [2, 3, 4], name: k => 'Equipo ' + (k + 1), col: k => COL[k % COL.length], busy: () => Object.keys(S.race.dom).length, reset() { S.race.dom = {}; } },
  vir_sab: { get: () => S.vt.sab, set: v => { S.vt.sab = v; if (S.sent) S.sent.sab = {}; }, mix: false, sizes: [2, 3], name: k => 'Grupo ' + (k + 1), col: k => COL[k % COL.length], busy: () => Object.keys(S.jury.sab).length, reset() { S.jury.sab = {}; assignVirales('sab'); } },
  vir_dom: { get: () => S.vt.dom, set: v => { S.vt.dom = v; if (S.sent) S.sent.dom = {}; }, mix: true, sizes: [2, 3, 4], name: k => 'Grupo ' + (k + 1), col: k => COL[k % COL.length], busy: () => Object.keys(S.jury.dom).length, reset() { S.jury.dom = {}; assignVirales('dom'); } }
};
function assignVirales(m) { const vi = shuffle([...VL(m).keys()]); S.viral[m] = {}; S.vt[m].forEach((_, k) => { S.viral[m][k] = vi[k % vi.length] ?? 0; }); }
function makeGroups(slot, size) {
  const c = SLOTS[slot], G = shuffle(S.players), H = c.mix ? shuffle(S.guests) : [];
  const n = Math.max(1, Math.round((G.length + H.length) / size)), g = [...Array(n)].map(() => []);
  G.forEach((x, i) => g[i % n].push(x)); H.forEach((x, i) => g[(i + G.length) % n].push(x));
  return g;
}
let pick = null, lastRun = null;
function teamBuilder(slot) {
  const c = SLOTS[slot], G = c.get(), key = 'tb_' + slot;
  if (!(key in rulesOpen)) rulesOpen[key] = !G.length;
  let h = `<details class="card" data-k="${key}"${rulesOpen[key] ? ' open' : ''}><summary>👥 Equipos${G.length ? ' · ' + G.map(t => t.length).join(' / ') : ' (sin armar)'}</summary>`;
  if (c.mix && !S.guests.length) h += `<p class="muted">Todavía no cargaste a los chicos y papás del domingo en ⚙️ Ajustes.</p>`;
  h += `<p class="muted">Armar al azar equipos de:</p><div class="row">${c.sizes.map(n => `<button class="btn alt" data-a="mkg" data-v="${slot}|${n}">de ${n}</button>`).join('')}</div>`;
  G.forEach((t, k) => {
    const here = pick && pick.slot === slot && !t.includes(pick.p);
    h += `<div class="pl"><div class="n"><span class="dot" style="color:${c.col(k)}"></span>${c.name(k)}<div class="chips" style="justify-content:flex-start;margin-top:6px">${t.map(p => `<button class="chip${pick && pick.slot === slot && pick.p === p ? ' sel' : ''}" data-a="pick" data-v="${slot}|${esc(p)}">${esc(p)}</button>`).join('')}</div></div>${here ? `<button class="btn alt" data-a="moveto" data-v="${slot}|${k}">⬅ Pasar acá</button>` : ''}</div>`;
  });
  if (G.length) h += `<p class="muted">✏️ Para cambiar a alguien de equipo: tocá su nombre y después "Pasar acá" en el otro equipo.</p><button class="btn wa full" data-a="shareG" data-v="${slot}">📲 Mandar equipos por WhatsApp</button><button class="btn full mt" data-a="tbdone" data-v="${slot}">▶ Listo, ¡a jugar!</button>`;
  return h + `</details>`;
}

function vCircuito() {
  const m = S.cmode, pairs = S.pairs[m], R = S.race[m], rank = raceRank(m);
  let h = helpBox('circuito_' + m, !pairs.length);
  h += `<div class="row" style="margin-bottom:12px"><button class="btn ${m === 'sab' ? '' : 'ghost'}" data-a="cmode" data-v="sab">☀️ Sábado · chicas</button><button class="btn ${m === 'dom' ? '' : 'ghost'}" data-a="cmode" data-v="dom">🍖 Domingo · todos</button></div>`;
  h += `<details class="card"><summary>📍 Estaciones</summary>${S.lists.circuito.map((x, i) => `<p>${i + 1}. ${esc(x.q)}${x.a ? ` <a href="${esc(x.a)}" target="_blank" rel="noopener" style="color:var(--cyan);font-weight:700">🎬 Ver cómo es</a>` : ''}</p>`).join('')}<div class="row"><button class="btn wa" data-a="shareStations">📲 Mandar estaciones</button><button class="btn ghost" data-a="go" data-v="edit:circuito">✏️ Cambiar</button></div></details>`;
  h += `<div class="card timer"><div class="tnum" id="swn">${sw ? '' : lastRun && lastRun.m === m ? fmtMs(lastRun.ms) : '0:00.0'}</div><div class="tlab">${sw ? 'Corre: Equipo ' + (sw.k + 1) + (sw.m !== m ? ' (' + (sw.m === 'sab' ? 'sábado' : 'domingo') + ')' : '') : lastRun && lastRun.m === m ? '🏁 Llegó el equipo ' + (lastRun.k + 1) : 'Cronómetro'}</div></div>`;
  h += teamBuilder('circ_' + m);
  if (!pairs.length) return h;
  h += `<div class="card"><h2>Cronometrar</h2>${pairs.map((t, k) => { const x = R[k] || {}; const run = sw && sw.m === m && sw.k === k; const pos = rank.indexOf(String(k));
    const info = x.ms != null ? fmtMs(raceTotal(m, k)) + (x.pen ? ` (${x.pen} falta${x.pen > 1 ? 's' : ''})` : '') + (pos >= 0 ? ` · ${medal(pos)}${m === 'sab' ? ' +' + ([5, 3, 2, 1][pos] || 0) : ''}` : '') : (x.pen ? x.pen + ' falta(s)' : '');
    return `<div class="pl"><div class="n">${pdot(k)}${t.map(esc).join(' + ')}<small>${info || 'Equipo ' + (k + 1)}</small></div>
    ${run ? `<button class="btn" data-a="swstop">■ Llegó</button>` : x.ms != null ? `<button class="btn ghost" disabled>✔ Llegó</button>` : `<button class="btn alt" data-a="swgo" data-v="${k}" ${sw ? 'disabled' : ''}>▶ Largar</button>`}<button class="mk sm" data-a="pen" data-v="${k}" title="Falta +5 s">+5</button><button class="mk sm" data-a="raceclr" data-v="${k}" title="Borrar tiempo">↺</button></div>`; }).join('')}</div>`;
  h += `<div class="row"><button class="btn ghost" data-a="shareRace">📲 Compartir</button></div>`;
  return h;
}
const fmtMs = ms => { const s = ms / 1000; return Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0'); };
function swTick() { const e = $('swn'); if (e && sw) e.textContent = fmtMs(Date.now() - sw.t0); }

function vVirales() {
  const m = S.vmode, V = VL(m), G = S.vt[m];
  let h = helpBox('virales_' + m, !G.length);
  h += `<div class="row" style="margin-bottom:12px"><button class="btn ${m === 'sab' ? '' : 'ghost'}" data-a="vmode" data-v="sab">✨ Sábado · chicas</button><button class="btn ${m === 'dom' ? '' : 'ghost'}" data-a="vmode" data-v="dom">🍖 Domingo · papás</button></div>`;
  h += teamBuilder('vir_' + m);
  if (!G.length) return h + footer('virales', 'Editar virales de esta ronda');
  h += timerBox(`<button class="btn" data-a="timer" data-v="300" data-l="Ensayando… ⏳">5 min</button><button class="btn" data-a="timer" data-v="600" data-l="Ensayando… ⏳">10 min</button>`);
  G.forEach((t, k) => {
    const j = S.jury[m][k] || {};
    const nums = key => `<div class="nums">${[...Array(10)].map((_, n) => `<button class="num${String(j[key]) === String(n + 1) ? ' on' : ''}" data-a="nota" data-v="${k}|${key}|${n + 1}">${n + 1}</button>`).join('')}</div>`;
    h += `<div class="card team" style="border-left-color:${COL[k]}"><h2>${pdot(k)}Grupo ${k + 1}</h2><p>${t.map(p => S.players.includes(p) ? `<b>${esc(p)}</b>` : esc(p)).join(' · ')}</p>
    <select data-c="viral" data-t="${k}" style="width:100%">${V.map((v, x) => `<option value="${x}" ${S.viral[m][k] === x ? 'selected' : ''}>${v.a ? '🎬 ' : ''}${esc(v.q)}</option>`).join('')}</select>
    ${(() => { const v = V[S.viral[m][k]]; return v && v.a ? `<div class="row mt"><a class="btn ghost" href="${esc(v.a)}" target="_blank" rel="noopener">🎬 Ver video</a><button class="btn ghost" data-a="setlink" data-v="${k}">🔗 Cambiar link</button></div>` : `<p class="muted mt">⚠️ Este viral todavía no tiene video.</p><button class="btn alt full" data-a="setlink" data-v="${k}">🔗 Pegar link del video</button>`; })()}
    ${(S.sent && S.sent[m] && S.sent[m][k]) ? `<p class="muted mt" style="color:var(--lime)">✔ Ya se lo mandaste</p><button class="btn ghost full" data-a="shareTeam" data-v="${k}">📲 Mandar de nuevo</button>` : `<button class="btn wa full mt" data-a="shareTeam" data-v="${k}">📲 Mandarle el video solo a este grupo</button>`}
    <div class="jury"><b>⭐ Nota de Selva</b>${nums('s')}<b>⭐ Nota de Maxi</b>${nums('m')}<div class="prom">${j.s && j.m ? `Promedio: <b>${juryPts(m, k)}</b> · +${juryPts(m, k)} a cada chica` : j.s || j.m ? 'Falta la otra nota (todavía no suma)' : 'Todavía sin notas'}</div></div></div>`;
  });
  const conNota = G.map((_, k) => k).filter(k => S.jury[m][k] && S.jury[m][k].s && S.jury[m][k].m).sort((a, b) => juryPts(m, b) - juryPts(m, a));
  if (conNota.length) h += `<div class="card"><h2>🏆 Resultados de la ronda</h2>${conNota.map(k => `<div class="pl"><div class="n">${medal(1 + conNota.filter(o => juryPts(m, o) > juryPts(m, k)).length - 1)} Grupo ${k + 1}<small>${G[k].map(esc).join(', ')}</small></div><div class="val">${juryPts(m, k)}</div></div>`).join('')}<button class="btn wa full mt" data-a="shareVir">📲 Mandar resultados</button></div>`;
  return h + footer('virales', 'Editar virales de esta ronda');
}

function vCounter(g) {
  const sc = gameScores(g); let h = helpBox(g, isFresh(g));
  h += `<div class="card"><h2>🎲 Juegos para elegir</h2>${CLASSICS.map(c => `<details><summary>${c[0]}</summary><p class="readp">${esc(c[1])}</p></details>`).join('')}</div>`;
  h += `<div class="card"><h2>🃏 Generador</h2><div class="word">${esc(word || 'Tocá un botón')}</div><div class="row"><button class="btn alt" data-a="word" data-v="w">🙊 Personaje</button><button class="btn alt" data-a="word" data-v="l">🔤 Letra</button></div></div>`;
  h += `<div class="card"><h2>Puntos</h2>${S.players.map(p => `<div class="pl"><div class="n">${esc(p)}</div><button class="mk sm" data-a="cnt" data-v="-1" data-p="${esc(p)}">−</button><div class="val">${sc[p]}</div><button class="mk sm" data-a="cnt" data-v="1" data-p="${esc(p)}">+</button></div>`).join('')}</div>`;
  return h + footer(g, '');
}

function vTeams() {
  let h = `<div class="card"><h2>👥 Equipos de chicas al azar</h2><p class="muted">Para la canción (y los clásicos si querés). El circuito usa parejas y los virales, grupos con papás. Si los rearmás, los puntos ya ganados quedan para quien los ganó.</p><div class="row">${[2, 3, 4].filter(n => n <= S.players.length).map(n => `<button class="btn alt" data-a="mkteams" data-v="${n}">${n} equipos</button>`).join('')}</div></div>`;
  S.teams.forEach((t, k) => { h += `<div class="card team" style="border-left-color:${TEAM[k].c}"><h2>${dot(k)}Equipo ${teamName(k)}</h2>${t.map(esc).join(' · ')}</div>`; });
  if (S.teams.length) h += `<button class="btn wa full" data-a="shareTeams">📲 Mandar equipos por WhatsApp</button>`;
  return h;
}

function vLb() {
  const { all, t } = totals(), r = ranking(t);
  let h = `<details class="card rules"><summary>📣 Para la premiación</summary><ol class="read"><li>Anunciá del último puesto al primero, despacito, para darle suspenso.</li><li>Antes del podio: "Y ahora… ¡las tres mejores del cumple!"</li><li>Al final, mandá la tabla al grupo con el botón de WhatsApp.</li></ol></details><div class="card hero"><div class="glow" style="font-size:20px">🏆 TABLA GENERAL</div>${r.filter(p => posOf(t, p) <= 3 && t[p] > 0).map(p => `<div class="podium">${medal(posOf(t, p) - 1)} ${esc(p)} · ${t[p]}</div>`).join('')}</div>`;
  h += `<div class="card" style="overflow-x:auto"><table><tr><th>#</th>${SCORED.map(g => `<th>${GAMES[g].e}</th>`).join('')}<th>Total</th></tr>${r.map((p, i) => `<tr><td><button class="lnk" data-a="go" data-v="p:${esc(p)}">${posOf(t, p)}. ${esc(p)} ›</button></td>${SCORED.map(g => `<td>${all[g][p]}</td>`).join('')}<td class="tot">${t[p]}</td></tr>`).join('')}</table><p class="muted">${SCORED.map(g => GAMES[g].e + ' ' + GAMES[g].s).join(' · ')}</p><p class="muted">👆 Tocá un nombre para ver en qué sumó cada punto.</p></div>`;
  return h + `<div class="row"><button class="btn wa" data-a="shareLb">📲 WhatsApp</button><button class="btn ghost" data-a="copyLb">📋 Copiar</button></div>`;
}

function vEspuma() {
  return helpBox('espuma', true) + timerBox(`<button class="btn" data-a="timer" data-v="5" data-l="🏆 Ventaja de la ganadora">5 s</button><button class="btn" data-a="timer" data-v="10" data-l="🎯 Blanco móvil">10 s</button><button class="btn" data-a="timer" data-v="60" data-l="🫧 ¡Todos contra todos!">1 min</button>`) +
    `<button class="btn ghost full" data-a="go" data-v="lb">🏆 Ver quién va primera</button>`;
}

function vAjustes() {
  return `<div class="card"><h2>👯 Chicas (suman a la tabla)</h2><textarea id="pl" style="min-height:200px">${esc(S.players.join('\n'))}</textarea></div>
<div class="card"><h2>👨‍👩‍👧 Invitados del domingo</h2><p class="muted">Chicos y papás, uno por línea. Juegan el circuito del domingo y los virales, pero no suman a la tabla.</p><textarea id="gu" style="min-height:200px">${esc(S.guests.join('\n'))}</textarea></div>
<button class="btn full" data-a="savePlayers">Guardar</button>
<div class="card mt"><h2>🧹 Reiniciar</h2><p class="muted">"Borrar puntajes" deja preguntas, temas, equipos y nombres como están.</p><div class="row"><button class="btn ghost" data-a="resetScores">Borrar puntajes</button><button class="btn ghost" data-a="resetAll">Todo a cero</button></div></div>
<p class="muted">Si corregís un nombre, sus puntos pasan al nombre nuevo. Todo queda guardado en este celular y anda sin internet. Solo YouTube y WhatsApp necesitan señal.<br>Versión 28</p>`;
}

function vEdit(g) {
  const hint = { quiz: 'Formato: <b>pregunta | respuesta</b>', virales: 'Ronda del domingo (con papás). Formato: <b>consigna | link del video de ejemplo</b> (el link es opcional)', circuito: 'Formato: <b>estación | link del video que muestra cómo es</b> (el link es opcional)', viralesSab: 'Ronda del sábado (chicas). Formato: <b>consigna | link del video de ejemplo</b> (el link es opcional)', cancion: 'Formato: <b>Título | link o ID de YouTube | arranque (s) | estribillo (s)</b>' }[g] || 'Una por línea.';
  return `<div class="card"><h2>✏️ Editar</h2><p class="muted">${hint}</p><textarea id="ed">${esc(listText(g, S.lists[g]))}</textarea><button class="btn full mt" data-a="saveList" data-v="${g}">Guardar</button></div>`;
}

const TITLES = { home: '✨ Cumple de Luisana', lb: '🏆 Tabla general', espuma: '🫧 Espuma', ajustes: '⚙️ Ajustes', teams: '👥 Equipos' };
function render() {
  let h, t;
  if (view.startsWith('g:')) {
    const g = view.slice(2); t = GAMES[g].e + ' ' + GAMES[g].n;
    h = g === 'cancion' ? vCancion() : g === 'circuito' ? vCircuito() : g === 'virales' ? vVirales() : g === 'clasicos' ? vCounter(g) : vMarks(g);
  } else if (view.startsWith('p:')) { t = '📊 Puntos'; h = vPlayer(view.slice(2)); }
  else if (view.startsWith('edit:')) { t = '✏️ Editar'; h = vEdit(view.slice(5)); }
  else { t = TITLES[view]; h = { home: vHome, lb: vLb, espuma: vEspuma, ajustes: vAjustes, teams: vTeams }[view](); }
  $('title').textContent = t; $('app').innerHTML = h; $('back').classList.toggle('hidden', view === 'home');
  $('back').dataset.v = view.startsWith('p:') ? 'lb' : view.startsWith('edit:') ? (view === 'edit:viralesSab' ? 'g:virales' : 'g:' + view.slice(5)) : 'home';
  const inSong = view === 'g:cancion' && S.teams.length && S.lists.cancion.length;
  $('ytwrap').style.display = inSong ? 'block' : 'none';
  if (inSong) { ensureYT(); if (ytReady) preload(); }
  paint(); swTick();
}

/* ================== ACCIONES ================== */
function go(v) {
  const at = v.indexOf('@'); if (at > 0) { if (v.startsWith('g:virales')) S.vmode = v.slice(at + 1); else S.cmode = v.slice(at + 1); v = v.slice(0, at); save(); }
  if (v !== view) { stopTimer(true); if (P && ytReady && ytMode === 'play') P.pauseVideo(); }
  view = v; reveal = false; render(); scrollTo(0, 0);
}
const cur = () => view.slice(2);
const A = {
  go,
  reveal() { reveal = true; render(); },
  mark(v, p) { const g = cur(), i = S.idx[g]; const m = S.marks[g][i] || (S.marks[g][i] = {}); if (m[p] === v) delete m[p]; else m[p] = v; save(); render(); },
  tmark(v, k) {
    const i = S.idx.cancion; const m = S.marks.cancion[i] || (S.marks.cancion[i] = {});
    if (m[k] && m[k].r === v) { delete m[k]; save(); render(); return; }
    if (v === 'ok') for (const o in m) if (o !== String(k) && m[o].r === 'ok') delete m[o];
    m[k] = { r: v, who: S.teams[k].slice() }; save();
    if (v === 'ok') { stopTimer(true); if (P && ytReady && ytMode === 'play') P.pauseVideo(); toast(`+1 equipo ${teamName(k)} 🎉 ¿Que siga sonando?`); render(); }
    else { toast(`−1 equipo ${teamName(k)}`); render(); }
  },
  nav(v) { const g = cur(); for (const k in rulesOpen) rulesOpen[k] = false; S.idx[g] = Math.max(0, Math.min(S.lists[g].length - 1, S.idx[g] + Number(v))); reveal = false; stopTimer(true); if (P && ytReady && ytMode === 'play') { P.pauseVideo(); ytMode = 'idle'; } save(); render(); scrollTo(0, 0); },
  play() { playFrom(curSong().start, 10, '🎶 ¡Escuchen!'); },
  answer() { if (P && ytReady && ytMode === 'play') { P.pauseVideo(); ytMode = 'idle'; } startTimer(5, '🎤 ¡5 segundos para responder!'); },
  chorus() { playFrom(curSong().chorus, 15, '🎶 Estribillo'); },
  full() {
    const s = curSong();
    if (!ytReady || !s || !s.id || ytErr[s.id]) { toast('Poné el tema desde YT Music'); return; }
    stopTimer(true); ytMode = 'play'; P.unMute(); P.setVolume(100); P.seekTo(s.chorus, true); P.playVideo();
    const e = $('tnum'); if (e) { e.textContent = '🔊'; e.style.fontSize = ''; $('tlab').textContent = '¡A cantar! Tocá ■ para cortar'; }
  },
  setmark(v) { if (!ytReady) { toast('YouTube no está conectado'); return; } const s = curSong(); s[v] = Math.max(0, Math.round(P.getCurrentTime()) - 1); if (v === 'start') prep.id = null; save(); toast('Guardado en ' + s[v] + ' s'); render(); },
  nudge(v) { const s = curSong(); s.start = Math.max(0, s.start + Number(v)); prep.id = null; save(); toast('Arranca en ' + s.start + ' s'); render(); },
  timer(v, p, b) { startTimer(Number(v), b.dataset.l); },
  stop() { stopTimer(); if (P && ytReady && ytMode === 'play') { P.pauseVideo(); ytMode = 'idle'; } },
  share(g) { shareText(g === 'circuito' ? raceText(S.cmode) : gameText(g)); },
  shareRace() { shareText(raceText(S.cmode)); },
  shareTeams() { shareText('Así quedaron los equipos 👇\n\n' + S.teams.map((t, k) => `${['🩷', '💚', '💙', '💛'][k]} ${teamName(k)}: ${yJoin(t)}`).join('\n')); },
  shareStations() { shareText('Estas son las estaciones del circuito 🏃 Miren los videos así saben cómo es cada una:\n\n' + S.lists.circuito.map((x, i) => `${i + 1}. ${x.q}${x.a ? '\n   🎬 ' + x.a : ''}`).join('\n\n')); },
  shareG(slot) { const c = SLOTS[slot]; shareText('Así quedaron los equipos 👇\n\n' + c.get().map((t, k) => `${c.name(k)}: ${yJoin(t)}`).join('\n')); },
  shareTeam(k) {
    const m = S.vmode, v = VL(m)[S.viral[m][k]];
    if (!v) return;
    if (!v.a && !confirm('Este viral no tiene video. ¿Mandar solo la consigna?')) return;
    S.sent = S.sent || {}; S.sent[m] = S.sent[m] || {}; S.sent[m][k] = true; save(); render();
    shareText(`¡${yJoin(S.vt[m][k])}! Les tocó este viral 👇\n${v.a ? v.a + '\n' : ''}👉 ${v.q}\n\nTienen 10 minutos para ensayar y después lo presentan. Selva y yo somos el jurado 😎`);
  },
  shareVir() {
    const m = S.vmode, G = S.vt[m], ks = G.map((_, k) => k).filter(k => S.jury[m][k] && S.jury[m][k].s && S.jury[m][k].m).sort((a, b) => juryPts(m, b) - juryPts(m, a));
    shareText(`¡Ya están las notas de los virales! 🎬\n\n` + ks.map(k => `${medal(ks.filter(o => juryPts(m, o) > juryPts(m, k)).length)} ${yJoin(G[k])}: ${fmtN(juryPts(m, k))} (Selva les puso ${S.jury[m][k].s} y yo ${S.jury[m][k].m})`).join('\n') + `\n\n¡Muy bien todos! 👏`);
  },
  shareLb() { shareText(lbText()); },
  copyLb() { copyText(lbText()); },
  sharePlayer(p) { shareText(playerText(p)); },
  mkteams(n) { n = Number(n); const p = shuffle(S.players); S.teams = [...Array(n)].map(() => []); p.forEach((x, i) => S.teams[i % n].push(x)); save(); render(); },
  cmode(v) { S.cmode = v; save(); render(); },
  vmode(v) { S.vmode = v; save(); render(); },
  mkg(v) {
    const [slot, n] = v.split('|'), c = SLOTS[slot];
    if (c.busy() && !confirm('Se borran los tiempos o notas ya cargados de este juego. ¿Rearmar los equipos?')) return;
    pick = null; c.set(makeGroups(slot, Number(n))); c.reset(); rulesOpen['tb_' + slot] = true; save(); render();
  },
  tbdone(slot) { pick = null; for (const k in rulesOpen) rulesOpen[k] = false; render(); scrollTo(0, 0); },
  pick(v) { const i = v.indexOf('|'), slot = v.slice(0, i), p = v.slice(i + 1); pick = pick && pick.slot === slot && pick.p === p ? null : { slot, p }; render(); },
  moveto(v) {
    const [slot, k] = v.split('|'), c = SLOTS[slot], G = c.get(), from = G.find(t => t.includes(pick.p));
    if (from.length === 1) { toast('Ese equipo quedaría vacío'); return; }
    from.splice(from.indexOf(pick.p), 1); G[Number(k)].push(pick.p); toast(pick.p + ' pasó a ' + c.name(Number(k))); pick = null; save(); render();
  },
  mkpairs() {
    const m = S.cmode; if (sw && sw.m === m) return;
    if (Object.keys(S.race[m]).length && !confirm('Se borran los tiempos de este circuito. ¿Rearmar?')) return;
    let pairs;
    if (m === 'sab') { const c = chunk2(shuffle(S.players)); pairs = c.out; if (c.left) pairs.length ? pairs[pairs.length - 1].push(c.left) : pairs.push([c.left]); }
    else {
      const G = shuffle(S.players), H = shuffle(S.guests); pairs = [];
      while (G.length && H.length) pairs.push([G.pop(), H.pop()]);
      const c = chunk2(G.concat(H)); pairs = pairs.concat(c.out); if (c.left) pairs.length ? pairs[pairs.length - 1].push(c.left) : pairs.push([c.left]);
    }
    S.pairs[m] = pairs; S.race[m] = {}; save(); render();
  },
  mkvteams(n) {
    const m = S.vmode; n = Number(n); if (Object.keys(S.jury[m]).length && !confirm('Se borran las notas del jurado de esta ronda. ¿Rearmar los grupos?')) return;
    const G = shuffle(S.players), H = m === 'sab' ? [] : shuffle(S.guests), vt = [...Array(n)].map(() => []);
    G.forEach((x, i) => vt[i % n].push(x)); H.forEach((x, i) => vt[(i + G.length) % n].push(x));
    S.vt[m] = vt; S.jury[m] = {}; const vi = shuffle([...VL(m).keys()]); S.viral[m] = {}; vt.forEach((_, k) => S.viral[m][k] = vi[k % vi.length] ?? 0);
    save(); render();
  },
  nota(v) {
    const [k, key, n] = v.split('|'), m = S.vmode; if (!S.vt[m][k]) return;
    const j = S.jury[m][k] || (S.jury[m][k] = {});
    j[key] = j[key] === n ? '' : n; j.who = S.vt[m][k].slice(); save(); render();
  },
  setlink(k) {
    const m = S.vmode, v = VL(m)[S.viral[m][k]]; if (!v) return;
    const url = prompt('Pegá el link del video (TikTok, Instagram o YouTube):', v.a || '');
    if (url === null) return;
    const t = url.trim();
    if (t && !/^https?:\/\/\S+$/.test(t)) { toast('Ese link no parece válido'); return; }
    if (t) v.a = t; else delete v.a;
    save(); toast(t ? 'Video guardado ✔' : 'Video borrado'); render();
  },
  cnt(v, p) { const g = cur(); S.cnt[g][p] = (S.cnt[g][p] || 0) + Number(v); save(); render(); },
  word(v) { word = v === 'l' ? 'ABCDEFGHIJLMNOPRSTUV'[Math.floor(Math.random() * 20)] : WORDS[Math.floor(Math.random() * WORDS.length)]; render(); },
  swgo(k) {
    if (sw) return; const m = S.cmode; k = Number(k);
    const prev = S.race[m][k]; S.race[m][k] = { ms: null, pen: prev && prev.ms == null ? prev.pen || 0 : 0, who: S.pairs[m][k].slice() };
    sw = { m, k, t0: Date.now(), iv: setInterval(swTick, 100) }; beep(520, .2); render();
  },
  swstop() { if (!sw) return; const ms = Date.now() - sw.t0; clearInterval(sw.iv); S.race[sw.m][sw.k].ms = ms; lastRun = { m: sw.m, k: sw.k, ms }; save(); sw = null; beep(990, .4); render(); },
  pen(k) { const m = S.cmode; const x = S.race[m][k] || (S.race[m][k] = { ms: null, pen: 0, who: S.pairs[m][k].slice() }); x.pen = (x.pen || 0) + 1; save(); toast(`Falta para el equipo ${Number(k) + 1} (+5 s)`); render(); },
  raceclr(k) { const m = S.cmode; if (sw && sw.m === m && sw.k === Number(k)) return; if (S.race[m][k] && S.race[m][k].ms != null && !confirm('¿Borrar el tiempo de este equipo?')) return; delete S.race[m][k]; save(); render(); },
  savePlayers() {
    const lines = id => [...new Set($(id).value.split('\n').map(x => x.trim()).filter(Boolean))];
    const p = lines('pl'); if (!p.length) { toast('Tiene que haber al menos una chica'); return; }
    const g = lines('gu').filter(x => !p.includes(x));
    const renames = [];
    [[S.players, p], [S.guests, g]].forEach(([viejo, nuevo]) => { if (viejo.length === nuevo.length) viejo.forEach((n, i) => { if (n !== nuevo[i] && !nuevo.includes(n)) renames.push([n, nuevo[i]]); }); });
    renames.forEach(([a, b]) => renameEverywhere(a, b));
    S.players = p; S.guests = g;
    const ok = new Set([...p, ...g]);
    Object.values(SLOTS).forEach(c => c.set(c.get().map(t => t.filter(x => ok.has(x))).filter(t => t.length)));
    save(); toast(renames.length ? 'Guardado ✔ (los puntos pasaron al nombre nuevo)' : 'Guardado ✔'); go('home');
  },
  saveList(g) { S.lists[g] = parseList(g, $('ed').value); if (S.idx[g] != null) S.idx[g] = 0; if (g === 'cancion') prep.id = null; save(); toast('Guardado ✔'); go(g === 'viralesSab' ? 'g:virales' : 'g:' + g); },
  resetScores() { if (!confirm('¿Borrar todos los puntajes?')) return; lastRun = null; S.marks = { conoce: {}, quiz: {}, cancion: {} }; S.race = { sab: {}, dom: {} }; S.jury = { sab: {}, dom: {} }; S.cnt = { clasicos: {} }; S.idx = { conoce: 0, quiz: 0, cancion: 0 }; save(); toast('Puntajes borrados'); go('home'); },
  resetAll() { if (!confirm('¿Volver TODO a como estaba al principio?')) return; S = fresh(); save(); go('home'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; A[b.dataset.a](b.dataset.v, b.dataset.p, b); });
document.addEventListener('change', e => {
  const s = e.target;
  if (s.dataset.c === 'jury') { const m = S.vmode, k = s.dataset.t; const j = S.jury[m][k] || (S.jury[m][k] = {}); j[s.dataset.j] = s.value; j.who = S.vt[m][k].slice(); save(); render(); }
  if (s.dataset.c === 'viral') { S.viral[S.vmode][s.dataset.t] = Number(s.value); if (S.sent && S.sent[S.vmode]) delete S.sent[S.vmode][s.dataset.t]; save(); render(); }
});
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.k) rulesOpen[d.dataset.k] = d.open; }, true);
window.addEventListener('beforeunload', e => { if (sw || (T && !T.done)) { e.preventDefault(); e.returnValue = ''; } });
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const habiaVersion = !!navigator.serviceWorker.controller;
  let recargada = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (habiaVersion && !recargada && !sw && !(T && !T.done)) { recargada = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
render();
