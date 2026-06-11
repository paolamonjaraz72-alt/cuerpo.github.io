const datos = {
cerebro: {nombre:"Cerebro",sub:"Centro de control",que:"Órgano principal del sistema nervioso. Masa gelatinosa protegida por el cráneo.",para:"Controla pensamientos, memoria, emociones y movimientos. Regula respiración, latidos y temperatura. Procesa los 5 sentidos.",datos:["Pesa 1.4 kg, usa 20% de energía","86 mil millones de neuronas","Genera 25 watts de electricidad"]},
corazon: {nombre:"Corazón",sub:"Bomba del cuerpo",que:"Órgano muscular hueco con 4 cavidades: 2 aurículas y 2 ventrículos.",para:"Bombea sangre oxigenada a todo el cuerpo. Late 100,000 veces al día. Envía nutrientes y recoge desechos como CO2.",datos:["Bombea 7,500 litros diario","Late 70-100 veces por minuto","Sonido 'lub-dub' son las válvulas"]},
pulmon_der: {nombre:"Pulmón Derecho",sub:"Intercambio de oxígeno",que:"Órgano esponjoso con 3 lóbulos: superior, medio e inferior.",para:"Intercambia oxígeno por dióxido de carbono en alvéolos. Es 10% más grande que el izquierdo por el corazón.",datos:["150 millones de alvéolos","Superficie = cancha de tenis","20,000 respiraciones al día"]},
pulmon_izq: {nombre:"Pulmón Izquierdo",sub:"Intercambio de gases",que:"Órgano respiratorio con 2 lóbulos y una incisura cardíaca.",para:"Oxigena sangre y elimina CO2. La incisura deja espacio para el corazón.",datos:["2 lóbulos vs 3 del derecho","150 millones de alvéolos","70 m² superficie total"]},
higado: {nombre:"Hígado",sub:"Laboratorio del cuerpo",que:"Órgano interno más grande, color marrón-rojizo, dividido en 2 lóbulos.",para:"Hace 500+ funciones: filtra sangre, produce bilis, guarda azúcar, desintoxica. Único órgano que se regenera solo.",datos:["Se regenera 70% si se corta","Produce 1 litro bilis diario","Filtra sangre cada 3 minutos"]},
estomago: {nombre:"Estómago",sub:"Digestión inicial",que:"Órgano muscular en forma de J con paredes gruesas. Capacidad 1-4 litros.",para:"Mezcla comida con ácido pH 1.5-3.5 y pepsina para digerir proteínas. Forma el quimo que pasa al intestino.",datos:["Produce 2-3 litros ácido diario","Ácido disuelve metal","Se renueva cada 3-6 días"]},
riñon_der: {nombre:"Riñón Derecho",sub:"Filtro de sangre",que:"Órgano en forma de frijol con 1 millón de nefronas filtrantes.",para:"Filtra sangre para hacer orina. Regula presión, produce hormona para glóbulos rojos y activa vitamina D.",datos:["Filtra 180 litros diario","Produce 1-2 litros orina","Está más abajo que el izquierdo"]},
medula: {nombre:"Médula Espinal",sub:"Cable del cuerpo",que:"Cordón nervioso dentro de la columna vertebral desde cerebro hasta zona lumbar.",para:"Transmite mensajes entre cerebro y cuerpo. Controla reflejos sin que el cerebro participe.",datos:["Mide 45 cm de largo","31 pares de nervios","Protegida por 3 meninges"]},
nervios: {nombre:"Nervios",sub:"Red de comunicación",que:"Cables delgados que salen de la médula espinal y cerebro hacia todo el cuerpo.",para:"Llevan órdenes del cerebro a músculos y sensaciones del cuerpo al cerebro. Velocidad hasta 120 m/s.",datos:["100 mil millones de neuronas","Velocidad 120 m/s","Nervio ciático más largo"]},
pectoral: {nombre:"Pectoral Mayor",sub:"Músculo del pecho",que:"Músculo grande y plano en forma de abanico que cubre el pecho.",para:"Mueve brazo hacia el pecho, lo rota y eleva. Principal para flexiones de pecho.",datos:["Músculo más fuerte del torso","2 cabezas: clavicular y esternal","Se usa para empujar"]},
biceps: {nombre:"Bíceps Braquial",sub:"Flexor del brazo",que:"Músculo de 2 cabezas en parte frontal del brazo entre hombro y codo.",para:"Flexiona codo y gira palma hacia arriba. Músculo más famoso para mostrar fuerza.",datos:["2 cabezas = su nombre","Se contrae 2 millones veces/día","Músculo estético por excelencia"]},
abdominales: {nombre:"Recto Abdominal",sub:"Músculos del abdomen",que:"Músculo largo desde pubis hasta costillas. Dividido en 'cuadritos'.",para:"Mantiene postura, protege órganos, permite doblar tronco. Forma 'six pack' con poca grasa.",datos:["4 pares de cuadritos","3 capas de músculo","Se marca con baja grasa corporal"]},
cuadriceps: {nombre:"Cuádriceps",sub:"Músculo del muslo",que:"Grupo de 4 músculos grandes en la parte frontal del muslo.",para:"Extiende la rodilla para caminar, correr, saltar y subir escaleras. Músculo más fuerte de la pierna.",datos:["4 músculos en uno","Soporta peso al caminar","Músculo más grande del cuerpo"]},
gemelos: {nombre:"Gemelos",sub:"Músculo de la pantorrilla",que:"2 músculos en la parte trasera de la pierna, debajo de la rodilla.",para:"Permite ponerse de puntitas y empujar al caminar/correr. Da impulso para saltar.",datos:["Calambres nocturnos comunes","Tendón de Aquiles se inserta aquí","Músculo de explosividad"]},
traquea: {nombre:"Tráquea",sub:"Tubo del aire",que:"Tubo de 10-12 cm con 16-20 anillos de cartílago en forma de C.",para:"Lleva aire desde nariz/boca hasta bronquios. Cilios y moco atrapan polvo y bacterias.",datos:["16-20 anillos cartílago","Cilios mueven moco arriba","Traqueotomía salva vidas"]},
bronquios: {nombre:"Bronquios",sub:"Ramas del aire",que:"2 tubos grandes que se ramifican como árbol dentro de cada pulmón.",para:"Distribuyen aire a todos los lóbulos. Se hacen más pequeños hasta bronquiolos y alvéolos.",datos:["Derecho más vertical","23 divisiones en ramas","Asma inflama bronquios"]},
diafragma: {nombre:"Diafragma",sub:"Músculo de respiración",que:"Músculo en forma de cúpula que separa tórax de abdomen.",para:"Al contraerse baja y agranda tórax para que entre aire. Al relajarse sube y expulsa aire.",datos:["Baja 1.5 cm al inhalar","Hipo es espasmo involuntario","Músculo involuntario"]},
fosas_nasales: {nombre:"Fosas Nasales",sub:"Entrada de aire",que:"Cavidades dentro de la nariz recubiertas de vellos y moco.",para:"Filtran, calientan y humedecen el aire antes de llegar a pulmones. Contienen receptores del olfato.",datos:["Filtran 99% partículas","Calientan aire a 37°C","Contienen 10 millones de receptores"]},
boca: {nombre:"Boca",sub:"Inicio digestión",que:"Cavidad con dientes, lengua y glándulas salivales.",para:"Tritura alimentos, mezcla con saliva y forma bolo alimenticio. Inicio de digestión química con enzima amilasa.",datos:["32 dientes en adulto","Saliva produce 1.5 litros día","Lengua tiene 10,000 papilas"]},
esofago: {nombre:"Esófago",sub:"Tubo de comida",que:"Tubo muscular de 25 cm que conecta garganta con estómago.",para:"Transporta comida mediante peristaltismo. Esfínteres evitan reflujo ácido al estómago.",datos:["25 cm de largo","Comida tarda 2-6 segundos","Funciona incluso boca abajo"]},
vesicula: {nombre:"Vesícula Biliar",sub:"Reserva de bilis",que:"Órgano pequeño en forma de pera debajo del hígado.",para:"Almacena bilis concentrada. Libera bilis al intestino cuando comes grasas para digerirlas.",datos:["Almacena 50 ml bilis","Bilis verde-amarilla","Se puede vivir sin ella"]},
pancreas: {nombre:"Páncreas",sub:"Doble función",que:"Órgano alargado detrás del estómago con cabeza, cuerpo y cola.",para:"Produce enzimas digestivas y hormonas insulina/glucagón para controlar azúcar en sangre.",datos:["1.5 litros jugo diario","Sin insulina = diabetes","15 cm de largo"]},
intestino_delgado: {nombre:"Intestino Delgado",sub:"Absorción nutrientes",que:"Tubo enrollado de 7 metros con millones de vellosidades.",para:"Absorbe 90% nutrientes: glucosa, aminoácidos, grasas, vitamins. Superficie 250 m².",datos:["7 metros de largo","250m² por vellosidades","Flora bacteriana buena"]},
intestino_grueso: {nombre:"Intestino Grueso",sub:"Desecho de alimentos",que:"Conducto final que procesa los restos indigeribles de comida.",para:"Absorbe agua y sales minerales, compactando los residuos para formar las heces.",datos:["Mide 1.5 metros de largo","Aloja bacterias benéficas","Se conecta con el recto"]},
aorta: {nombre:"Aorta",sub:"Arteria principal",que:"Arteria más grande del cuerpo, paredes gruesas y elásticas.",para:"Reparte sangre oxigenada a alta presión a todo el cuerpo. Su elasticidad absorbe presión del corazón.",datos:["Diámetro de 2.5 cm","Presión de 120 mmHg","5 litros de sangre por minuto"]},
arterias: {nombre:"Arterias",sub:"Llevan sangre oxigenada",que:"Vasos de paredes gruesas y musculares que salen del corazón.",para:"Llevan sangre rica en oxígeno a todos los tejidos. Arterias coronarias alimentan al corazón.",datos:["Pared muscular gruesa","Pulso se siente aquí","Se contraen regulando la presión"]},
venas: {nombre:"Venas",sub:"Regresan sangre",que:"Vasos de paredes delgadas con válvulas internas.",para:"Llevan sangre sin oxígeno de vuelta al corazón. Válvulas evitan que la sangre baje por gravedad.",datos:["Pared delgada flexible","Válvulas cada 4 cm","95% de la sangre está en venas"]},
testiculos: {nombre:"Testículos",sub:"Glándulas masculinas",que:"Son las glándulas sexuales masculinas alojadas dentro del escroto.",para:"Se encargan de producir los espermatozoides y de liberar la hormona testosterona.",datos:["Producen millones de espermatozoides al día","Son muy sensibles a los cambios de temperatura"]},
pene: {nombre:"Pene",sub:"Órgano cilíndrico",que:"Órgano genital externo masculino utilizado para la reproducción y la micción.",para:"Permite la salida de la orina y la transferencia de los espermatozoides hacia el aparato femenino.",datos:["Está compuesto por tejido esponjoso","Se llena de sangre durante la erección"]},
prostata: {nombre:"Próstata",sub:"Glándula de soporte",que:"Glándula del tamaño de una nuez ubicada justo debajo de la vejiga.",para:"Produce el líquido seminal que nutre, protege y ayuda a transportar a los espermatozoides.",datos:["Crece de forma natural con la edad","Rodea la primera sección de la uretra"]},
ovarios: {nombre:"Ovarios",sub:"Glándulas femeninas",que:"Son dos órganos con forma de almendra encargados de producir los óvulos.",para:"Producen y liberan un óvulo maduro cada mes y generan estrógeno y progesterona.",datos:["Se alternan cada mes para ovular","Contienen todos los óvulos desde el nacimiento"]},
trompas: {nombre:"Trompas de Falopio",sub:"Conductos de paso",que:"Son dos tubos delgados que conectan directamente los ovarios con el útero.",para:"Transportan el óvulo y es el lugar exacto donde ocurre la fertilización con el espermatozoide.",datos:["Miden entre 10 y 12 cm de largo","Tienen diminutos cilios que empujan al óvulo"]},
utero: {nombre:"Útero (Matriz)",sub:"Órgano muscular hueco",que:"Es una bolsa elástica con forma de pera invertida hecha de un músculo muy fuerte.",para:"Alberga, protege y alimenta al bebé en desarrollo durante los 9 meses de embarazo.",datos:["Se expande hasta 500 veces su tamaño original","Su capa interna se descama cada mes en la menstruación"]},
cervix: {nombre:"Cuello Uterino (Cérvix)",sub:"Base del útero",que:"Es la parte más baja del útero que conecta directamente con el canal vaginal.",para:"Actúa como una barrera de seguridad y se dilata 10 centímetros durante el parto.",datos:["Produce moco cervical que cambia según el ciclo","Es un canal muy estrecho y firme"]},
vagina: {nombre:"Vagina",sub:"Conducto elástico",que:"Es el canal tubular y húmedo que va desde el cuello uterino hacia el exterior.",para:"Sirve como canal de nacimiento para el bebé y como vía de salida para el flujo menstrual.",datos:["Tiene un pH ácido natural para protegerse de infecciones","Es sumamente flexible"]}
};

