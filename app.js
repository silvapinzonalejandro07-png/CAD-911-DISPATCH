/* app.js - Lógica del Sistema de Despacho 911 (Colombia) */

// ==========================================
// 1. DICCIONARIOS Y CATÁLOGOS OFICIALES
// ==========================================

const CODIGOS_9 = {
    "9-01": { desc: "Homicidio", priority: 1, agency: "ponal" },
    "9-02": { desc: "Secuestro", priority: 1, agency: "ponal" },
    "9-03": { desc: "Rapto Secuestro simple", priority: 1, agency: "ponal" },
    "9-04": { desc: "Hurto Calificado", priority: 1, agency: "ponal" },
    "9-05": { desc: "Atraco", priority: 1, agency: "ponal" },
    "9-06": { desc: "Violación Carnal", priority: 1, agency: "ponal" },
    "9-07": { desc: "Asalto a Instalación Ponal", priority: 1, agency: "ponal" },
    "9-08": { desc: "Hurto Simple o Raponaso", priority: 2, agency: "ponal" },
    "9-09": { desc: "Exhibiciones Obscenas", priority: 3, agency: "ponal" },
    "9-10": { desc: "Lesiones Personales", priority: 2, agency: "ponal" },
    "9-11": { desc: "Disparos", priority: 1, agency: "ponal" },
    "9-12": { desc: "Daños en propiedad pública", priority: 2, agency: "ponal" },
    "9-13": { desc: "Vehículo Hurtado", priority: 2, agency: "ponal" },
    "9-14": { desc: "Vehículo Abandonado", priority: 3, agency: "ponal" },
    "9-15": { desc: "Persona tratando de entrar", priority: 1, agency: "ponal" },
    "9-16": { desc: "Persona Sospechosa", priority: 2, agency: "ponal" },
    "9-17": { desc: "Suicidio", priority: 1, agency: "crue" },
    "9-18": { desc: "Intento de suicidio", priority: 1, agency: "crue" },
    "9-19": { desc: "Persona Pidiendo auxilio", priority: 1, agency: "ponal" },
    "9-20": { desc: "Desvalijadores en acción", priority: 2, agency: "ponal" },
    "9-21": { desc: "Violación de domicilio", priority: 2, agency: "ponal" },
    "9-22": { desc: "Narcóticos", priority: 2, agency: "ponal" },
    "9-23": { desc: "Vagancia", priority: 4, agency: "ponal" },
    "9-24": { desc: "Enfermo", priority: 3, agency: "crue" },
    "9-25": { desc: "Maternidad", priority: 2, agency: "crue" },
    "9-26": { desc: "Embriaguez", priority: 3, agency: "ponal" },
    "9-27": { desc: "Quemas en vías Públicas", priority: 2, agency: "bomberos" },
    "9-28": { desc: "Inundación", priority: 1, agency: "bomberos" },
    "9-29": { desc: "Explosión", priority: 1, agency: "bomberos" },
    "9-30": { desc: "Derrumbes", priority: 1, agency: "bomberos" },
    "9-31": { desc: "Incendios", priority: 1, agency: "bomberos" },
    "9-32": { desc: "Alteración tranquilidad pública", priority: 3, agency: "ponal" },
    "9-33": { desc: "Delincuente capturado", priority: 2, agency: "ponal" },
    "9-34": { desc: "Riña (describa tipo)", priority: 2, agency: "ponal" },
    "9-35": { desc: "Comprueba queja", priority: 3, agency: "ponal" },
    "9-36": { desc: "Persona atendida en la vía", priority: 2, agency: "crue" },
    "9-37": { desc: "Animal extraviado", priority: 4, agency: "civil" },
    "9-38": { desc: "Animal en peligro", priority: 3, agency: "bomberos" },
    "9-39": { desc: "Mordedura de animal", priority: 2, agency: "crue" },
    "9-40": { desc: "Actos trav. vía pública", priority: 3, agency: "ponal" },
    "9-41": { desc: "Demencia", priority: 2, agency: "crue" },
    "9-42": { desc: "Accidente de tránsito", priority: 2, agency: "transit" },
    "9-43": { desc: "Congestión vehicular", priority: 3, agency: "transit" },
    "9-44": { desc: "Manifestaciones", priority: 2, agency: "ponal" },
    "9-45": { desc: "Motines", priority: 1, agency: "ponal" },
    "9-46": { desc: "Remisión de valores", priority: 3, agency: "ponal" },
    "9-47": { desc: "Alarma", priority: 2, agency: "ponal" },
    "9-48": { desc: "Propaganda Subversiva", priority: 2, agency: "ponal" },
    "9-49": { desc: "Cuenta", priority: 4, agency: "ponal" },
    "9-50": { desc: "Acción Subversiva", priority: 1, agency: "ponal" },
    "9-51": { desc: "Invasiones", priority: 2, agency: "ponal" },
    "9-52": { desc: "Abandono de menores", priority: 2, agency: "ponal" },
    "9-53": { desc: "Muerte Natural", priority: 3, agency: "crue" },
    "9-54": { desc: "Conduzca retenido", priority: 2, agency: "ponal" },
    "9-55": { desc: "Abuso de confianza", priority: 3, agency: "ponal" },
    "9-56": { desc: "Acaparamiento y especulación", priority: 3, agency: "ponal" },
    "9-57": { desc: "Actos contra símbolos patrios", priority: 3, agency: "ponal" },
    "9-58": { desc: "Actos contra recursos naturales", priority: 2, agency: "civil" },
    "9-59": { desc: "Asonada", priority: 1, agency: "ponal" },
    "9-60": { desc: "Saboteo espacio público", priority: 2, agency: "ponal" },
    "9-61": { desc: "Desacato e irrespeto a la autoridad", priority: 2, agency: "ponal" },
    "9-62": { desc: "Estafa", priority: 3, agency: "ponal" },
    "9-63": { desc: "Extorsión", priority: 1, agency: "ponal" },
    "9-64": { desc: "Función indebida espacio público", priority: 3, agency: "ponal" },
    "9-65": { desc: "Fuga detenidos o presos", priority: 1, agency: "ponal" },
    "9-66": { desc: "Mendicidad injustificada", priority: 4, agency: "ponal" },
    "9-67": { desc: "Menor establecimiento público", priority: 3, agency: "ponal" },
    "9-68": { desc: "Pandilla Juvenil", priority: 2, agency: "ponal" },
    "9-69": { desc: "Porte ilegal de armas", priority: 1, agency: "ponal" },
    "9-70": { desc: "Actos de sabotaje a", priority: 1, agency: "ponal" },
    "9-71": { desc: "Uso ilegal de prendas de FFMM", priority: 2, agency: "ponal" },
    "9-72": { desc: "Suplantación de autoridad", priority: 2, agency: "ponal" },
    "9-73": { desc: "Daños en servicio público", priority: 2, agency: "ponal" },
    "9-74": { desc: "Construcción amenazas ruinas", priority: 2, agency: "bomberos" },
    "9-75": { desc: "Contrabando", priority: 2, agency: "ponal" },
    "9-76": { desc: "Persona desaparecida", priority: 2, agency: "ponal" },
    "9-77": { desc: "Vehículo recuperado", priority: 3, agency: "ponal" },
    "9-78": { desc: "Hallazgo elemento explosivo", priority: 1, agency: "bomberos" },
    "9-79": { desc: "Recuperación de elemento", priority: 3, agency: "ponal" },
    "9-80": { desc: "Otros delitos", priority: 3, agency: "ponal" },
    "9-81": { desc: "Policía cívica", priority: 4, agency: "ponal" },
    "9-82": { desc: "Aborto", priority: 3, agency: "crue" },
    "9-83": { desc: "Prostitución", priority: 3, agency: "ponal" },
    "9-84": { desc: "Perturbación", priority: 3, agency: "ponal" },
    "9-85": { desc: "Moneda Falsa", priority: 3, agency: "ponal" },
    "9-86": { desc: "Cohecho o concusión", priority: 2, agency: "ponal" },
    "9-87": { desc: "Uso ilícito de comunicaciones", priority: 2, agency: "ponal" },
    "9-88": { desc: "Inundación de basuras", priority: 3, agency: "bomberos" },
    "9-89": { desc: "Carretera bloqueada", priority: 2, agency: "transit" },
    "9-90": { desc: "Hallazgo de cadáveres", priority: 1, agency: "ponal" },
    "9-91": { desc: "Accidente Ferroviario", priority: 1, agency: "bomberos" },
    "9-92": { desc: "Accidente de aviación", priority: 1, agency: "bomberos" },
    "9-93": { desc: "Desbordamiento de río", priority: 1, agency: "civil" },
    "9-94": { desc: "Contaminación de río", priority: 2, agency: "civil" },
    "9-95": { desc: "Tala de bosque", priority: 2, agency: "civil" },
    "9-96": { desc: "Pesca Ilícita", priority: 3, agency: "civil" },
    "9-97": { desc: "Abigeato", priority: 2, agency: "ponal" },
    "9-98": { desc: "Con perifoneo", priority: 4, agency: "ponal" },
    "9-99": { desc: "Asistencia Militar", priority: 1, agency: "ponal" }
};

