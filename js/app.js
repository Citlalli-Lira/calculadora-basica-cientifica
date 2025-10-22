let numero1 = 0;
let numero2 = 0;
let operacion = null;
let resultado = 0;
let state = 1;
let modoCientifico = false;
let modoGrados = true; 

const SUMA = 1;
const RESTA = 2;
const MULTIPLICACION = 3;
const DIVISION = 4;
const PORCENTAJE = 5;

const INICIAL = 1;
const CAPTURA_A = 2;
const OPERACION_E = 3;
const CAPTURA_B = 4;
const RESULTADO_E = 5;

const display = document.getElementById('display');
const teclado = document.getElementById('teclado');
const botonModo = document.getElementById('modo');
const titulo = document.getElementById('titulo');

const botonesBasicos = [
  '7','8','9','/',
  '4','5','6','*',
  '1','2','3','-',
  '0','.','=','+',
  'C','%'
];

// Usamos un marcador especial 'ANG' para renderizar DEG/RAD según estado
const botonesCientificos = [
  'sin','cos','tan','log','√','x²','π','e','ANG'
];

function crearTeclado() {
  teclado.innerHTML = '';
  const botones = modoCientifico ? botonesBasicos.concat(botonesCientificos) : botonesBasicos;

  botones.forEach(simbolo => {
    const btn = document.createElement('button');

    // Botón de ángulo (DEG/RAD)
    if (simbolo === 'ANG') {
      btn.textContent = modoGrados ? 'DEG' : 'RAD';
      btn.classList.add('btn-sci');
      btn.addEventListener('click', () => {
        modoGrados = !modoGrados;
        crearTeclado(); // re-render para actualizar la etiqueta
      });
      teclado.appendChild(btn);
      return;
    }

    btn.textContent = simbolo;

    if (['+','-','*','/','%','=','C','.'].includes(simbolo)) btn.classList.add('btn-op');
    if (['sin','cos','tan','log','√','x²','π','e'].includes(simbolo)) btn.classList.add('btn-sci');

    btn.addEventListener('click', () => manejarEntrada(simbolo));
    teclado.appendChild(btn);
  });
}

function manejarEntrada(simbolo) {
  if (!isNaN(simbolo) || simbolo === '.') {
    stateMachine('NUMERO', simbolo);
  } else if (['+','-','*','/','%'].includes(simbolo)) {
    stateMachine('OPERACION', simbolo);
  } else if (simbolo === '=') {
    stateMachine('RESULTADO');
  } else if (simbolo === 'C') {
    limpiarDisplay();
  } else if (modoCientifico && ['sin','cos','tan','log','√','x²','π','e'].includes(simbolo)) {
    aplicarFuncion(simbolo);
  }
}

function stateMachine(accion, valor) {
  switch(state) {
    case INICIAL:
      if (accion === 'NUMERO') {
        numero1 = parseFloat(valor);
        display.value = valor;
        state = CAPTURA_A;
      }
      break;
    case CAPTURA_A:
      if (accion === 'NUMERO') {
        display.value += valor;
        numero1 = parseFloat(display.value);
      } else if (accion === 'OPERACION') {
        definirOperacion(valor);
        state = OPERACION_E;
      }
      break;
    case OPERACION_E:
      if (accion === 'NUMERO') {
        display.value = valor;
        numero2 = parseFloat(valor);
        state = CAPTURA_B;
      }
      break;
    case CAPTURA_B:
      if (accion === 'NUMERO') {
        display.value += valor;
        numero2 = parseFloat(display.value);
      } else if (accion === 'RESULTADO') {
        calcular();
        state = RESULTADO_E;
      }
      break;
    case RESULTADO_E:
      if (accion === 'OPERACION') {
        definirOperacion(valor);
        numero1 = resultado;
        state = OPERACION_E;
      } else if (accion === 'NUMERO') {
        display.value = valor;
        numero1 = parseFloat(valor);
        state = CAPTURA_A;
      }
      break;
  }
}

function definirOperacion(simbolo) {
  switch(simbolo) {
    case '+': operacion = SUMA; break;
    case '-': operacion = RESTA; break;
    case '*': operacion = MULTIPLICACION; break;
    case '/': operacion = DIVISION; break;
    case '%': operacion = PORCENTAJE; break;
  }
}

function calcular() {
  switch(operacion) {
    case SUMA: resultado = sumar(numero1, numero2); break;
    case RESTA: resultado = restar(numero1, numero2); break;
    case MULTIPLICACION: resultado = multiplicar(numero1, numero2); break;
    case DIVISION: resultado = dividir(numero1, numero2); break;
    case PORCENTAJE: resultado = porcentaje(numero1, numero2); break;
  }
  display.value = resultado;
}

function aplicarFuncion(func) {
  let x = parseFloat(display.value);
  if (isNaN(x)) return;

  // Conversión de grados a radianes si aplica (solo para trigonométricas)
  const toRad = (g) => (g * Math.PI) / 180;

  switch(func) {
    case 'sin':
      display.value = opSin(modoGrados ? toRad(x) : x);
      break;
    case 'cos':
      display.value = opCos(modoGrados ? toRad(x) : x);
      break;
    case 'tan':
      display.value = opTan(modoGrados ? toRad(x) : x);
      break;
    case 'log':
      display.value = opLog(x);
      break;
    case '√':
      display.value = opSqrt(x);
      break;
    case 'x²':
      display.value = opCuadrado(x);
      break;
    case 'π':
      display.value = opPi();
      break;
    case 'e':
      display.value = opE();
      break;
  }
}

function limpiarDisplay() {
  display.value = '';
  numero1 = 0;
  numero2 = 0;
  operacion = null;
  resultado = 0;
  state = INICIAL;
}

function actualizarModoUI() {
  botonModo.textContent = modoCientifico
    ? 'Cambiar a modo básico'
    : 'Cambiar a modo científico';

  titulo.textContent = modoCientifico
    ? 'Calculadora científica'
    : 'Calculadora básica';

  crearTeclado();
}

botonModo.addEventListener('click', () => {
  modoCientifico = !modoCientifico;
  actualizarModoUI();
});

actualizarModoUI();