function cambiarSistema(sistema, boton) {
  document.querySelectorAll('.btn').forEach(b => b.classList.remove('activo'));
  boton.classList.add('activo');

  document.querySelectorAll('.figura > div').forEach(div => div.classList.add('oculto'));
  document.getElementById('contenedor-' + sistema).classList.remove('oculto');

  actualizarBarra(sistema);

  document.getElementById('nombre-organo').textContent = "Selecciona un órgano";
  document.getElementById('sub-organo').textContent = "Haz clic en el cuerpo o la lista inferior";
  document.getElementById('que-es').textContent = "Toca cualquier órgano para ver su descripción completa.";
  document.getElementById('para-que').textContent = "Cada órgano cumple funciones vitales para tu cuerpo.";
  document.getElementById('datos-organo').innerHTML = "<li>Selecciona un órgano de color</li>";
}

function mostrarOrgano(nombre) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('activo'));

  const chipCorrespondiente = document.getElementById(`chip-${nombre}`);
  if(chipCorrespondiente) chipCorrespondiente.classList.add('activo');

  const d = datos[nombre];
  if(d) {
    document.getElementById('nombre-organo').textContent = d.nombre;
    document.getElementById('sub-organo').textContent = d.sub;
    document.getElementById('que-es').textContent = d.que;
    document.getElementById('para-que').textContent = d.para;
    document.getElementById('datos-organo').innerHTML = d.datos.map(x => `<li>${x}</li>`).join('');
  }
}