const CODIGOS_5 = {
    "5-01": "Recepción mala",
    "5-02": "Recepción buena",
    "5-03": "Suspenda comunicación",
    "5-04": "Entendido",
    "5-05": "Pase el comunicado",
    "5-06": "Ocupado, por favor espere",
    "5-07": "Fuera de servicio",
    "5-08": "Disponible para servicio",
    "5-09": "Repita el comunicado",
    "5-10": "Para casos de urgencia",
    "5-11": "Farmacia disponible",
    "5-12": "Informe novedades",
    "5-13": "Alerta observe orden",
    "5-14": "Hora exacta",
    "5-15": "Nombres y Grados",
    "5-16": "Indicativo",
    "5-17": "Termine misión",
    "5-18": "Preséntese en...",
    "5-19": "Informe personal y servicio",
    "5-20": "Lugar de ubicación",
    "5-21": "Llame por teléfono",
    "5-22": "Anulo comunicado",
    "5-23": "Llegue al lugar indicado",
    "5-24": "Misión cumplida",
    "5-25": "Permiso para comunicarse",
    "5-26": "Permiso concedido",
    "5-27": "Reunión urgente",
    "5-28": "No hay otra unidad haga 538",
    "5-29": "Cumplida orden",
    "5-30": "No reglamentado",
    "5-31": "Miembro Ponal enfermo",
    "5-32": "Apoyo urgente miembro Ponal",
    "5-33": "Emergencia",
    "5-34": "Alarma General",
    "5-35": "Informe confidencial",
    "5-36": "Controles salida ciudad",
    "5-37": "Apoya Policía Judicial",
    "5-38": "Rodeen la zona",
    "5-39": "Miembro Ponal muerto",
    "5-40": "Miembro Ponal en 532",
    "5-41": "Comienzo turno",
    "5-42": "Fin turno",
    "5-43": "Deje jefe turno",
    "5-44": "Recoja jefe turno",
    "5-45": "Deje tripulante",
    "5-46": "Recoja tripulante",
    "5-47": "Que misión cumple",
    "5-48": "Rectifico",
    "5-49": "Como se escucha",
    "5-50": "Vehículo ponal accidentado",
    "5-51": "Se requiere grúa urgente",
    "5-52": "Se requiere carro",
    "5-53": "Se requiere patrulla vigilancia",
    "5-54": "Caso de tránsito",
    "5-55": "Requiere carro taller",
    "5-56": "Policía Judicial",
    "5-57": "Bomberos",
    "5-58": "Comisario inspector",
    "5-59": "Requiere escolta",
    "5-60": "Afirmativo",
    "5-61": "Negativo",
    "5-62": "Cambie su ubicación",
    "5-63": "Comunicado equivocado",
    "5-64": "Interferencia",
    "5-65": "Refuerzo urgente",
    "5-66": "Un momento",
    "5-67": "Gracias",
    "5-68": "Misión confidencial",
    "5-69": "Grupo de rescate",
    "5-70": "Asuma mando",
    "5-71": "Goes",
    "5-72": "Copes",
    "5-73": "Grupo Antisubversión",
    "5-74": "Grupo Antisecuestro",
    "5-75": "Grupo Antinarcóticos",
    "5-76": "Grupo Sangre",
    "5-77": "Grupo Automotores",
    "5-78": "Grupo Investigación general",
    "5-79": "Escuadrón Motorizado",
    "5-80": "Escuadrón Carabineros",
    "5-81": "Chaleco Antibalas",
    "5-82": "Armamento alcance",
    "5-83": "Armamento repetición",
    "5-84": "Equipo Antimotín",
    "5-85": "Equipo Antigás",
    "5-86": "Equipo de invierno",
    "5-87": "Equipo de iluminación",
    "5-88": "Escaleras y manillas",
    "5-89": "Patrulla del Ejercito",
    "5-90": "Carro Bomba",
    "5-91": "Destino",
    "5-92": "Tiempo estimado objetivo",
    "5-93": "A Buen tiempo sobre blanco",
    "5-93B": "Mal tiempo sobre blanco",
    "5-94": "Requiere evacuar personal",
    "5-95": "Abandono objetivo",
    "5-96": "Regreso falla mecánica",
    "5-97": "Enemigo reconocido",
    "5-98": "Entrada caliente",
    "5-99": "Bajas enemigo"
};

const CIUDADES_COLOMBIA = [
    "Bogotá", "Medellín", "Cali", "Barranquilla", "Cartagena", "Bucaramanga", 
    "Cúcuta", "Pereira", "Ibagué", "Santa Marta", "Villavicencio", "Bello", 
    "Soledad", "Valledupar", "Montería", "Pastos", "Manizales", "Neiva", 
    "Buenaventura", "Soacha", "Armenia", "Sincelejo", "Popayán", "Floridablanca", 
    "Palmira", "Itagüí", "Ciénaga", "Quibdó", "Riohacha", "Tunja", "Florencia", 
    "Yopal", "Arauca", "Mocoa", "San Andrés", "Mitú", "Inírida", "Puerto Carreño", "Leticia"
];

// Coordenadas predeterminadas por ciudad para reubicación de mapa por defecto
const COORDENADAS_CIUDADES = {
    "Bogotá": [4.624335, -74.063644],
    "Medellín": [6.244203, -75.581211],
    "Cali": [3.451647, -76.531985],
    "Barranquilla": [10.96854, -74.78132],
    "Cartagena": [10.391049, -75.479426],
    "Bucaramanga": [7.119896, -73.122741],
    "Cúcuta": [7.893907, -72.507821],
    "Pereira": [4.808717, -75.690601],
    "Ibagué": [4.438645, -75.232236],
    "Santa Marta": [11.24079, -74.19904],
    "Villavicencio": [4.142002, -73.626643],
    "Tunja": [5.53528, -73.36778],
    "Florencia": [1.6139, -75.6128],
    "Yopal": [5.33775, -72.39586],
    "Arauca": [7.09028, -70.75917],
    "Mocoa": [1.14917, -76.64917],
    "San Andrés": [12.58472, -81.70056],
    "Mitú": [1.19833, -70.17333],
    "Inírida": [3.86528, -67.92389],
    "Puerto Carreño": [6.18917, -67.48583],
    "Leticia": [-4.21528, -69.94056]
};

// ==========================================
// 2. SISTEMA DE AUDIO (WEB AUDIO API)
// ==========================================

let audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playSound(type) {
    try {
        const volumeSetting = parseFloat(document.getElementById('set-vol-sounds')?.value || "0.7");
        if (volumeSetting <= 0) return;

        const ctx = getAudioContext();
        const mainGain = ctx.createGain();
        mainGain.gain.setValueAtTime(volumeSetting, ctx.currentTime);
        mainGain.connect(ctx.destination);

        if (type === 'incoming') {
            // Tono de teléfono oscilante (Llamada entrante)
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const ringGain = ctx.createGain();
            
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(440, ctx.currentTime); // LA
            
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(480, ctx.currentTime);
            
            ringGain.gain.setValueAtTime(0, ctx.currentTime);
            // Simular el patrón de repique de teléfono
            ringGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);
            ringGain.gain.setValueAtTime(0.5, ctx.currentTime + 0.8);
            ringGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.0);
            
            osc1.connect(ringGain);
            osc2.connect(ringGain);
            ringGain.connect(mainGain);
            
            osc1.start();
            osc2.start();
            osc1.stop(ctx.currentTime + 1.2);
            osc2.stop(ctx.currentTime + 1.2);

        } else if (type === 'dispatch') {
            // Squelch de radio seguido de tono de despacho dual
            // 1. Ruido blanco (Static squelch)
            const bufferSize = ctx.sampleRate * 0.25; // 0.25 seg de ruido
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            
            const noiseFilter = ctx.createBiquadFilter();
            noiseFilter.type = 'bandpass';
            noiseFilter.frequency.value = 1000;
            noiseFilter.Q.value = 1.0;
            
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.3, ctx.currentTime);
            noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
            
            noise.connect(noiseFilter);
            noiseFilter.connect(noiseGain);
            noiseGain.connect(mainGain);
            noise.start();

            // 2. Tono de Alerta Dual (inicia tras el squelch)
            const alertTime = ctx.currentTime + 0.25;
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const alertGain = ctx.createGain();
            
            osc1.frequency.setValueAtTime(880, alertTime);
            osc2.frequency.setValueAtTime(940, alertTime);
            
            alertGain.gain.setValueAtTime(0, ctx.currentTime);
            alertGain.gain.setValueAtTime(0.4, alertTime);
            alertGain.gain.exponentialRampToValueAtTime(0.001, alertTime + 0.6);
            
            osc1.connect(alertGain);
            osc2.connect(alertGain);
            alertGain.connect(mainGain);
            
            osc1.start(alertTime);
            osc2.start(alertTime);
            osc1.stop(alertTime + 0.7);
            osc2.stop(alertTime + 0.7);

        } else if (type === 'siren') {
            // Sirena de emergencia oscilante de prioridad 1 (3 segundos)
            const duration = 2.5;
            const osc = ctx.createOscillator();
            const sirenGain = ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(500, ctx.currentTime);
            
            // Frecuencia oscila arriba y abajo repetidamente
            for (let t = 0; t < duration; t += 0.5) {
                osc.frequency.linearRampToValueAtTime(800, ctx.currentTime + t + 0.25);
                osc.frequency.linearRampToValueAtTime(400, ctx.currentTime + t + 0.5);
            }
            
            // Filtro paso bajo para suavizar el diente de sierra
            const lowpass = ctx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.setValueAtTime(1200, ctx.currentTime);
            
            sirenGain.gain.setValueAtTime(0, ctx.currentTime);
            sirenGain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1);
            sirenGain.gain.setValueAtTime(0.3, ctx.currentTime + duration - 0.2);
            sirenGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);
            
            osc.connect(lowpass);
            lowpass.connect(sirenGain);
            sirenGain.connect(mainGain);
            
            osc.start();
            osc.stop(ctx.currentTime + duration);

        } else if (type === 'beep') {
            // Beep corto de confirmación
            const osc = ctx.createOscillator();
            const beepGain = ctx.createGain();
            
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            
            beepGain.gain.setValueAtTime(0.3, ctx.currentTime);
            beepGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
            
            osc.connect(beepGain);
            beepGain.connect(mainGain);
            
            osc.start();
            osc.stop(ctx.currentTime + 0.15);
        }
    } catch (e) {
        console.error("Error al reproducir audio:", e);
    }
}

// ==========================================
// 3. BASE DE DATOS Y ESTADO GLOBAL (LOCAL / NUBE)
// ==========================================

const DATABASE_KEY = "DISPA_database_v1";

