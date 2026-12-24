// Todos los textos en castellano. Los otros idiomas llevan la misma estructura.
export default {
  ui: {
    titulo: 'Oss!', bajada: 'Dilemas y caminos del jiu-jitsu',
    cinturones: 'Elegí un cinturón', dilemas: 'Dilemas', tecnicas: 'Técnicas en 3D',
    ganas: 'Qué ganás', cuesta: 'Qué te cuesta', para: 'Es para vos si', paso: 'Empezá por',
    elegir: 'Este es mi camino', elegido: 'Es tu camino', cambiar: 'Podés cambiarlo cuando quieras.',
    sigue: 'Este camino suele llevarte a', volver: 'Volver a', postura: 'Acá tomamos partido',
    mi: 'Mi camino', miBajada: 'Lo que fuiste eligiendo. Queda guardado solo en este dispositivo.',
    miVacio: 'Todavía no elegiste ningún camino. Entrá a un dilema y marcá el que hoy sea el tuyo.',
    sacar: 'Sacar', ver: 'Ver en 3D', viendo: 'La estás viendo', fuentes: 'De dónde sale todo esto',
    vos: 'Vos', otro: 'Tu compa', play: 'Reproducir', pausa: 'Pausar', antes: 'Paso anterior', despues: 'Paso siguiente',
    pasoN: 'Paso {a} de {b}', vista: 'Vista', frente: 'Frente', lado: 'Lado', atras: 'Atrás', arriba: 'Arriba',
    acercar: 'Acercar', alejar: 'Alejar', velocidad: 'Velocidad', ayuda: 'Arrastrá para girar la cámara. Con dos dedos o la rueda, acercás.',
    recorrido: 'Avance de la técnica', sin3d: 'Tu navegador no puede mostrar el 3D. Los dilemas se leen igual.',
    lienzo: 'Dos figuras en 3D haciendo la técnica. Con las flechas girás la cámara.',
    cuidado: 'Practicá con alguien que enseñe y soltá apenas tu compa tapea.',
  },
  cinturones: {
    blanco: { nombre: 'Blanco', titulo: 'Sobrevivir', texto: 'Todo es nuevo y casi todo sale mal. El trabajo de este cinturón es seguir viniendo, no lastimarte y empezar a reconocer dónde estás parado.', regla: 'La IBJJF no pide un tiempo mínimo de blanco. Para el azul hay que tener 16 años.' },
    azul: { nombre: 'Azul', titulo: 'Quedarse', texto: 'Ya sabés defenderte y se nota. También se fue la novedad, el violeta queda lejos y los blancos te vienen a buscar. Es el cinturón del que más gente cuenta que se bajó.', regla: 'La IBJJF pide 2 años como mínimo de azul antes del violeta.' },
    violeta: { nombre: 'Violeta', titulo: 'Tener un juego', texto: 'Dejás de juntar técnicas y empezás a tener una manera propia de luchar. La gente te pregunta cosas y a veces te toca contestar.', regla: 'La IBJJF pide 1 año y medio como mínimo de violeta y 18 años de edad para el marrón.' },
    marron: { nombre: 'Marrón', titulo: 'Afinar', texto: 'Queda poco por agregar y mucho por limpiar. El cuerpo pasa factura, el negro está a la vista y la tentación es apurarse.', regla: 'La IBJJF pide 1 año como mínimo de marrón y 19 años de edad para el negro.' },
    negro: { nombre: 'Negro', titulo: 'Volver a empezar', texto: 'El cinturón que parecía el final resulta un cambio de tarea. Ahora también importa lo que dejás en los demás.', regla: 'En la IBJJF, los tres primeros grados del negro llevan 3 años cada uno.' },
  },
  dilemas: {
    'blanco-intensidad': {
      cinturon: 'blanco', tec: 'escape-cadera', titulo: '¿Voy con todo o bajo un cambio?',
      texto: 'Suena la chicharra y se te dispara todo. Apretás los dientes, usás fuerza para cada cosa y a los dos minutos no tenés aire. Te dicen "tranqui", pero cuando aflojás te pasan por arriba.',
      caminos: {
        aflojar: { titulo: 'Aflojar aunque pierda', ganas: 'Aire para pensar. Empezás a ver qué te hacen antes de que termine de pasar.', cuesta: 'Unos meses de perder más seguido, y el orgullo lo siente.', para: 'terminás cada ronda sin saber qué pasó.', paso: 'En la próxima lucha respirá por la nariz. Si no podés, vas demasiado fuerte.', sigue: 'blanco-foco' },
        dosificar: { titulo: 'Elegir cuándo apretar', ganas: 'Conservás la explosión para el momento que importa, que casi siempre es escapar.', cuesta: 'Exige atención: hay que decidir y no solo reaccionar.', para: 'ya aguantás una ronda entera y querés que rinda.', paso: 'Usá fuerza en una sola situación por ronda, por ejemplo al recuperar la guardia.', sigue: 'blanco-torneo' },
      },
    },
    'blanco-tapear': {
      cinturon: 'blanco', tec: 'mataleon', titulo: '¿Tapeo ya o aguanto un poco más?',
      texto: 'Te tienen el brazo o el cuello. Duele, pero todavía no tanto. Pensás que capaz se cansa, que capaz salís, que tapear otra vez da vergüenza.',
      postura: 'Tapeá. Ante la duda, tapeá antes. En una encuesta a 1.140 practicantes, siete de cada diez tuvieron en tres años alguna lesión que los dejó dos semanas afuera, y la mayoría pasó luchando en la clase.',
      caminos: {
        temprano: { titulo: 'Tapear temprano', ganas: 'Volvés a empezar en cinco segundos y entrenás mañana.', cuesta: 'Nada que no se te pase en el vestuario.', para: 'querés seguir haciendo esto dentro de diez años.', paso: 'Tapeá fuerte, con la mano sobre el otro, y también con la voz.', sigue: 'blanco-foco' },
        preguntar: { titulo: 'Tapear y preguntar', ganas: 'Cada sumisión te deja una respuesta: dónde estuvo el error, que suele ser tres pasos antes.', cuesta: 'Un minuto de charla y admitir que no lo viste venir.', para: 'te agarran siempre con lo mismo.', paso: 'Preguntá "¿qué tendría que haber hecho antes?" y pedí repetirlo despacio.', sigue: 'blanco-foco' },
      },
    },
    'blanco-foco': {
      cinturon: 'blanco', tec: 'upa', titulo: '¿Aprendo de todo o repito lo mismo?',
      texto: 'Cada clase trae una técnica nueva, el celular te muestra veinte más y en la lucha no te sale ninguna. No sabés si te falta conocer más o si te sobra.',
      caminos: {
        escapes: { titulo: 'Quedarme con los escapes', ganas: 'Perdés el miedo a estar abajo. Con eso, todo lo demás se aprende más tranquilo.', cuesta: 'No es vistoso y vas a tardar en someter a alguien.', para: 'pasás media clase debajo de alguien.', paso: 'Elegí dos: salir de la montada y salir de los cien kilos. Diez repeticiones por día de clase.', sigue: 'azul-especializar' },
        explorar: { titulo: 'Probar un poco de todo', ganas: 'Un mapa general. Cuando algo te enganche, vas a saber dónde va.', cuesta: 'Avanzás ancho y no profundo: tardás en tener algo que funcione.', para: 'recién llegás y todavía no ubicás las posiciones.', paso: 'Anotá después de clase la posición, no la técnica: dónde empezaba y dónde terminaba.', sigue: 'blanco-intensidad' },
        una: { titulo: 'Una posición de punta a punta', ganas: 'Tenés un lugar donde sos peligroso aunque recién empieces.', cuesta: 'Fuera de ahí quedás flojo por un tiempo.', para: 'ya hay una posición a la que llegás siempre.', paso: 'Desde guardia cerrada, sumá un barrido y una sumisión que se ayuden entre sí.', sigue: 'azul-especializar' },
      },
    },
    'blanco-torneo': {
      cinturon: 'blanco', tec: 'hip-bump', titulo: '¿Me anoto en un torneo o espero?',
      texto: 'Abrió la inscripción. Una parte tuya quiere probarse y otra dice que mejor cuando estés listo, que es una fecha que nunca llega.',
      caminos: {
        anotarme: { titulo: 'Anotarme', ganas: 'Seis semanas de entrenar con un motivo, y saber cómo sos con nervios.', cuesta: 'Plata, un fin de semana y la posibilidad de perder rápido delante de gente.', para: 'la idea te asusta pero volvés a pensar en ella.', paso: 'Armá un plan de tres cosas: cómo la llevás al piso, qué guardia hacés y con qué escapás.', sigue: 'azul-bajon' },
        mirar: { titulo: 'Ir a ver uno primero', ganas: 'Le sacás el misterio y das una mano a tu equipo.', cuesta: 'Puede volverse una forma de patearlo para siempre.', para: 'nunca viste un torneo en vivo.', paso: 'Andá con tu equipo y quedate cerca de quien dirige desde el costado.', sigue: 'blanco-intensidad' },
        no: { titulo: 'No competir', ganas: 'Entrenás por salud, por gusto o por la gente, sin rendirle cuentas a nadie.', cuesta: 'Te vas a tener que buscar otras metas.', para: 'pensás en competir solo porque los demás lo hacen.', paso: 'Escribí para qué venís. Esa es tu medida.', sigue: 'azul-bajon' },
      },
    },
    'blanco-lugar': {
      cinturon: 'blanco', tec: 'abrir-guardia', titulo: 'Algo de la academia no me cierra. ¿Qué hago?',
      texto: 'Puede ser que alguien lastime a los que recién empiezan, que no te expliquen, que te hagan comentarios fuera de lugar. O que simplemente no encajes. Al ser nuevo, dudás de vos.',
      postura: 'Si hay maltrato, acoso o alguien que lastima a propósito, no hay dilema: salí de ahí y contáselo a alguien de confianza. Ningún cinturón vale eso.',
      caminos: {
        hablar: { titulo: 'Hablarlo', ganas: 'Muchas cosas se arreglan con una charla. Y ves cómo reaccionan, que ya es una respuesta.', cuesta: 'Un rato incómodo.', para: 'es algo puntual y confiás en quien da la clase.', paso: 'Al terminar la clase, contá un hecho concreto y no una impresión general.', sigue: 'blanco-intensidad' },
        elegir: { titulo: 'Elegir con quién lucho', ganas: 'Seguís entrenando y te cuidás. Decir que no a una lucha es normal.', cuesta: 'No cambia lo de fondo si el problema es el lugar.', para: 'el problema es una persona y el resto está bien.', paso: 'Alcanza con un "esta la paso, gracias". No debés explicaciones.', sigue: 'blanco-intensidad' },
        irme: { titulo: 'Probar otro lugar', ganas: 'Un ambiente donde quieras volver, que es lo que más pesa a la larga.', cuesta: 'Empezar de nuevo con gente que no conocés.', para: 'ya lo hablaste o no te sentís seguro para hablarlo.', paso: 'Hacé una clase de prueba en dos lugares y mirá cómo tratan al más nuevo.', sigue: 'blanco-foco' },
      },
    },

    'azul-bajon': {
      cinturon: 'azul', tec: 'triangulo', titulo: 'Llegué al azul y se me fueron las ganas',
      texto: 'Lo buscaste mucho, llegó, hubo foto y abrazos. A las semanas volvés a la clase y no cambió nada. Le pasa a tanta gente que en inglés tiene nombre: "blue belt blues".',
      caminos: {
        meta: { titulo: 'Ponerme una meta chica', ganas: 'Un motivo para la semana que viene, que alcanza mejor que uno para dentro de cinco años.', cuesta: 'Hay que renovarla cada tanto.', para: 'extrañás esa sensación de mejorar rápido.', paso: 'Elegí una sola técnica y buscala en todas las luchas de este mes.', sigue: 'azul-especializar' },
        bajar: { titulo: 'Entrenar menos, sin irme', ganas: 'Descanso sin cortar el hilo. Una vez por semana mantiene el hábito y los amigos.', cuesta: 'Vas a avanzar más lento y verás a otros pasarte.', para: 'estás cansado de verdad o la vida se complicó.', paso: 'Elegí un día fijo y no lo negocies.', sigue: 'azul-volver' },
        parar: { titulo: 'Parar un tiempo', ganas: 'Espacio para saber si lo querés o si venías por inercia.', cuesta: 'Volver cuesta más cuanto más pasa.', para: 'hace meses que ir te pesa más de lo que te da.', paso: 'Ponele fecha a la vuelta y avisale a alguien del equipo.', sigue: 'azul-volver' },
      },
    },
    'azul-blanco': {
      cinturon: 'azul', tec: 'torero', titulo: 'Me ganó un blanco. ¿Y ahora?',
      texto: 'Pesa veinte kilos más, hizo lucha de chico o simplemente le salió. Tapeaste y sentiste que todos miraban tu cinturón.',
      caminos: {
        curioso: { titulo: 'Ir a buscarlo de nuevo', ganas: 'Encontraste gratis un agujero de tu juego.', cuesta: 'Capaz te gana otra vez.', para: 'podés preguntarle cómo lo hizo sin que te arda.', paso: 'Pedile empezar desde la posición donde te ganó.', sigue: 'azul-especializar' },
        probar: { titulo: 'Seguir probando cosas nuevas', ganas: 'Un cinturón que arriesga aprende. El que solo cuida el resultado se queda quieto.', cuesta: 'Te van a ganar más seguido gente que "no debería".', para: 'solo hacés lo que ya te sale.', paso: 'Con los que tienen menos experiencia, usá nada más que tu lado malo.', sigue: 'azul-especializar' },
        evitar: { titulo: 'Esquivarlo', ganas: 'Tranquilidad por hoy.', cuesta: 'El agujero sigue ahí y además te perdés un compañero.', para: 'te lastimó o lucha sin cuidado. Ahí esquivar está bien.', paso: 'Preguntate si lo evitás por seguridad o por orgullo.', sigue: 'azul-bajon' },
      },
    },
    'azul-especializar': {
      cinturon: 'azul', tec: 'pendulo', titulo: '¿Guardia o pasaje? ¿Elijo un lado?',
      texto: 'Abajo te sentís en tu casa y arriba no sabés qué hacer con las manos. O al revés. Cada lucha terminás en el mismo lugar, porque lo buscás.',
      caminos: {
        fuerte: { titulo: 'Hacer más fuerte lo fuerte', ganas: 'Un arma de verdad, que obliga al otro a jugar tu juego.', cuesta: 'Quien te conoce te lleva justo a donde no sabés.', para: 'competís o te motiva ver resultados.', paso: 'Sumá una segunda opción para cuando te frenan la primera.', sigue: 'violeta-juego' },
        debil: { titulo: 'Vivir un tiempo del lado flojo', ganas: 'Dejás de tener miedo a una mitad de la lucha.', cuesta: 'Meses de sentirte blanco otra vez.', para: 'evitás una posición aunque te convenga.', paso: 'Un mes entero: si sos de guardia, empezá siempre arriba.', sigue: 'azul-gi' },
      },
    },
    'azul-gi': {
      cinturon: 'azul', tec: 'doble-pierna', titulo: '¿Gi, no-gi o los dos?',
      texto: 'Con kimono hay agarres para todo y el ritmo baja. Sin kimono todo resbala y las piernas entran en juego. Tenés tiempo para tres clases por semana.',
      caminos: {
        gi: { titulo: 'Quedarme con el kimono', ganas: 'Detalle y paciencia: los agarres castigan cada error.', cuesta: 'Sin tela, varias de tus armas desaparecen.', para: 'es lo que se entrena en tu academia y te gusta.', paso: 'Usá una clase por mes para luchar sin agarrar la tela.', sigue: 'azul-especializar' },
        nogi: { titulo: 'Ir a no-gi', ganas: 'Ritmo, lucha de pie y control del cuerpo sin depender de la ropa.', cuesta: 'Los ataques a las piernas piden aprender primero a defenderlos y a tapear.', para: 'te interesan las MMA, la lucha o el grappling.', paso: 'Empezá por la entrada a las piernas y por cómo frenarla.', sigue: 'azul-especializar' },
        ambos: { titulo: 'Mezclar', ganas: 'Tu juego se apoya en lo que funciona siempre: peso, ángulo y cadera.', cuesta: 'Avanzás más despacio en cada uno.', para: 'no competís pronto y te gusta variar.', paso: 'Elegí una posición y practicala las dos maneras en la misma semana.', sigue: 'azul-especializar' },
      },
    },
    'azul-volver': {
      cinturon: 'azul', tec: 'armbar', titulo: 'Paré meses. ¿Con qué cara vuelvo?',
      texto: 'Una lesión, un hijo, un trabajo. Cuando querés volver, el cinturón parece prestado: los que eran blancos ahora son azules y vos no tenés aire.',
      caminos: {
        despacio: { titulo: 'Volver de a poco', ganas: 'El cuerpo se adapta y no te rompés la primera semana.', cuesta: 'Aceptar que por un tiempo rendís menos.', para: 'pasaron más de dos meses o venís de una lesión.', paso: 'Las primeras cuatro clases, solo técnica y luchas suaves. Si hubo lesión, con el visto bueno médico.', sigue: 'azul-blanco' },
        basicos: { titulo: 'Sentarme con los básicos', ganas: 'Los entendés distinto que la primera vez y ordenás todo lo que sabías.', cuesta: 'Humildad: compartir la clase con quien arranca.', para: 'sentís que te olvidaste de todo.', paso: 'Andá a la clase de principiantes y ofrecete de compañero.', sigue: 'azul-especializar' },
      },
    },

    'violeta-juego': {
      cinturon: 'violeta', tec: 'mariposa', titulo: '¿Pulo mi juego o lo desarmo?',
      texto: 'Tenés dos o tres cosas que le salen a casi todos en tu academia. También sabés exactamente qué va a pasar en cada lucha, y eso empieza a aburrir.',
      caminos: {
        pulir: { titulo: 'Pulirlo', ganas: 'Que funcione también contra quien ya sabe lo que vas a hacer.', cuesta: 'Repetición, y cada vez menos sorpresas.', para: 'todavía te lo frenan los marrones y negros.', paso: 'Anotá las tres reacciones que más te hacen y prepará una respuesta para cada una.', sigue: 'marron-pulir' },
        conectar: { titulo: 'Conectar las piezas', ganas: 'Los ataques se alimentan entre sí: defender uno abre el otro.', cuesta: 'Al principio dudás en el medio y perdés la posición.', para: 'atacás bien pero de a una cosa.', paso: 'Uní dos técnicas que ya tenés, como el barrido de mariposa y el single leg X.', sigue: 'violeta-competir' },
        romper: { titulo: 'Desarmarlo', ganas: 'Volver a sorprenderte. Salen cosas que no sabías que eran tuyas.', cuesta: 'Seis meses en los que parecés azul.', para: 'ganás siempre igual y ya no aprendés.', paso: 'Prohibite tu mejor técnica durante un mes.', sigue: 'violeta-moda' },
      },
    },
    'violeta-moda': {
      cinturon: 'violeta', tec: 'berimbolo', titulo: '¿Lo moderno o lo de siempre?',
      texto: 'En redes todo gira, se invierte y entra a las piernas. En tu academia alguien dice que eso no sirve en la calle. Vos querés entender.',
      caminos: {
        moderno: { titulo: 'Meterme en lo nuevo', ganas: 'Entendés lo que te van a hacer en un torneo, y es divertido.', cuesta: 'Cuello y espalda trabajan mucho, y hay que encontrar con quién practicarlo.', para: 'tu cuerpo lo tolera y tenés quien te guíe.', paso: 'Practicá la inversión sola, despacio, antes de sumarle un rival.', sigue: 'violeta-juego' },
        clasico: { titulo: 'Profundizar lo clásico', ganas: 'Cosas que vas a poder hacer a los sesenta.', cuesta: 'Te van a sorprender con posiciones que no conocés.', para: 'preferís presión y control antes que velocidad.', paso: 'Aprendé igual a defender lo moderno: alcanza con no quedar perdido.', sigue: 'marron-cuerpo' },
      },
    },
    'violeta-competir': {
      cinturon: 'violeta', tec: 'arm-drag', titulo: '¿Compito en serio o entreno para toda la vida?',
      texto: 'Podrías entrenar cinco veces por semana, cuidar el peso y viajar. O podrías venir tres veces, reírte y llegar entero a casa. Las dos cosas a fondo no entran en la misma semana.',
      caminos: {
        competir: { titulo: 'Un año en serio', ganas: 'Conocés tu techo de hoy y volvés distinto, ganes o no.', cuesta: 'Tiempo, plata, cansancio y más riesgo de lesionarte.', para: 'sabés que te vas a arrepentir si no lo probás.', paso: 'Elegí tres torneos, hablalo en tu casa y poné la fecha en la que termina.', sigue: 'marron-cuerpo' },
        largo: { titulo: 'Jugar a largo plazo', ganas: 'Continuidad. Quien no se rompe ni se quema junta más horas.', cuesta: 'Dejar pasar una ventana que no vuelve igual.', para: 'el jiu-jitsu es una parte de tu vida y no el centro.', paso: 'Armá una semana que puedas sostener en tu peor mes.', sigue: 'violeta-ensenar' },
      },
    },
    'violeta-ensenar': {
      cinturon: 'violeta', tec: 'omoplata', titulo: 'Me piden que dé una clase',
      texto: 'Falta el profe, o los chicos necesitan a alguien. Te halaga y te asusta. También es una hora menos de entrenar lo tuyo.',
      caminos: {
        si: { titulo: 'Darla', ganas: 'Explicar te obliga a entender. Vas a descubrir que hacías cosas sin saber por qué.', cuesta: 'Horas de tapiz propias y la responsabilidad por el cuerpo de otros.', para: 'disfrutás cuando a otro le sale.', paso: 'Prepará una sola idea y tres maneras de decirla.', sigue: 'negro-academia' },
        ayudar: { titulo: 'Ayudar sin hacerme cargo', ganas: 'Aprendés a enseñar con red, corrigiendo de a uno.', cuesta: 'Casi nada: diez minutos por clase.', para: 'querés probar antes de comprometerte.', paso: 'Elegí a un blanco y acompañalo todo un mes.', sigue: 'violeta-juego' },
        no: { titulo: 'Decir que todavía no', ganas: 'Cuidás tu tiempo de alumno, que después es difícil de recuperar.', cuesta: 'Puede que esperen eso de vos más adelante.', para: 'ya vas justo de tiempo o de energía.', paso: 'Decilo claro y ofrecé otra cosa que sí puedas.', sigue: 'violeta-competir' },
      },
    },
    'violeta-cambio': {
      cinturon: 'violeta', tec: 'single-x', titulo: '¿Cambio de academia?',
      texto: 'Te formaron ahí y les debés mucho. Pero te mudaste, o buscás otra cosa, o ya nadie te exige. En el jiu-jitsu irse carga con una palabra fea, y es injusta.',
      caminos: {
        quedarme: { titulo: 'Quedarme y mover algo', ganas: 'Conservás los vínculos y capaz mejorás el lugar para todos.', cuesta: 'Depende de que del otro lado quieran.', para: 'lo que falta es puntual: un horario, un grupo, rivales.', paso: 'Proponé algo concreto, como una hora de lucha los sábados.', sigue: 'violeta-ensenar' },
        visitar: { titulo: 'Visitar otros tatamis', ganas: 'Rivales nuevos sin romper con nadie.', cuesta: 'En algunas academias no cae bien.', para: 'te falta variedad y no otra casa.', paso: 'Avisá a tu profe antes de ir. Que no se entere por una foto.', sigue: 'violeta-competir' },
        irme: { titulo: 'Irme bien', ganas: 'Un lugar que acompaña a quien sos ahora.', cuesta: 'Un duelo, y a veces algún enojo.', para: 'lo pensaste meses y la respuesta no cambia.', paso: 'Decilo en persona y agradecé. Después, no hables mal.', sigue: 'violeta-juego' },
      },
    },

    'marron-pulir': {
      cinturon: 'marron', tec: 'over-under', titulo: '¿Sumo técnicas o saco?',
      texto: 'Conocés cientos. En una lucha pareja usás ocho. Cada seminario agrega algo que no volvés a hacer.',
      caminos: {
        sacar: { titulo: 'Sacar', ganas: 'Menos opciones, decisiones más rápidas y presión que se siente.', cuesta: 'Soltar cosas que te llevó años aprender.', para: 'dudás entre dos opciones y llegás tarde a las dos.', paso: 'Escribí las ocho que usás. Trabajá solo esas por tres meses.', sigue: 'marron-ansiedad' },
        detalle: { titulo: 'Entrar en el detalle', ganas: 'La misma técnica, con la mitad del esfuerzo.', cuesta: 'Avances tan chicos que solo los notás vos.', para: 'te sale, pero te cansa.', paso: 'Pedile a alguien mejor que te frene en cada fase del pasaje y te diga dónde sintió aire.', sigue: 'negro-ahora' },
        crear: { titulo: 'Armar algo propio', ganas: 'Una manera tuya de resolver, que otros van a querer entender.', cuesta: 'Casi todo lo que inventes ya existe o no funciona.', para: 'encontraste un lugar raro donde siempre te va bien.', paso: 'Mostráselo a tu profe y pedile que lo rompa.', sigue: 'negro-ahora' },
      },
    },
    'marron-cuerpo': {
      cinturon: 'marron', tec: 'triangulo-brazo', titulo: 'El cuerpo me pide parar. ¿Le hago caso?',
      texto: 'La rodilla, el hombro, los dedos a la mañana. En esa misma encuesta, los marrones fueron los que más lesiones sumaban por persona, y la rodilla fue la zona más golpeada.',
      postura: 'Un dolor que dura semanas, una articulación que se traba o un golpe en la cabeza se consultan con un profesional de la salud. No se resuelven con una app ni con un consejo de vestuario.',
      caminos: {
        adaptar: { titulo: 'Cambiar cómo lucho', ganas: 'Seguís adentro con un juego que cuida lo que duele. Muchos encuentran ahí su mejor versión.', cuesta: 'Despedirte de alguna técnica favorita.', para: 'ya consultaste y podés entrenar con cuidados.', paso: 'Elegí a tus compañeros y avisá antes de cada lucha qué no te toquen.', sigue: 'marron-pulir' },
        curar: { titulo: 'Parar y curarme bien', ganas: 'La posibilidad de entrenar sin dolor en vez de arrastrarlo años.', cuesta: 'Meses afuera, justo cuando el negro está cerca.', para: 'venís tapando la misma lesión hace rato.', paso: 'Sacá el turno esta semana. Mientras tanto, mirá clases y tomá notas.', sigue: 'marron-ansiedad' },
        fuerza: { titulo: 'Entrenar fuera del tatami', ganas: 'Fuerza y movilidad que sostienen todo lo demás.', cuesta: 'Dos horas por semana que no son jiu-jitsu.', para: 'lo único que hacés es luchar.', paso: 'Cambiá una clase por semana por fuerza, con alguien que sepa.', sigue: 'marron-pulir' },
      },
    },
    'marron-ansiedad': {
      cinturon: 'marron', tec: 'leg-drag', titulo: '¿Cuándo me dan el negro?',
      texto: 'No lo decís, pero hacés cuentas. A alguien que empezó con vos ya se lo dieron. Cada graduación te vas con una sonrisa que cuesta sostener.',
      caminos: {
        hablar: { titulo: 'Preguntar qué me falta', ganas: 'Dejás de adivinar. Una respuesta concreta se puede entrenar.', cuesta: 'Puede no gustarte lo que escuches.', para: 'la duda ya te cambió la manera de entrenar.', paso: 'Preguntá "¿qué querés ver en mí?" en lugar de "¿cuándo?".', sigue: 'marron-pulir' },
        soltar: { titulo: 'Soltar la fecha', ganas: 'Volvés a entrenar por lo que pasa en la clase.', cuesta: 'No se decide una vez, se decide seguido.', para: 'te diste cuenta de que lucha a lucha estás bien.', paso: 'En la próxima graduación, ocupate de festejar a uno que recién empieza.', sigue: 'negro-ahora' },
      },
    },
    'marron-suave': {
      cinturon: 'marron', tec: 'darce', titulo: '¿Cómo lucho con los que recién empiezan?',
      texto: 'Podés terminar la lucha en treinta segundos, dejarte hacer de todo o algo en el medio. Lo que elijas decide si esa persona vuelve.',
      caminos: {
        jugar: { titulo: 'Dar lugar', ganas: 'Practicás salir de posiciones malas y le regalás una lucha de verdad.', cuesta: 'Paciencia, y cuidarte de movimientos bruscos.', para: 'querés que la clase crezca.', paso: 'Empezá en desventaja: dejalo arrancar en tu espalda.', sigue: 'negro-graduar' },
        control: { titulo: 'Controlar sin someter', ganas: 'Pulís la presión y el otro aprende a respirar abajo.', cuesta: 'Si te pasás, resulta una tortura para el otro.', para: 'trabajás pasajes y control.', paso: 'Avisale qué estás practicando y qué puede buscar.', sigue: 'marron-pulir' },
        real: { titulo: 'Ir en serio, con cuidado', ganas: 'Le mostrás hasta dónde llega el camino.', cuesta: 'Con quien recién llega, una vez alcanza.', para: 'te lo pide alguien que se prepara para competir.', paso: 'Sumisiones lentas: dejá siempre tiempo de tapear.', sigue: 'negro-graduar' },
      },
    },

    'negro-ahora': {
      cinturon: 'negro', tec: 'cadena', titulo: 'Llegué. ¿Y ahora qué?',
      texto: 'Después de la fiesta queda un silencio raro. La meta que ordenó diez años ya no está adelante.',
      caminos: {
        alumno: { titulo: 'Volver a ser alumno', ganas: 'La libertad de no tener que demostrar nada.', cuesta: 'Que un azul te gane mientras aprendés algo nuevo.', para: 'extrañás no saber.', paso: 'Tomá la clase de otro, en la última fila y en silencio.', sigue: 'negro-perder' },
        dar: { titulo: 'Devolver', ganas: 'Ver crecer a alguien da una alegría que ganar no da.', cuesta: 'Tu entrenamiento queda segundo.', para: 'ya sos la persona a la que todos preguntan.', paso: 'Elegí a dos personas y comprometete con ellas por un año.', sigue: 'negro-graduar' },
        otra: { titulo: 'Abrir otra puerta', ganas: 'Judo, lucha, meditación, arbitraje: vuelve la mirada de principiante.', cuesta: 'Menos tiempo en tu casa de siempre.', para: 'sentís que este capítulo está completo.', paso: 'Probá un mes con el cinturón blanco de otra cosa.', sigue: 'negro-perder' },
      },
    },
    'negro-academia': {
      cinturon: 'negro', tec: 'over-under', titulo: '¿Abro mi propia academia?',
      texto: 'Tenés alumnos que te seguirían y una idea clara de cómo lo harías. También sabés que quien abre un lugar lucha menos y cobra cuotas.',
      caminos: {
        abrir: { titulo: 'Abrirla', ganas: 'Un lugar con tu manera de entender el arte.', cuesta: 'Alquiler, limpieza, reclamos, y una plata que tarda en aparecer.', para: 'te gusta armar equipos tanto como luchar.', paso: 'Hacé las cuentas con la mitad de los alumnos que imaginás.', sigue: 'negro-graduar' },
        socio: { titulo: 'Sumarme a un lugar que ya existe', ganas: 'Enseñás lo tuyo sin cargar con todo.', cuesta: 'Hay decisiones que no son tuyas.', para: 'querés dar clases y no manejar un negocio.', paso: 'Acordá por escrito horarios, pago y de quién son los alumnos.', sigue: 'negro-ahora' },
        no: { titulo: 'No abrir', ganas: 'El jiu-jitsu sigue siendo el lugar donde descansás.', cuesta: 'Aguantar la pregunta de siempre: "¿y vos cuándo abrís?".', para: 'lo pensás más por presión que por ganas.', paso: 'Decilo en voz alta una vez y fijate si te alivia.', sigue: 'negro-ahora' },
      },
    },
    'negro-graduar': {
      cinturon: 'negro', tec: 'mataleon', titulo: '¿A quién le doy el próximo cinturón?',
      texto: 'Una persona gana torneos y trata mal a la gente. Otra viene hace años, ayuda a todos y pierde casi siempre. Las dos te miran.',
      caminos: {
        nivel: { titulo: 'Mirar el nivel', ganas: 'Un criterio claro que se ve en el tatami.', cuesta: 'Deja afuera a quien empezó grande o tiene otro cuerpo.', para: 'tu equipo compite y necesita una vara pareja.', paso: 'Escribí qué tiene que saber hacer cada cinturón y compartilo.', sigue: 'negro-perder' },
        recorrido: { titulo: 'Mirar el recorrido', ganas: 'Cada uno se mide con quien era.', cuesta: 'Te van a discutir decisiones.', para: 'das clases a gente muy distinta entre sí.', paso: 'Antes de graduar, contale a la persona qué viste cambiar.', sigue: 'negro-ahora' },
        persona: { titulo: 'Pedir también conducta', ganas: 'Cuidás el ambiente, que es lo que hace que la gente se quede.', cuesta: 'Tenés que decirle que no a alguien talentoso, y explicarlo.', para: 'sabés que tu cinturón habla de vos.', paso: 'Hablá antes con esa persona, en privado y con ejemplos.', sigue: 'negro-ahora' },
      },
    },
    'negro-perder': {
      cinturon: 'negro', tec: 'norte-sur', titulo: 'Los jóvenes me empiezan a ganar',
      texto: 'Es más rápido, tiene veintidós y aprendió de vos. Un día no pudiste pasarle la guardia, y a la semana siguiente te sometió.',
      caminos: {
        orgullo: { titulo: 'Festejarlo', ganas: 'Es la mejor prueba de que enseñaste bien.', cuesta: 'Un rato a solas con tu ego.', para: 'fue alumno tuyo.', paso: 'Decíselo delante de todos.', sigue: 'negro-graduar' },
        lento: { titulo: 'Luchar más lento', ganas: 'Un juego de peso, tiempo y engaño, donde los años juegan a favor.', cuesta: 'Dejar ir velocidad y algunas victorias.', para: 'querés estar en el tatami a los setenta.', paso: 'Buscá posiciones donde el otro tenga que cargar con tu peso.', sigue: 'negro-ahora' },
        esconder: { titulo: 'Dejar de luchar con ellos', ganas: 'Cuidás el cuerpo, y a veces es lo sensato.', cuesta: 'Si es por la imagen, el equipo lo nota.', para: 'hay una razón de salud detrás.', paso: 'Contá el motivo. Un profe que se cuida enseña eso también.', sigue: 'negro-ahora' },
      },
    },
  },
  tecnicas: {
    upa: { cinturon: 'blanco', nombre: 'Salir de la montada con puente', pasos: ['Subís la cadera con fuerza. A quien está arriba se le va el peso hacia adelante y tiene que apoyar las manos.', 'En el espacio que se abrió metés las piernas y te sentás abrazando el torso. Ya no te montan: tenés guardia mariposa.'] },
    'escape-cadera': { cinturon: 'blanco', nombre: 'Escape de cadera desde los cien kilos', pasos: ['Los brazos hacen marco y la cadera se escapa hacia atrás. Tu rodilla entra en el hueco.', 'Pasás las piernas alrededor y cerrás la guardia.'] },
    'hip-bump': { cinturon: 'blanco', nombre: 'Barrido de cadera desde guardia cerrada', pasos: ['Abrís las piernas, te sentás de costado apoyando una mano y chocás con la cadera.', 'Seguís girando hasta que cae de espaldas. Terminás en la montada.'] },
    'abrir-guardia': { cinturon: 'blanco', nombre: 'Abrir la guardia y pasar cortando rodilla', pasos: ['De pie, bajás metiendo una rodilla en el medio y la guardia se abre.', 'Esa rodilla cruza por encima del muslo mientras el pecho baja.', 'Liberás el pie y quedás de costado, con el control arriba.'] },
    mataleon: { cinturon: 'blanco', nombre: 'Mataleón desde la espalda', pasos: ['Ya tenés la espalda. Ponés el segundo gancho para que no se dé vuelta.', 'Un brazo rodea el cuello y la otra mano cierra atrás de la cabeza.', 'Apretás de a poco. Cuando tapea, soltás.'] },
    triangulo: { cinturon: 'azul', nombre: 'Triángulo desde guardia cerrada', pasos: ['Abrís la guardia y girás la cadera para buscar ángulo, como en el péndulo.', 'Cuando intenta sacar el brazo, tu pierna sube por encima del hombro y le cruza la nuca.', 'Cerrás la figura cuatro con la otra pierna.'] },
    pendulo: { cinturon: 'azul', nombre: 'Barrido de péndulo', pasos: ['Controlás un brazo, abrís la guardia y salís hacia un costado.', 'La pierna baja como un péndulo, la otra empuja y lo das vuelta hasta la montada.'] },
    torero: { cinturon: 'azul', nombre: 'Pasaje de torero', pasos: ['De pie, controlás las piernas, las llevás a un lado y caminás hacia el otro.', 'Llegás al costado y apoyás la rodilla en la panza.'] },
    'doble-pierna': { cinturon: 'azul', nombre: 'Derribo de doble pierna', pasos: ['Te frenaron la entrada. Traés las rodillas abajo tuyo y volvés a empujar.', 'Con las dos piernas abrazadas seguís caminando hasta que cae.'] },
    armbar: { cinturon: 'azul', nombre: 'Palanca de brazo desde rodilla en la panza', pasos: ['Con el brazo abrazado, girás alrededor de la cabeza y te sentás bien cerca del hombro.', 'Te recostás con el brazo pegado al pecho y subís la cadera despacio, hasta que tapea.'] },
    mariposa: { cinturon: 'violeta', nombre: 'Barrido de mariposa', pasos: ['Sentado y abrazando el torso, te recostás y lo traés encima tuyo, con el peso sobre tus piernas.', 'Los empeines quedan enganchados debajo de los muslos.', 'Levantás con las piernas, girás hacia un costado y subís a la montada.'] },
    'arm-drag': { cinturon: 'violeta', nombre: 'Arrastre de brazo a la espalda', pasos: ['Con las dos manos en un brazo, lo pasás de largo delante tuyo, te dejás caer hacia atrás y le tomás la espalda.'] },
    omoplata: { cinturon: 'violeta', nombre: 'Omoplata desde guardia cerrada', pasos: ['Girás la cadera y la pierna pasa por encima del hombro, con el brazo atrapado.', 'Estirás las piernas para que el hombro baje al piso.', 'Te sentás y controlás la cadera para que no ruede.'] },
    'single-x': { cinturon: 'violeta', nombre: 'De mariposa a single leg X', pasos: ['Levantás con los ganchos y te metés abajo, abrazando una pierna con las tuyas.', 'Empujás la cadera hasta que cae sentado, y seguís con su pierna controlada.'] },
    berimbolo: { cinturon: 'violeta', nombre: 'Berimbolo', pasos: ['Sentados frente a frente, enganchás una pierna y rodás sobre el hombro.', 'La inversión te lleva por debajo hasta salir detrás, con la espalda tomada.'] },
    'leg-drag': { cinturon: 'marron', nombre: 'Leg drag', pasos: ['Sacás los ganchos y llevás una pierna al otro lado de tu cadera.', 'Bajás el pecho para que no pueda volver a mirarte de frente.', 'Pasás la cadera y las piernas quedan atrás.', 'Te acomodás en los cien kilos.'] },
    'over-under': { cinturon: 'marron', nombre: 'Pasaje over-under', pasos: ['Bajás con un brazo por encima de una pierna y el otro por debajo de la otra.', 'Atrapás esa pierna con las tuyas.', 'Con el hombro pesado, caminás hacia el costado hasta pasar.'] },
    darce: { cinturon: 'marron', nombre: 'D\'Arce desde el leg drag', pasos: ['Desde el leg drag, cargás el pecho adelante.', 'El brazo entra por debajo de la axila y sale del otro lado del cuello.', 'Cerrás el agarre y apretás con el pecho hasta que tapea.'] },
    'triangulo-brazo': { cinturon: 'marron', nombre: 'Triángulo de brazo desde la montada', pasos: ['El brazo queda cruzado contra su propio cuello. Tu cabeza lo mantiene ahí.', 'Bajás de la montada sin soltar el abrazo.', 'De costado, el pecho baja y el espacio desaparece hasta que tapea.'] },
    cadena: { cinturon: 'negro', nombre: 'Cadena: barrido, kimura y triángulo', pasos: ['Empezás por el barrido de cadera, que conocés desde el blanco.', 'Apoya la mano para no caer y ese brazo te ofrece la kimura.', 'Defiende la kimura y tu pierna sube al triángulo.', 'Cerrás. Cada defensa te abrió el ataque siguiente.'] },
    'norte-sur': { cinturon: 'negro', nombre: 'Estrangulación norte-sur', pasos: ['Desde los cien kilos rodeás la cabeza hasta quedar al revés, con el cuello abrazado.', 'La cadera baja, el hombro cierra y la presión la hace el peso. Tapea.'] },
  },
  fuentes: [
    ['Los movimientos en 3D', 'GrappleMap, una base de datos libre (dominio público) de posiciones de grappling sin kimono. Muestra la forma de manual de cada técnica, dibujada a mano y no capturada de luchadores reales.', 'https://github.com/Eelis/GrappleMap'],
    ['Tiempos y edades mínimas', 'Reglas de graduación de la IBJJF, según el resumen de Wikipedia. Cada academia puede pedir más.', 'https://en.wikipedia.org/wiki/Brazilian_jiu-jitsu_ranking_system'],
    ['Los datos de lesiones', 'Encuesta a 1.140 practicantes de 62 países.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8721390'],
    ['Los dilemas', 'Son una mirada, no un reglamento. El reparto de técnicas por cinturón también: en tu academia puede ser otro.', ''],
  ],
};