function actualizarBarra(sistema) {
  const organosPorSistema = {
    completo: ['cerebro', 'corazon', 'pulmon_der', 'higado', 'estomago', 'riñon_der'],
    nervioso: ['cerebro', 'medula', 'nervios'],
    muscular: ['pectoral', 'biceps', 'abdominales', 'cuadriceps', 'gemelos'],
    respiratorio: ['fosas_nasales', 'traquea', 'bronquios', 'pulmon_der', 'pulmon_izq', 'diafragma'],
    digestivo: ['boca', 'esofago', 'estomago', 'higado', 'vesicula', 'pancreas', 'intestino_delgado', 'intestino_grueso'],
    circulatorio: ['corazon', 'aorta', 'arterias', 'venas'],
    masculino: ['testiculos', 'pene', 'prostata'],
    femenino: ['trompas', 'ovarios', 'utero', 'cervix', 'vagina']
  };
  const lista = organosPorSistema[sistema] || organosPorSistema.completo;
  const html = lista.map(o => {
    const nombre = datos[o] ? datos[o].nombre : o;
    return `<div class="chip" id="chip-${o}" onclick="mostrarOrgano('${o}')">${nombre}</div>`;
  }).join('');
  document.getElementById('lista-organos').innerHTML = html;
}

// CONFIGURACIÓN DE BIENVENIDA AL INICIAR
actualizarBarra('completo');
document.getElementById('nombre-organo').textContent = "¡Bienvenido al Atlas!";
document.getElementById('sub-organo').textContent = "Explora la anatomía humana interactiva";
document.getElementById('que-es').textContent = "Este atlas te permite conocer a fondo el funcionamiento de los sistemas de nuestro cuerpo. Selecciona cualquier botón de arriba para cambiar de sistema.";
document.getElementById('para-que').textContent = "Haz clic directamente sobre las partes del dibujo o utiliza los botones interactivos de la barra inferior para desplegar toda la información médica.";
document.getElementById('datos-organo').innerHTML = "<li>Interactivo 10/10</li><li>Información detallada por órgano</li><li>Sistemas Masculino y Femenino incluidos</li>";