let state = {
    settings: {
        softwareName: "SISTEMA INTEGRADO DE DESPACHO 911 - COLOMBIA",
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Escudo_de_la_Polic%C3%ADa_Nacional_de_Colombia.svg",
        defaultCity: "Bogotá",
        volume: "0.7",
        firebaseConfig: null
    },
    users: {},
    incidents: {},
    units: {}
};

let currentUser = null;
let currentTab = 'page-dispatch';
let isCloudMode = false;
let dbRef = null; // Referencia Firebase

// Unidades base por defecto si no existen
const DEFAULT_UNITS = {
    "PONAL-101": { id: "PONAL-101", name: "Patrulla PONAL-101", agency: "ponal", status: "5-08", beat: "Sector Centro", currentIncidentId: "", timerStart: 0 },
    "PONAL-102": { id: "PONAL-102", name: "Patrulla PONAL-102", agency: "ponal", status: "5-08", beat: "Sector Norte", currentIncidentId: "", timerStart: 0 },
    "PONAL-103": { id: "PONAL-103", name: "Tránsito PONAL-103", agency: "transit", status: "5-08", beat: "Corredor Sur", currentIncidentId: "", timerStart: 0 },
    "BOMBEROS-B5": { id: "BOMBEROS-B5", name: "Máquina B-5 Bomberos", agency: "bomberos", status: "5-08", beat: "Estación Central", currentIncidentId: "", timerStart: 0 },
    "BOMBEROS-B1": { id: "BOMBEROS-B1", name: "Máquina B-1 Bomberos", agency: "bomberos", status: "5-08", beat: "Estación Norte", currentIncidentId: "", timerStart: 0 },
    "CRUE-201": { id: "CRUE-201", name: "Ambulancia CRUE-201", agency: "crue", status: "5-08", beat: "Hospital Local", currentIncidentId: "", timerStart: 0 },
    "CRUE-202": { id: "CRUE-202", name: "Ambulancia CRUE-202", agency: "crue", status: "5-08", beat: "Base Occidental", currentIncidentId: "", timerStart: 0 },
    "DEFENSA-01": { id: "DEFENSA-01", name: "Defensa Civil Unidad 1", agency: "civil", status: "5-08", beat: "Base Regional", currentIncidentId: "", timerStart: 0 }
};

// Generador de Funcionarios (1,000+ funcionarios para uso institucional)
function generateMockUsers() {
    const usersObj = {};
    
    // Crear el administrador base
    usersObj["admin"] = {
        username: "admin",
        password: "admin123",
        fullName: "Administrador TIC Gubernamental",
        code: "SYS-ADMIN",
        jobTitle: "Administrador TIC Gubernamental",
        role: "admin"
    };

    // Apellidos y Nombres Colombianos realistas
    const apellidos = ["Gómez", "Rodríguez", "Martínez", "Sánchez", "Pérez", "González", "Ramírez", "Torres", "Díaz", "Vargas", "Castro", "López", "Morales", "Silva", "Herrera", "Ortiz", "Muñoz", "Rojas", "Jiménez", "Moreno", "Gutiérrez", "Cardona", "Duque", "Montoya", "Medina", "Ortega"];
    const nombresM = ["Carlos", "Luis", "Juan", "Andrés", "Jorge", "José", "Diego", "Fernando", "Mario", "Gustavo", "Álvaro", "Santiago", "Mateo", "Sebastián", "Mauricio", "Camilo", "Daniel", "Oscar", "Javier", "Hernando"];
    const nombresF = ["María", "Ana", "Sandra", "Diana", "Claudia", "Patricia", "Lorena", "Carolina", "Martha", "Luz", "Paola", "Adriana", "Angela", "Liliana", "Gloria", "Olga", "Isabel", "Beatriz", "Yolanda", "Marta"];
    const rangos = ["Subintendente", "Intendente", "Patrullero", "Agente", "Coordinador", "Brigadista", "Operador"];

    // Generar 1020 usuarios
    for (let i = 100; i <= 1120; i++) {
        const esMasc = Math.random() > 0.5;
        const nombre = esMasc ? nombresM[Math.floor(Math.random() * nombresM.length)] : nombresF[Math.floor(Math.random() * nombresF.length)];
        const apellido1 = apellidos[Math.floor(Math.random() * apellidos.length)];
        const apellido2 = apellidos[Math.floor(Math.random() * apellidos.length)];
        const rango = rangos[Math.floor(Math.random() * rangos.length)];
        const fullName = `${rango} ${nombre} ${apellido1} ${apellido2}`;
        
        const username = `${nombre[0].toLowerCase()}${apellido1.toLowerCase().replace(/[^a-z]/g, '')}${i}`;
        const code = `OP-${i}`;
        
        let job = "Radio Operador";
        let role = "dispatcher";
        
        if (i % 5 === 0) {
            job = "Contestador de Línea";
            role = "taker";
        } else if (i % 12 === 0) {
            job = "Supervisor General";
            role = "supervisor";
        }

        usersObj[username] = {
            username: username,
            password: `p911_${username}`,
            fullName: fullName,
            code: code,
            jobTitle: job,
            role: role
        };
    }

    return usersObj;
}

// Carga Inicial del Estado
function loadInitialState() {
    const saved = localStorage.getItem(DATABASE_KEY);
    if (saved) {
        try {
            state = JSON.parse(saved);
        } catch (e) {
            console.error("Error al analizar base de datos local:", e);
        }
    }
    
    // Asegurar estructura
    if (!state.settings) state.settings = {};
    if (!state.settings.softwareName) state.settings.softwareName = "SISTEMA INTEGRADO DE DESPACHO 911 - COLOMBIA";
    if (!state.settings.logoUrl) state.settings.logoUrl = "https://upload.wikimedia.org/wikipedia/commons/e/e3/Escudo_de_la_Polic%C3%ADa_Nacional_de_Colombia.svg";
    if (!state.settings.defaultCity) state.settings.defaultCity = "Bogotá";
    if (!state.settings.volume) state.settings.volume = "0.7";
    
    if (!state.users || Object.keys(state.users).length < 10) {
        state.users = generateMockUsers();
    }
    
    if (!state.units || Object.keys(state.units).length === 0) {
        state.units = DEFAULT_UNITS;
    }
    
    if (!state.incidents) state.incidents = {};
    
    saveLocalState();
    
    // Si hay configuración de Firebase guardada, conectar
    if (state.settings.firebaseConfig) {
        initFirebase(state.settings.firebaseConfig);
    }
}

// Guardar Estado Local
function saveLocalState() {
    localStorage.setItem(DATABASE_KEY, JSON.stringify(state));
}

// Escribir cambios (Función genérica que decide Local vs Firebase)
function updateState(node, id, value) {
    if (isCloudMode && dbRef) {
        // Escritura en Firebase
        if (id) {
            dbRef.child(node).child(id).set(value);
        } else {
            dbRef.child(node).set(value);
        }
    } else {
        // Escritura Local
        if (id) {
            state[node][id] = value;
        } else {
            state[node] = value;
        }
        saveLocalState();
        renderCurrentView();
    }
}

function deleteFromState(node, id) {
    if (isCloudMode && dbRef) {
        dbRef.child(node).child(id).remove();
    } else {
        delete state[node][id];
        saveLocalState();
        renderCurrentView();
    }
}

// ==========================================
// 4. CONEXIÓN FIREBASE (REALTIME SYNC)
// ==========================================

function initFirebase(config) {
    if (!config || !config.databaseURL) return;
    
    document.getElementById('connection-status').innerText = "CONECTANDO...";
    document.getElementById('connection-status').className = "connection-badge offline";
    
    // Inyección de librerías Firebase compat
    if (typeof firebase === 'undefined') {
        const scriptApp = document.createElement('script');
        scriptApp.src = "https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js";
        scriptApp.onload = () => {
            const scriptDB = document.createElement('script');
            scriptDB.src = "https://www.gstatic.com/firebasejs/10.8.0/firebase-database-compat.js";
            scriptDB.onload = () => {
                connectToFirebaseInstance(config);
            };
            document.head.appendChild(scriptDB);
        };
        document.head.appendChild(scriptApp);
    } else {
        connectToFirebaseInstance(config);
    }
}

function connectToFirebaseInstance(config) {
    try {
        // Evitar doble inicialización de la misma app
        let app;
        if (firebase.apps.length === 0) {
            app = firebase.initializeApp(config);
        } else {
            app = firebase.app();
        }
        
        const database = firebase.database(app);
        dbRef = database.ref('/');
        
        isCloudMode = true;
        document.getElementById('connection-status').innerText = "SINCRO NUBE";
        document.getElementById('connection-status').className = "connection-badge";
        
        // Escuchar en tiempo real todos los nodos y actualizar el estado
        dbRef.on('value', (snapshot) => {
            const val = snapshot.val();
            if (val) {
                state.settings = val.settings || state.settings;
                state.incidents = val.incidents || {};
                state.units = val.units || {};
                state.users = val.users || {};
                
                // Aplicar configuraciones globales de inmediato
                applyGlobalSettings();
                renderCurrentView();
                
                // Sonido si hay incidentes nuevos en la nube que no estaban locales
                checkNewIncidentsAlert();
            } else {
                // Primer inicio en Firebase, subir datos actuales
                dbRef.set(state);
            }
        });
        
    } catch (e) {
        console.error("Error al conectar a Firebase:", e);
        isCloudMode = false;
        document.getElementById('connection-status').innerText = "ERROR NUBE";
        document.getElementById('connection-status').className = "connection-badge offline";
    }
}

let lastIncidentCount = 0;
function checkNewIncidentsAlert() {
    const activeIncidents = Object.values(state.incidents).filter(i => i.status === 'pendiente');
    if (activeIncidents.length > lastIncidentCount) {
        // Hay un nuevo incidente pendiente
        const newest = activeIncidents.sort((a,b) => b.timestamp - a.timestamp)[0];
        if (newest && newest.priority == 1) {
            playSound('siren');
        } else {
            playSound('dispatch');
        }
    }
    lastIncidentCount = activeIncidents.length;
}

