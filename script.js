let n1 = "";
let n2 = "";
let op = "";
let segundo = false;

function agregar(num) {
  if (!segundo) {
    n1 += num;
  } else {
    n2 += num;
  }
  actualizar();
}

function setOp(operador) {
  if (n1 === "") return;
  op = operador;
  segundo = true;
  actualizar();
}

function calcular() {
  let a = Number(n1);
  let b = Number(n2);
  let r;

  if (op === "+") r = a + b;
  if (op === "-") r = a - b;
  if (op === "*") r = a * b;
  if (op === "/") r = b !== 0 ? a / b : "Error";

  document.getElementById("pantalla").textContent =
    n1 + " " + op + " " + n2 + " = " + r;

  n1 = r.toString();
  n2 = "";
  op = "";
  segundo = false;
}

function limpiar() {
  n1 = "";
  n2 = "";
  op = "";
  segundo = false;
  document.getElementById("pantalla").textContent = "0";
}

function borrar() {
  if (!segundo) {
    n1 = n1.slice(0, -1);
  } else {
    n2 = n2.slice(0, -1);
  }
  actualizar();
}

function actualizar() {
  document.getElementById("pantalla").textContent =
    n1 + " " + op + " " + n2;
}