function applyGlobalSettings() {
    document.getElementById('app-system-title').innerText = state.settings.softwareName;
    document.getElementById('login-system-title').innerText = state.settings.softwareName;
    
    document.getElementById('app-logo').src = state.settings.logoUrl;
    document.getElementById('login-logo').src = state.settings.logoUrl;
    
    // Rellenar controles del administrador
    if (document.activeElement !== document.getElementById('set-software-name')) {
        document.getElementById('set-software-name').value = state.settings.softwareName;
    }
    if (document.activeElement !== document.getElementById('set-logo-url')) {
        document.getElementById('set-logo-url').value = state.settings.logoUrl;
    }
}

// ==========================================
// 5. NAVEGACIÓN Y AUTENTICACIÓN
// ==========================================

function handleLogin(e) {
    e.preventDefault();
    const userIn = document.getElementById('login-username').value.trim();
    const passIn = document.getElementById('login-password').value;
    const roleIn = document.getElementById('login-role').value;
    
    const matched = state.users[userIn];
    
    if (matched && matched.password === passIn) {
        // Validar permisos mínimos según rol seleccionado
        if (matched.role !== 'admin' && matched.role !== roleIn && roleIn === 'admin') {
            alert("Acceso denegado: El usuario no cuenta con privilegios de Administrador.");
            return;
        }
        
        currentUser = matched;
        document.getElementById('login-screen').style.display = 'none';
        
        // Cargar información de cabecera
        document.getElementById('header-user-name').innerText = currentUser.fullName;
        document.getElementById('header-user-code').innerText = currentUser.code;
        document.getElementById('header-user-role').innerText = getRoleLabel(currentUser.role);
        
        // Ajustar visualización según rol
        adjustUIByRole();
        
        // Inicializar mapa y datos de la vista
        setTimeout(() => {
            initMap();
            renderCurrentView();
            // Tono corto al ingresar
            playSound('beep');
        }, 100);
    } else {
        alert("Credenciales institucionales incorrectas. Por favor intente de nuevo.");
    }
}

function getRoleLabel(role) {
    switch(role) {
        case 'taker': return "Contestador de Línea";
        case 'dispatcher': return "Radio Operador";
        case 'supervisor': return "Supervisor";
        case 'admin': return "Administrador";
        default: return "Operador";
    }
}

function adjustUIByRole() {
    // Si no es admin, ocultar pestaña de Ajustes
    const settingsTab = document.getElementById('nav-settings-tab');
    if (currentUser.role !== 'admin') {
        settingsTab.style.display = 'none';
    } else {
        settingsTab.style.display = 'flex';
    }
    
    // Tareas específicas de botones en el formulario
    const btnCancel = document.getElementById('btn-cancel-incident');
    if (currentUser.role === 'taker') {
        // Los contestadores solo registran, no pueden despachar/cancelar directamente en despacho
        btnCancel.style.display = 'none';
    } else {
        btnCancel.style.display = 'flex';
    }
}

function handleLogout() {
    if (confirm("¿Desea cerrar la sesión del operador actual en este terminal?")) {
        currentUser = null;
        document.getElementById('login-screen').style.display = 'flex';
        document.getElementById('login-password').value = "";
    }
}

function switchTab(tabId) {
    document.querySelectorAll('.nav-tab').forEach(tab => {
        if (tab.getAttribute('data-target') === tabId) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.subpage').forEach(page => {
        if (page.id === tabId) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });
    
    currentTab = tabId;
    renderCurrentView();
    
    if (tabId === 'page-stats') {
        setTimeout(renderCharts, 100);
    }
    
    playSound('beep');
}

// ==========================================
// 6. MAPAS INTERACTIVOS (LEAFLET)
// ==========================================

let map = null;
let mapMarker = null;
let unitMarkers = {};
let defaultCoords = [4.624335, -74.063644]; // Bogotá D.C.

function initMap() {
    if (map) return;
    
    // Cargar coordenadas iniciales de la ciudad predeterminada
    const city = state.settings.defaultCity || "Bogotá";
    if (COORDENADAS_CIUDADES[city]) {
        defaultCoords = COORDENADAS_CIUDADES[city];
    }
    
    map = L.map('dispatch-map', {
        zoomControl: true,
        attributionControl: false
    }).setView(defaultCoords, 13);
    
    // Utilizar capa de mapa oscura CartoDB Dark Matter para coincidir con la estética
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
    }).addTo(map);
    
    // Evento de clic en mapa para georreferenciación manual
    map.on('click', function(e) {
        setIncidentCoords(e.latlng.lat, e.latlng.lng);
        // Colocar marcador temporal
        if (mapMarker) {
            mapMarker.setLatLng(e.latlng);
        } else {
            mapMarker = L.marker(e.latlng, { draggable: true }).addTo(map);
            mapMarker.on('dragend', function(event) {
                const marker = event.target;
                const position = marker.getLatLng();
                setIncidentCoords(position.lat, position.lng);
            });
        }
        playSound('beep');
    });
}

function setIncidentCoords(lat, lng) {
    document.getElementById('map-coordinates').innerText = `Lat: ${lat.toFixed(6)}, Lon: ${lng.toFixed(6)}`;
    document.getElementById('map-coordinates').dataset.lat = lat;
    document.getElementById('map-coordinates').dataset.lng = lng;
}

// Geocodificación interactiva con OpenStreetMap Nominatim
async function validateAddressOnMap() {
    const viaTipo = document.getElementById('inc-via-tipo').value;
    const viaNum = document.getElementById('inc-via-num').value.trim();
    const viaCruce = document.getElementById('inc-via-cruce').value.trim();
    const barrio = document.getElementById('inc-barrio').value.trim();
    const ciudad = document.getElementById('inc-ciudad').value;
    
    if (!viaNum || !viaCruce || !barrio) {
        alert("Por favor complete los campos obligatorios del QTH (Nomenclatura, Placa y Barrio) para validar.");
        return;
    }
    
    const query = `${viaTipo} ${viaNum} ${viaCruce}, Barrio ${barrio}, ${ciudad}, Colombia`;
    
    try {
        const btn = document.getElementById('btn-validate-address');
        btn.innerText = "Buscando...";
        btn.disabled = true;
        
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
        const data = await response.json();
        
        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);
            
            map.setView([lat, lon], 16);
            
            if (mapMarker) {
                mapMarker.setLatLng([lat, lon]);
            } else {
                mapMarker = L.marker([lat, lon], { draggable: true }).addTo(map);
                mapMarker.on('dragend', function(event) {
                    const position = event.target.getLatLng();
                    setIncidentCoords(position.lat, position.lng);
                });
            }
            
            setIncidentCoords(lat, lon);
            playSound('beep');
        } else {
            // Reintentar solo con ciudad y barrio
            const fallbackQuery = `${barrio}, ${ciudad}, Colombia`;
            const fbResponse = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fallbackQuery)}&limit=1`);
            const fbData = await fbResponse.json();
            
            if (fbData && fbData.length > 0) {
                const lat = parseFloat(fbData[0].lat);
                const lon = parseFloat(fbData[0].lon);
                map.setView([lat, lon], 14);
                if (mapMarker) mapMarker.setLatLng([lat, lon]);
                else mapMarker = L.marker([lat, lon], { draggable: true }).addTo(map);
                setIncidentCoords(lat, lon);
                alert("Nomenclatura exacta no encontrada. El mapa se ha centrado en la zona del Barrio.");
            } else {
                // Fallback a coordenadas por defecto de la ciudad
                if (COORDENADAS_CIUDADES[ciudad]) {
                    const coords = COORDENADAS_CIUDADES[ciudad];
                    map.setView(coords, 13);
                    if (mapMarker) mapMarker.setLatLng(coords);
                    setIncidentCoords(coords[0], coords[1]);
                    alert("Dirección no geolocalizada. Se reubicó en el centro del municipio.");
                }
            }
        }
    } catch (e) {
        console.error("Error de geocodificación:", e);
        // Fallback rápido
        if (COORDENADAS_CIUDADES[ciudad]) {
            const coords = COORDENADAS_CIUDADES[ciudad];
            map.setView(coords, 13);
            setIncidentCoords(coords[0], coords[1]);
        }
    } finally {
        const btn = document.getElementById('btn-validate-address');
        btn.innerText = "Validar Dirección en Mapa";
        btn.disabled = false;
    }
}

function openGoogleMaps() {
    const lat = document.getElementById('map-coordinates').dataset.lat;
    const lng = document.getElementById('map-coordinates').dataset.lng;
    
    if (lat && lng) {
        const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
        window.open(url, '_blank');
    } else {
        alert("Valide o seleccione un punto en el mapa primero.");
    }
}

// ==========================================
// 7. COMPORTAMIENTO DE FORMULARIOS E INCIDENTES
// ==========================================

let activeIncidentId = null;

// Llenar listas desplegables iniciales
function initFormLists() {
    // Lista de ciudades en ficha
    const citySelect = document.getElementById('inc-ciudad');
    citySelect.innerHTML = "";
    CIUDADES_COLOMBIA.forEach(city => {
        const opt = document.createElement('option');
        opt.value = city;
        opt.innerText = city;
        if (city === state.settings.defaultCity) opt.selected = true;
        citySelect.appendChild(opt);
    });

    // Ajustes: Ciudad principal
    const defCitySelect = document.getElementById('set-default-city');
    defCitySelect.innerHTML = "";
    CIUDADES_COLOMBIA.forEach(city => {
        const opt = document.createElement('option');
        opt.value = city;
        opt.innerText = city;
        if (city === state.settings.defaultCity) opt.selected = true;
        defCitySelect.appendChild(opt);
    });
}

// Buscador Inteligente de Códigos 9-xx
const codeInput = document.getElementById('inc-code-input');
const codeValue = document.getElementById('inc-code-value');
const suggestionsBox = document.getElementById('code-suggestions');

codeInput.addEventListener('input', function() {
    const val = this.value.trim().toLowerCase();
    suggestionsBox.innerHTML = "";
    
    if (!val) {
        suggestionsBox.classList.remove('active');
        return;
    }
    
    let matches = [];
    for (const [code, info] of Object.entries(CODIGOS_9)) {
        if (code.includes(val) || info.desc.toLowerCase().includes(val)) {
            matches.push({ code, ...info });
        }
    }
    
    if (matches.length > 0) {
        matches.slice(0, 10).forEach(item => {
            const div = document.createElement('div');
            div.className = "code-suggestion-item";
            div.innerHTML = `<span><strong>${item.code}</strong></span><span class="desc">${item.desc}</span>`;
            div.onclick = function() {
                codeInput.value = `${item.code} - ${item.desc}`;
                codeValue.value = item.code;
                suggestionsBox.classList.remove('active');
                
                // Auto configurar agencias y prioridad sugerida según el código
                document.getElementById('inc-priority').value = item.priority;
                
                // Apagar todas las agencias por defecto y encender la del código
                document.getElementById('agency-ponal').checked = false;
                document.getElementById('agency-bomberos').checked = false;
                document.getElementById('agency-crue').checked = false;
                document.getElementById('agency-transit').checked = false;
                document.getElementById('agency-civil').checked = false;
                
                if (item.agency === 'ponal') document.getElementById('agency-ponal').checked = true;
                if (item.agency === 'bomberos') document.getElementById('agency-bomberos').checked = true;
                if (item.agency === 'crue') document.getElementById('agency-crue').checked = true;
                if (item.agency === 'transit') document.getElementById('agency-transit').checked = true;
                if (item.agency === 'civil') document.getElementById('agency-civil').checked = true;
            };
            suggestionsBox.appendChild(div);
        });
        suggestionsBox.classList.add('active');
    } else {
        suggestionsBox.classList.remove('active');
    }
});

// Cerrar sugerencias al hacer clic fuera
document.addEventListener('click', function(e) {
    if (e.target !== codeInput) {
        suggestionsBox.classList.remove('active');
    }
});

// Detector de similitudes / duplicados
const rpPhoneInput = document.getElementById('inc-rp-phone');
const viaNumInput = document.getElementById('inc-via-num');

[rpPhoneInput, viaNumInput].forEach(elem => {
    elem.addEventListener('blur', function() {
        checkDuplicateCalls();
    });
});

function checkDuplicateCalls() {
    const phone = rpPhoneInput.value.trim();
    const viaNum = viaNumInput.value.trim();
    const city = document.getElementById('inc-ciudad').value;
    
    if (!phone && !viaNum) return;
    
    let duplicateDetected = false;
    const now = Date.now();
    const oneHour = 60 * 60 * 1000;
    
    const incidentsList = Object.values(state.incidents);
    
    for (const inc of incidentsList) {
        // Comprobar última hora
        if (now - inc.timestamp < oneHour) {
            // Coincidencia por teléfono o por nomenclatura en la misma ciudad
            if ((phone && inc.rpPhone === phone) || 
                (viaNum && inc.viaNum === viaNum && inc.ciudad === city)) {
                duplicateDetected = true;
                break;
            }
        }
    }
    
    if (duplicateDetected) {
        document.getElementById('inc-repeated').checked = true;
        document.getElementById('inc-repeated').parentElement.classList.add('blink-critical');
        // Sonido de advertencia del sistema
        playSound('beep');
    } else {
        document.getElementById('inc-repeated').checked = false;
        document.getElementById('inc-repeated').parentElement.classList.remove('blink-critical');
    }
}

// Guardar Incidente (Creación o Modificación)
function saveIncidentForm() {
    const viaTipo = document.getElementById('inc-via-tipo').value;
    const viaNum = viaNumInput.value.trim();
    const viaCruce = document.getElementById('inc-via-cruce').value.trim();
    const barrio = document.getElementById('inc-barrio').value.trim();
    const ciudad = document.getElementById('inc-ciudad').value;
    const ref = document.getElementById('inc-referencia').value.trim();
    
    const rpName = document.getElementById('inc-rp-name').value.trim();
    const rpPhone = rpPhoneInput.value.trim();
    const alarmCompany = document.getElementById('inc-alarm-company').value;
    const priority = document.getElementById('inc-priority').value;
    const repeated = document.getElementById('inc-repeated').checked;
    
    const code = codeValue.value || "9-80"; // Por defecto 'Otros delitos'
    const weapon = document.getElementById('inc-weapon').value;
    const desc = document.getElementById('inc-description').value.trim();
    
    const plate = document.getElementById('inc-veh-plate').value.trim();
    const make = document.getElementById('inc-veh-make').value.trim();
    const model = document.getElementById('inc-veh-model').value.trim();
    const color = document.getElementById('inc-veh-color').value.trim();
    const vin = document.getElementById('inc-veh-vin').value.trim();
    
    const lat = parseFloat(document.getElementById('map-coordinates').dataset.lat) || defaultCoords[0];
    const lng = parseFloat(document.getElementById('map-coordinates').dataset.lng) || defaultCoords[1];

    if (!viaNum || !viaCruce || !barrio || !rpName || !rpPhone || !desc) {
        alert("Por favor complete todos los campos obligatorios del formulario.");
        return;
    }

    const agencies = {
        ponal: document.getElementById('agency-ponal').checked,
        bomberos: document.getElementById('agency-bomberos').checked,
        crue: document.getElementById('agency-crue').checked,
        transit: document.getElementById('agency-transit').checked,
        civil: document.getElementById('agency-civil').checked
    };

    const id = activeIncidentId || `INC-${Date.now()}`;
    const timestamp = activeIncidentId ? state.incidents[activeIncidentId].timestamp : Date.now();
    const status = activeIncidentId ? state.incidents[activeIncidentId].status : "pendiente";
    const dispatchedUnits = activeIncidentId ? state.incidents[activeIncidentId].dispatchedUnits || [] : [];
    
    const newIncident = {
        id,
        timestamp,
        viaTipo, viaNum, viaCruce, barrio, ciudad, ref,
        rpName, rpPhone, alarmCompany, priority, repeated,
        code, weapon, desc,
        plate, make, model, color, vin,
        lat, lng,
        agencies,
        status,
        dispatchedUnits
    };

    updateState('incidents', id, newIncident);
    
    // Alerta sonora según prioridad
    if (!activeIncidentId) {
        if (priority == "1") {
            playSound('siren');
        } else {
            playSound('dispatch');
        }
    } else {
        playSound('beep');
    }
    
    // Limpiar formulario y reajustar mapa
    clearForm();
    activeIncidentId = null;
    document.getElementById('lbl-incident-number').innerText = "Inc # -";
    alert("Incidente guardado y registrado correctamente.");
}

// Derivación directa al CRUE (Médicos)
function transferIncidentDirect() {
    const desc = document.getElementById('inc-description').value.trim();
    const rpPhone = rpPhoneInput.value.trim();
    if (!desc || !rpPhone) {
        alert("Complete al menos el Teléfono del Reportante y la Descripción para realizar la derivación médica.");
        return;
    }
    
    if (confirm("¿Confirmar derivación directa del incidente actual al CRUE (Línea de Salud 125)?")) {
        // Salvar incidente marcando derivado
        saveIncidentForm();
        playSound('beep');
        alert("Ficha derivada exitosamente al Centro Regulador de Urgencias y Emergencias (CRUE).");
    }
}

// Descartar Incidente (Marcar no constituye emergencia)
function cancelIncident() {
    if (!activeIncidentId) {
        alert("Cargue un incidente activo de la cola derecha para descartar.");
        return;
    }
    if (confirm("¿Confirma que este incidente NO CONSTITUYE una emergencia real? Se registrará como desestimado.")) {
        const inc = state.incidents[activeIncidentId];
        inc.status = "desestimado";
        
        // Liberar unidades asignadas
        if (inc.dispatchedUnits) {
            inc.dispatchedUnits.forEach(uId => {
                if (state.units[uId]) {
                    state.units[uId].status = "5-08"; // Disponible
                    state.units[uId].currentIncidentId = "";
                    state.units[uId].timerStart = 0;
                    updateState('units', uId, state.units[uId]);
                }
            });
        }
        
        updateState('incidents', activeIncidentId, inc);
        clearForm();
        activeIncidentId = null;
        document.getElementById('lbl-incident-number').innerText = "Inc # -";
        playSound('beep');
    }
}

function clearForm() {
    document.getElementById('inc-via-num').value = "";
    document.getElementById('inc-via-cruce').value = "";
    document.getElementById('inc-barrio').value = "";
    document.getElementById('inc-referencia').value = "";
    document.getElementById('inc-rp-name').value = "";
    document.getElementById('inc-rp-phone').value = "";
    document.getElementById('inc-alarm-company').value = "Ninguna";
    document.getElementById('inc-priority').value = "2";
    document.getElementById('inc-repeated').checked = false;
    document.getElementById('inc-repeated').parentElement.classList.remove('blink-critical');
    document.getElementById('inc-code-input').value = "";
    document.getElementById('inc-code-value').value = "";
    document.getElementById('inc-weapon').value = "Ninguna";
    document.getElementById('inc-description').value = "";
    document.getElementById('inc-veh-plate').value = "";
    document.getElementById('inc-veh-make').value = "";
    document.getElementById('inc-veh-model').value = "";
    document.getElementById('inc-veh-color').value = "";
    document.getElementById('inc-veh-vin').value = "";
    
    // Restablecer checkboxes de agencia
    document.getElementById('agency-ponal').checked = true;
    document.getElementById('agency-bomberos').checked = false;
    document.getElementById('agency-crue').checked = false;
    document.getElementById('agency-transit').checked = false;
    document.getElementById('agency-civil').checked = false;
    
    // Limpiar marcador de mapa
    if (mapMarker) {
        map.removeLayer(mapMarker);
        mapMarker = null;
    }
    setIncidentCoords(defaultCoords[0], defaultCoords[1]);
    
    activeIncidentId = null;
    document.getElementById('lbl-incident-number').innerText = "Inc # -";
}

// Cargar Incidente de la Lista para Editar/Despachar
function loadIncidentForEdit(id) {
    const inc = state.incidents[id];
    if (!inc) return;
    
    activeIncidentId = id;
    document.getElementById('lbl-incident-number').innerText = `Inc #${inc.id.split('-')[1] || inc.id}`;
    
    document.getElementById('inc-via-tipo').value = inc.viaTipo;
    document.getElementById('inc-via-num').value = inc.viaNum;
    document.getElementById('inc-via-cruce').value = inc.viaCruce;
    document.getElementById('inc-barrio').value = inc.barrio;
    document.getElementById('inc-ciudad').value = inc.ciudad;
    document.getElementById('inc-referencia').value = inc.ref || "";
    
    document.getElementById('inc-rp-name').value = inc.rpName;
    document.getElementById('inc-rp-phone').value = inc.rpPhone;
    document.getElementById('inc-alarm-company').value = inc.alarmCompany || "Ninguna";
    document.getElementById('inc-priority').value = inc.priority;
    document.getElementById('inc-repeated').checked = inc.repeated || false;
    
    if (inc.repeated) {
        document.getElementById('inc-repeated').parentElement.classList.add('blink-critical');
    }
    
    const codeObj = CODIGOS_9[inc.code];
    document.getElementById('inc-code-input').value = codeObj ? `${inc.code} - ${codeObj.desc}` : "";
    document.getElementById('inc-code-value').value = inc.code;
    
    document.getElementById('inc-weapon').value = inc.weapon || "Ninguna";
    document.getElementById('inc-description').value = inc.desc;
    
    document.getElementById('inc-veh-plate').value = inc.plate || "";
    document.getElementById('inc-veh-make').value = inc.make || "";
    document.getElementById('inc-veh-model').value = inc.model || "";
    document.getElementById('inc-veh-color').value = inc.color || "";
    document.getElementById('inc-veh-vin').value = inc.vin || "";
    
    // Checkboxes agencias
    document.getElementById('agency-ponal').checked = inc.agencies?.ponal || false;
    document.getElementById('agency-bomberos').checked = inc.agencies?.bomberos || false;
    document.getElementById('agency-crue').checked = inc.agencies?.crue || false;
    document.getElementById('agency-transit').checked = inc.agencies?.transit || false;
    document.getElementById('agency-civil').checked = inc.agencies?.civil || false;
    
    // Mover mapa al incidente
    if (inc.lat && inc.lng) {
        setIncidentCoords(inc.lat, inc.lng);
        map.setView([inc.lat, inc.lng], 15);
        if (mapMarker) {
            mapMarker.setLatLng([inc.lat, inc.lng]);
        } else {
            mapMarker = L.marker([inc.lat, inc.lng], { draggable: true }).addTo(map);
        }
    }
    
    // Cargar mensaje para WhatsApp
    formatWhatsAppMessage(inc);
    
    playSound('beep');
}

// ==========================================
// 8. CONTROL Y DESPACHO DE UNIDADES (5-xx)
// ==========================================

function openDispatchModal(incidentId) {
    if (currentUser.role === 'taker') {
        alert("Acceso denegado: Su rol no permite despachar unidades.");
        return;
    }
    
    const available = Object.values(state.units).filter(u => u.status === '5-08');
    const select = document.getElementById('dispatch-select-unit');
    select.innerHTML = "";
    
    if (available.length === 0) {
        alert("No hay unidades disponibles en servicio en este momento (Código 5-08). Libere una unidad antes de despachar.");
        return;
    }
    
    available.forEach(u => {
        const opt = document.createElement('option');
        opt.value = u.id;
        opt.innerText = `${u.name} [${u.beat}]`;
        select.appendChild(opt);
    });
    
    document.getElementById('dispatch-target-incident-id').value = incidentId;
    document.getElementById('dispatch-modal-overlay').classList.add('active');
}

function submitDispatchUnit() {
    const incidentId = document.getElementById('dispatch-target-incident-id').value;
    const unitId = document.getElementById('dispatch-select-unit').value;
    
    if (!incidentId || !unitId) return;
    
    const inc = state.incidents[incidentId];
    const unit = state.units[unitId];
    
    if (inc && unit) {
        // Actualizar incidente
        if (!inc.dispatchedUnits.includes(unitId)) {
            inc.dispatchedUnits.push(unitId);
        }
        inc.status = "despachado";
        updateState('incidents', incidentId, inc);
        
        // Actualizar unidad
        unit.status = "5-23"; // En ruta al lugar
        unit.currentIncidentId = incidentId;
        unit.timerStart = Date.now();
        updateState('units', unitId, unit);
        
        // Cerrar modal
        document.getElementById('dispatch-modal-overlay').classList.remove('active');
        
        // Tono radio de despacho
        playSound('dispatch');
        alert(`Unidad ${unit.name} despachada al incidente actual.`);
    }
}

function changeUnitStatus(unitId, newStatus) {
    if (currentUser.role === 'taker') {
        alert("Acceso denegado: Su rol no permite cambiar estados de unidades radiales.");
        return;
    }
    
    const unit = state.units[unitId];
    if (!unit) return;
    
    unit.status = newStatus;
    
    if (newStatus === '5-08') { // Disponible, liberar
        const prevIncidentId = unit.currentIncidentId;
        unit.currentIncidentId = "";
        unit.timerStart = 0;
        
        // Si no quedan más unidades en el incidente, verificar cierre
        if (prevIncidentId && state.incidents[prevIncidentId]) {
            const inc = state.incidents[prevIncidentId];
            inc.dispatchedUnits = inc.dispatchedUnits.filter(uid => uid !== unitId);
            if (inc.dispatchedUnits.length === 0) {
                inc.status = "resuelto"; // Cerrado
            }
            updateState('incidents', prevIncidentId, inc);
        }
    } else if (newStatus === '5-24') { // Misión cumplida
        // Liberar y marcar incidente como resuelto
        const prevIncidentId = unit.currentIncidentId;
        unit.status = "5-08"; // Vuelve a estar disponible
        unit.currentIncidentId = "";
        unit.timerStart = 0;
        
        if (prevIncidentId && state.incidents[prevIncidentId]) {
            const inc = state.incidents[prevIncidentId];
            inc.dispatchedUnits = inc.dispatchedUnits.filter(uid => uid !== unitId);
            inc.status = "resuelto";
            updateState('incidents', prevIncidentId, inc);
        }
    }
    
    updateState('units', unitId, unit);
    playSound('beep');
}

// ==========================================
// 9. WHATSAPP WEB INTEGRATION LÓGICA
// ==========================================

function formatWhatsAppMessage(inc) {
    const incNumber = inc.id.split('-')[1] || inc.id;
    const dateStr = new Date(inc.timestamp).toLocaleString('es-CO');
    const priorityLabel = inc.priority == "1" ? "1 - CRÍTICA" : inc.priority == "2" ? "2 - ALTA" : inc.priority == "3" ? "3 - MEDIA" : "4 - BAJA";
    
    let reqAgencies = [];
    if (inc.agencies.ponal) reqAgencies.push("POLICÍA (PONAL)");
    if (inc.agencies.bomberos) reqAgencies.push("BOMBEROS");
    if (inc.agencies.crue) reqAgencies.push("AMBULANCIA (CRUE)");
    if (inc.agencies.transit) reqAgencies.push("TRÁNSITO");
    if (inc.agencies.civil) reqAgencies.push("DEFENSA CIVIL");
    
    let vehInfo = "Ninguno";
    if (inc.plate) {
        vehInfo = `Placa: ${inc.plate}, Marca: ${inc.make || 'N/R'}, Modelo/Año: ${inc.model || 'N/R'}, Color: ${inc.color || 'N/R'}`;
    }

    const codeObj = CODIGOS_9[inc.code];
    const codeDesc = codeObj ? codeObj.desc : "Otros delitos";

    const msg = `*--- FICHA DE EMERGENCIA 911 ---*
*Incidente N°:* ${incNumber}
*Código:* ${inc.code} - ${codeDesc}
*Fecha/Hora:* ${dateStr}
*Prioridad:* ${priorityLabel}
*Dirección (QTH):* ${inc.viaTipo} ${inc.viaNum} ${inc.viaCruce}
*Barrio/Comuna:* ${inc.barrio} - ${inc.ciudad}
*Pto Referencia:* ${inc.ref || 'N/R'}
*Denunciante:* ${inc.rpName}
*Teléfono:* ${inc.rpPhone}
*Armas en escena:* ${inc.weapon}
*Móvil involucrado:* ${vehInfo}
*Descripción:* ${inc.desc}
*Agencias Requeridas:* ${reqAgencies.join(', ')}
*Enlace Coordenadas:* https://maps.google.com/?q=${inc.lat},${inc.lng}
*--------------------------------*`;

    document.getElementById('wa-message-preview').value = msg;
}

function sendWhatsAppMessage() {
    const phone = document.getElementById('wa-recipient-phone').value.trim();
    const msg = document.getElementById('wa-message-preview').value;
    
    if (!msg) {
        alert("Primero cargue un incidente de la cola de emergencias activas.");
        return;
    }
    if (!phone) {
        alert("Escriba el celular del cuadrante o brigadista.");
        return;
    }
    
    // Quitar caracteres no numéricos
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const url = `https://web.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

// ==========================================
// 10. TABLERO DE ESTADÍSTICAS (CHART.JS)
// ==========================================

let chartAgencies = null;
let chartHours = null;

function renderCharts() {
    const incList = Object.values(state.incidents);
    
    // 1. Calcular KPIs
    const totalCalls = incList.length;
    const active = incList.filter(i => i.status === 'pendiente' || i.status === 'despachado').length;
    const dispatched = incList.filter(i => i.status === 'despachado').length;
    const duplicates = incList.filter(i => i.repeated === true).length;
    
    document.getElementById('stat-active-emergencies').innerText = active;
    document.getElementById('stat-dispatched-emergencies').innerText = dispatched;
    document.getElementById('stat-duplicate-reports').innerText = duplicates;
    document.getElementById('stat-total-calls').innerText = totalCalls;

    // 2. Gráfico por agencias requeridas
    let agenciesCount = { PONAL: 0, BOMBEROS: 0, CRUE: 0, TRÁNSITO: 0, CIVIL: 0 };
    incList.forEach(inc => {
        if (inc.agencies?.ponal) agenciesCount.PONAL++;
        if (inc.agencies?.bomberos) agenciesCount.BOMBEROS++;
        if (inc.agencies?.crue) agenciesCount.CRUE++;
        if (inc.agencies?.transit) agenciesCount.TRÁNSITO++;
        if (inc.agencies?.civil) agenciesCount.CIVIL++;
    });

    if (chartAgencies) chartAgencies.destroy();
    const ctxA = document.getElementById('chart-agencies').getContext('2d');
    chartAgencies = new Chart(ctxA, {
        type: 'doughnut',
        data: {
            labels: Object.keys(agenciesCount),
            datasets: [{
                data: Object.values(agenciesCount),
                backgroundColor: ['#15803d', '#b91c1c', '#0891b2', '#b45309', '#c2410c'],
                borderWidth: 1,
                borderColor: '#2d3748'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#f8fafc' }
                }
            }
        }
    });

    // 3. Gráfico por hora del día
    let hoursCount = Array(24).fill(0);
    incList.forEach(inc => {
        const hour = new Date(inc.timestamp).getHours();
        hoursCount[hour]++;
    });

    if (chartHours) chartHours.destroy();
    const ctxH = document.getElementById('chart-hours').getContext('2d');
    chartHours = new Chart(ctxH, {
        type: 'bar',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [{
                label: 'Llamadas Registradas',
                data: hoursCount,
                backgroundColor: '#2563eb',
                borderColor: '#1d4ed8',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { ticks: { color: '#94a3b8' }, grid: { color: '#2d3748' } },
                y: { ticks: { color: '#94a3b8' }, grid: { color: '#2d3748' }, beginAtZero: true }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// ==========================================
// 11. GESTIÓN DE FUNCIONARIOS (CRUD ADMINISTRADOR)
// ==========================================

let activeUserEditId = null;

function renderUsersTable() {
    const tbody = document.querySelector('#table-users-admin tbody');
    tbody.innerHTML = "";
    
    const searchVal = document.getElementById('search-users-input').value.toLowerCase();
    const usersList = Object.values(state.users);
    
    let filtered = usersList;
    if (searchVal) {
        filtered = usersList.filter(u => 
            u.username.toLowerCase().includes(searchVal) ||
            u.fullName.toLowerCase().includes(searchVal) ||
            u.code.toLowerCase().includes(searchVal) ||
            u.jobTitle.toLowerCase().includes(searchVal)
        );
    }
    
    // Paginamos/acotamos a los primeros 250 para rendimiento en DOM
    const sliceToShow = filtered.slice(0, 250);
    
    sliceToShow.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${user.username}</strong></td>
            <td>${user.fullName}</td>
            <td><code>${user.code}</code></td>
            <td>${user.jobTitle}</td>
            <td><span style="font-size:0.75rem; text-transform:uppercase;">${getRoleLabel(user.role)}</span></td>
            <td>
                <button class="btn btn-secondary btn-small" onclick="openEditUserModal('${user.username}')" style="padding: 2px 6px;">Editar</button>
                <button class="btn btn-danger btn-small" onclick="deleteUser('${user.username}')" style="padding: 2px 6px; ${user.username === 'admin' ? 'display:none;' : ''}">Borrar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    document.getElementById('lbl-total-users-count').innerText = filtered.length;
}

function openCreateUserModal() {
    activeUserEditId = null;
    document.getElementById('user-modal-mode').value = "create";
    document.getElementById('user-modal-title').innerText = "Registrar Nuevo Funcionario Institucional";
    document.getElementById('user-username').disabled = false;
    document.getElementById('user-form').reset();
    document.getElementById('user-modal-overlay').classList.add('active');
}

function openEditUserModal(username) {
    const user = state.users[username];
    if (!user) return;
    
    activeUserEditId = username;
    document.getElementById('user-modal-mode').value = "edit";
    document.getElementById('user-modal-title').innerText = `Editar Funcionario: ${user.username}`;
    document.getElementById('user-username').disabled = true;
    
    document.getElementById('user-username').value = user.username;
    document.getElementById('user-password').value = user.password;
    document.getElementById('user-full-name').value = user.fullName;
    document.getElementById('user-code').value = user.code;
    document.getElementById('user-job-title').value = user.jobTitle;
    document.getElementById('user-role').value = user.role;
    
    document.getElementById('user-modal-overlay').classList.add('active');
}

function saveUserForm(e) {
    e.preventDefault();
    
    const mode = document.getElementById('user-modal-mode').value;
    const username = document.getElementById('user-username').value.trim();
    const password = document.getElementById('user-password').value;
    const fullName = document.getElementById('user-full-name').value.trim();
    const code = document.getElementById('user-code').value.trim();
    const jobTitle = document.getElementById('user-job-title').value;
    const role = document.getElementById('user-role').value;
    
    if (mode === 'create' && state.users[username]) {
        alert("El nombre de usuario institucional ya se encuentra registrado.");
        return;
    }
    
    const userData = { username, password, fullName, code, jobTitle, role };
    updateState('users', username, userData);
    
    document.getElementById('user-modal-overlay').classList.remove('active');
    playSound('beep');
    alert("Funcionario registrado/actualizado con éxito.");
}

function deleteUser(username) {
    if (username === 'admin') {
        alert("El usuario administrador base de seguridad TIC no puede ser eliminado.");
        return;
    }
    if (confirm(`¿Confirma que desea eliminar el acceso institucional del funcionario ${username}?`)) {
        deleteFromState('users', username);
        playSound('beep');
    }
}

// ==========================================
// 12. RESPALDOS Y AJUSTES DE PARÁMETROS
// ==========================================

function saveCustomSettings() {
    const title = document.getElementById('set-software-name').value.trim();
    const logo = document.getElementById('set-logo-url').value.trim();
    const city = document.getElementById('set-default-city').value;
    const vol = document.getElementById('set-vol-sounds').value;
    
    if (!title || !logo) {
        alert("Complete el Nombre del Software y la URL del logotipo.");
        return;
    }
    
    state.settings.softwareName = title;
    state.settings.logoUrl = logo;
    state.settings.defaultCity = city;
    state.settings.volume = vol;
    
    updateState('settings', null, state.settings);
    alert("Parámetros del sistema guardados en línea correctamente.");
}

function saveFirebaseConfig() {
    const apiKey = document.getElementById('fb-apiKey').value.trim();
    const databaseURL = document.getElementById('fb-databaseURL').value.trim();
    const projectId = document.getElementById('fb-projectId').value.trim();
    const appId = document.getElementById('fb-appId').value.trim();
    
    if (!apiKey || !databaseURL || !projectId || !appId) {
        alert("Por favor rellene todos los campos de configuración Firebase.");
        return;
    }
    
    const config = { apiKey, databaseURL, projectId, appId };
    state.settings.firebaseConfig = config;
    
    saveLocalState();
    
    alert("Credenciales enlazadas. Reiniciando conexión...");
    initFirebase(config);
}

function clearFirebaseConfig() {
    if (confirm("¿Desea desvincular Firebase y regresar a la base de datos local en el navegador?")) {
        state.settings.firebaseConfig = null;
        saveLocalState();
        alert("Desvinculado. Recargue la página para volver a modo local.");
        location.reload();
    }
}

function exportDatabaseBackup() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `911_DISPATCH_BACKUP_${Date.now()}.json`);
    dlAnchorElem.click();
}

function importDatabaseBackup(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const imported = JSON.parse(e.target.result);
            if (imported.users && imported.settings) {
                state = imported;
                saveLocalState();
                if (isCloudMode && dbRef) {
                    dbRef.set(state);
                }
                alert("Base de datos institucional importada y sincronizada correctamente.");
                location.reload();
            } else {
                alert("El archivo JSON no tiene la estructura de despacho correcta.");
            }
        } catch (err) {
            alert("Error al leer el archivo JSON.");
        }
    };
    reader.readAsText(file);
}

// ==========================================
// 13. RENDERIZACIÓN DINÁMICA DE LA INTERFAZ
// ==========================================

function renderCurrentView() {
    if (!currentUser) return;
    
    if (currentTab === 'page-dispatch') {
        renderDispatchConsole();
    } else if (currentTab === 'page-settings') {
        renderUsersTable();
        // Cargar campos de Firebase
        if (state.settings.firebaseConfig) {
            document.getElementById('fb-apiKey').value = state.settings.firebaseConfig.apiKey || "";
            document.getElementById('fb-databaseURL').value = state.settings.firebaseConfig.databaseURL || "";
            document.getElementById('fb-projectId').value = state.settings.firebaseConfig.projectId || "";
            document.getElementById('fb-appId').value = state.settings.firebaseConfig.appId || "";
        }
    }
}

// Renderizar la consola de incidentes y unidades
function renderDispatchConsole() {
    // 1. Renderizar incidentes activos/pendientes
    const activeTable = document.querySelector('#table-active-incidents tbody');
    activeTable.innerHTML = "";
    
    const incList = Object.values(state.incidents).filter(i => i.status === 'pendiente' || i.status === 'despachado');
    // Ordenar por prioridad primero (1 críticas arriba), luego por más recientes
    incList.sort((a, b) => a.priority - b.priority || b.timestamp - a.timestamp);
    
    document.getElementById('lbl-pending-count').innerText = `${incList.length} Emergencias`;
    
    incList.forEach(inc => {
        const timeStr = new Date(inc.timestamp).toLocaleTimeString('es-CO', {hour: '2-digit', minute:'2-digit'});
        const incNumber = inc.id.split('-')[1] || inc.id;
        const codeObj = CODIGOS_9[inc.code];
        const codeText = codeObj ? `${inc.code} - ${codeObj.desc}` : inc.code;
        
        const tr = document.createElement('tr');
        tr.className = activeIncidentId === inc.id ? "blink-critical" : "";
        tr.style.cursor = "pointer";
        tr.onclick = () => loadIncidentForEdit(inc.id);
        
        tr.innerHTML = `
            <td><strong>#${incNumber.slice(-5)}</strong></td>
            <td>${timeStr}</td>
            <td><code>${codeText}</code></td>
            <td>${inc.viaTipo} ${inc.viaNum} ${inc.viaCruce}</td>
            <td><span class="incident-badge-row priority-${inc.priority}">P-${inc.priority}</span></td>
            <td>
                ${inc.dispatchedUnits && inc.dispatchedUnits.length > 0 
                    ? inc.dispatchedUnits.map(uid => `<span class="incident-badge-row status-onsite" style="font-size:0.65rem;">${uid.split('-')[1] || uid}</span>`).join(' ')
                    : `<button class="btn btn-danger btn-small" onclick="event.stopPropagation(); openDispatchModal('${inc.id}')" style="padding:1px 5px; font-size:0.65rem;">Despachar</button>`
                }
            </td>
        `;
        activeTable.appendChild(tr);
    });
    
    // 2. Renderizar Unidades y sus cronómetros
    const unitsTable = document.querySelector('#table-units-status tbody');
    unitsTable.innerHTML = "";
    
    Object.values(state.units).forEach(unit => {
        const tr = document.createElement('tr');
        
        // Crear selector de estado
        let selectStatus = `<select class="form-select" onchange="changeUnitStatus('${unit.id}', this.value)" style="padding:2px; font-size:0.75rem;">`;
        for (const [code, label] of Object.entries(CODIGOS_5)) {
            // Filtrar códigos principales de unidades en servicio
            if (code === '5-08' || code === '5-07' || code === '5-23' || code === '5-24' || code === '5-33' || code === '5-65') {
                const isSelected = unit.status === code ? "selected" : "";
                selectStatus += `<option value="${code}" ${isSelected}>${code} ${label.slice(0, 15)}</option>`;
            }
        }
        selectStatus += `</select>`;
        
        let timerStr = "--:--";
        if (unit.timerStart > 0) {
            const elapsed = Math.floor((Date.now() - unit.timerStart) / 1000);
            const m = Math.floor(elapsed / 60).toString().padStart(2, '0');
            const s = (elapsed % 60).toString().padStart(2, '0');
            timerStr = `${m}:${s}`;
        }
        
        const incNumberStr = unit.currentIncidentId ? `#${unit.currentIncidentId.split('-')[1]?.slice(-5) || ''}` : "--";
        
        tr.innerHTML = `
            <td><strong>${unit.name}</strong></td>
            <td><span class="incident-badge-row" style="background-color: var(--color-${unit.agency}); font-size:0.65rem;">${unit.agency.toUpperCase()}</span></td>
            <td>${selectStatus}</td>
            <td>${unit.beat}</td>
            <td><span style="cursor:pointer; text-decoration:underline;" onclick="${unit.currentIncidentId ? `loadIncidentForEdit('${unit.currentIncidentId}')` : ''}">${incNumberStr}</span></td>
            <td style="font-family:'JetBrains Mono', monospace; font-weight:bold; color:#10b981;">${timerStr}</td>
        `;
        unitsTable.appendChild(tr);
    });

    // 3. Renderizar historial del QTH
    renderLocationHistory();
}

function renderLocationHistory() {
    const tbody = document.querySelector('#table-location-history tbody');
    tbody.innerHTML = "";
    
    // Obtener las llamadas de la base de datos
    const incList = Object.values(state.incidents);
    // Ordenar de más reciente a más antiguo
    incList.sort((a,b) => b.timestamp - a.timestamp);
    
    // Tomar los últimos 15 registros
    const recent = incList.slice(0, 15);
    
    recent.forEach(inc => {
        const timeStr = new Date(inc.timestamp).toLocaleString('es-CO', {month:'short', day:'2-digit', hour:'2-digit', minute:'2-digit'});
        const codeObj = CODIGOS_9[inc.code];
        const codeText = codeObj ? `${inc.code} ${codeObj.desc}` : inc.code;
        
        const tr = document.createElement('tr');
        tr.style.cursor = "pointer";
        tr.onclick = () => loadIncidentForEdit(inc.id);
        
        let statusLabel = `<span class="incident-badge-row status-available" style="font-size:0.65rem;">RESUELTO</span>`;
        if (inc.status === 'pendiente') statusLabel = `<span class="incident-badge-row status-busy" style="font-size:0.65rem;">PENDIENTE</span>`;
        else if (inc.status === 'despachado') statusLabel = `<span class="incident-badge-row status-enroute" style="font-size:0.65rem;">DESPACHADO</span>`;
        else if (inc.status === 'desestimado') statusLabel = `<span class="incident-badge-row status-offline" style="font-size:0.65rem;">DESESTIMADO</span>`;
        
        tr.innerHTML = `
            <td>${timeStr}</td>
            <td><code>${codeText}</code></td>
            <td>${inc.viaTipo} ${inc.viaNum} ${inc.viaCruce}, ${inc.ciudad}</td>
            <td>${inc.rpName} (${inc.rpPhone})</td>
            <td>${statusLabel}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Bucle de refresco de cronómetros (cada segundo)
setInterval(() => {
    // 1. Reloj de cabecera
    const clock = document.getElementById('system-clock');
    if (clock) {
        const now = new Date();
        clock.innerText = now.toLocaleDateString('es-CO') + " " + now.toLocaleTimeString('es-CO');
    }
    
    // 2. Si estamos en la consola, refrescar cronómetros y tablas
    if (currentUser && currentTab === 'page-dispatch') {
        // Refrescar cronómetros en la tabla de unidades sin redibujar todo
        const unitsRows = document.querySelectorAll('#table-units-status tbody tr');
        let index = 0;
        Object.values(state.units).forEach(unit => {
            const row = unitsRows[index];
            if (row && unit.timerStart > 0) {
                const elapsed = Math.floor((Date.now() - unit.timerStart) / 1000);
                const m = Math.floor(elapsed / 60).toString().padStart(2, '0');
                const s = (elapsed % 60).toString().padStart(2, '0');
                // La celda del cronómetro es la sexta (índice 5)
                row.cells[5].innerText = `${m}:${s}`;
            }
            index++;
        });
    }
}, 1000);

// ==========================================
// 14. INICIALIZACIÓN DE EVENTOS DEL DOM
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Datos
    loadInitialState();
    initFormLists();
    
    // Autenticación
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('btn-logout').addEventListener('click', handleLogout);
    
    // Pestañas
    document.querySelectorAll('.nav-tab').forEach(tab => {
        const target = tab.getAttribute('data-target');
        if (target) {
            tab.addEventListener('click', () => switchTab(target));
        }
    });
    
    // Formulario de Incidentes
    document.getElementById('btn-validate-address').addEventListener('click', validateAddressOnMap);
    document.getElementById('btn-save-incident').addEventListener('click', saveIncidentForm);
    document.getElementById('btn-transfer-incident').addEventListener('click', transferIncidentDirect);
    document.getElementById('btn-cancel-incident').addEventListener('click', cancelIncident);
    document.getElementById('btn-clear-form').addEventListener('click', clearForm);
    document.getElementById('btn-open-external-map').addEventListener('click', openGoogleMaps);
    
    // Modales de Despacho y Usuarios
    document.getElementById('btn-close-dispatch-modal').addEventListener('click', () => {
        document.getElementById('dispatch-modal-overlay').classList.remove('active');
    });
    document.getElementById('btn-submit-dispatch').addEventListener('click', submitDispatchUnit);
    
    document.getElementById('btn-open-create-user-modal').addEventListener('click', openCreateUserModal);
    document.getElementById('btn-close-user-modal').addEventListener('click', () => {
        document.getElementById('user-modal-overlay').classList.remove('active');
    });
    document.getElementById('user-form').addEventListener('submit', saveUserForm);
    
    // WhatsApp tab
    document.getElementById('btn-send-whatsapp').addEventListener('click', sendWhatsAppMessage);
    
    const openWAFallback = () => window.open('https://web.whatsapp.com', '_blank');
    document.getElementById('btn-open-wa-tab').addEventListener('click', openWAFallback);
    document.getElementById('btn-open-wa-fallback').addEventListener('click', openWAFallback);
    
    // Configuración y Ajustes
    document.getElementById('search-users-input').addEventListener('input', renderUsersTable);
    
    // Botón guardar ajustes visuales
    const saveSettingsBtn = document.createElement('button');
    saveSettingsBtn.type = "button";
    saveSettingsBtn.className = "btn";
    saveSettingsBtn.innerText = "Guardar Ajustes de Marca";
    saveSettingsBtn.style.marginTop = "10px";
    saveSettingsBtn.addEventListener('click', saveCustomSettings);
    // Insertar después de volumen en ajustes
    const volInput = document.getElementById('set-vol-sounds');
    volInput.parentElement.parentElement.appendChild(saveSettingsBtn);
    
    document.getElementById('btn-save-firebase-config').addEventListener('click', saveFirebaseConfig);
    document.getElementById('btn-clear-firebase').addEventListener('click', clearFirebaseConfig);
    
    // Copias de seguridad
    document.getElementById('btn-export-db').addEventListener('click', exportDatabaseBackup);
    document.getElementById('btn-import-db').addEventListener('click', () => {
        document.getElementById('file-import-db').click();
    });
    document.getElementById('file-import-db').addEventListener('change', importDatabaseBackup);
});
