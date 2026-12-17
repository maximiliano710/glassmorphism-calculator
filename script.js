const click = new Audio("data:audio/wav;base64,UklGRi4AAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAAAd3d3d3d3d3d3d5mZmZmZmbm5ubm5ubm5mbm5ubm5uZmZmZmZmZc=");

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playClick() {
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(900, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.025);

  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.025);
}


const pantalla = document.querySelector(".screen");
const botones = document.querySelectorAll(".btn");
const themeButton = document.querySelector(".theme");
const calculadora = document.querySelector(".containerCalculator");
const pwroffButton = document.querySelector(".pwroff");
const tittle = document.querySelector('.tittle');

click.load();

let operando1 = "";
let operando2 = "";
let operador = "";

botones.forEach(boton => {
  boton.addEventListener("pointerdown", e => {
    e.preventDefault();
    
    click.currentTime = 0;
    playClick();
    
    const valor = boton.textContent;
    
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
    
    
    boton.addEventListener("pointerdown", e => {
  e.preventDefault();

  playClick();

  if (navigator.vibrate) {
    navigator.vibrate(15);
  }

  themeButton.style.transform = "scale(0.96)";
  setTimeout(() => {
    boton.style.transform = "";
  }, 80);
});

    
    
    
    if (valor === "C") {
      clearScreen();
      return;
    }
    
   if (valor === "⌫") {
  if (operador === "") {
    operando1 = operando1.slice(0, -1);
    pantalla.textContent = operando1 === "" ? "0" : operando1;
  } else if (operando2 === "") {
    operador = "";
    pantalla.textContent = operando1 === "" ? "0" : operando1;
  } else {
    operando2 = operando2.slice(0, -1);
    pantalla.textContent =
      operando2 === ""
        ? `${operando1} ${operador}`
        : `${operando1} ${operador} ${operando2}`;
  }
  return;
}

    
    if (valor === '√') {
      if (operador === "") {
        if (operando1 !== "") {
          let num = parseFloat(operando1);
          if (num >= 0) {
            operando1 = Math.sqrt(num).toString();
            pantalla.textContent = operando1;
          } else {
            pantalla.textContent = "Error (Num -)";
            setTimeout(clearScreen, 1500);
          }
        }
      } else {
        if (operando2 !== "") {
          let num = parseFloat(operando2);
          if (num >= 0) {
            operando2 = Math.sqrt(num).toString();
            pantalla.textContent = operando1 + " " + operador + " " + operando2;
          } else {
            pantalla.textContent = "Error (Num -)";
            setTimeout(clearScreen, 1500);
          }
        }
      }
      return;
    }
    
    if (valor === '%') {
      if (operador === "") {
        if (operando1 !== "") {
          operando1 = (parseFloat(operando1) / 100).toString();
          pantalla.textContent = operando1;
        }
      } else {
        if (operando2 !== "") {
          operando2 = (parseFloat(operando2) / 100).toString();
          pantalla.textContent = operando1 + " " + operador + " " + operando2;
        }
      }
      return;
    }
    
    if (valor === '.') {
      if (operador === "") {
        if (operando1 === "") {
          operando1 = "0.";
        } else if (!operando1.includes('.')) {
          operando1 += ".";
        }
        pantalla.textContent = operando1;
      } else {
        if (operando2 === "") {
          operando2 = "0.";
        } else if (!operando2.includes('.')) {
          operando2 += ".";
        }
        pantalla.textContent = operando1 + " " + operador + " " + operando2;
      }
      return;
    }
    
    if (valor === "+" || valor === "-" || valor === "*" || valor === "/") {
      if (operando1 !== "") {
        operador = valor;
        pantalla.textContent = operando1 + " " + operador;
      }
      return;
    }
    
    if (valor === "=") {
      if (operando1 !== "" && operando2 !== "" && operador !== "") {
        let resultado = 0;
        let num1 = parseFloat(operando1);
        let num2 = parseFloat(operando2);
        
        switch (operador) {
          case "+":
            resultado = num1 + num2;
            break;
            
          case "-":
            resultado = num1 - num2;
            break;
            
          case "*":
            resultado = num1 * num2;
            break;
            
          case "/":
            if (num2 === 0) {
              resultado = "Error (Div 0)";
              if (navigator.vibrate) {
                navigator.vibrate(900);
              }
              setTimeout(clearScreen, 2000);
            } else {
              resultado = num1 / num2;
            }
            break;
        }
        
        pantalla.textContent = resultado;
        operando1 = resultado.toString();
        operando2 = "";
        operador = "";
      }
      return;
    }
    
    if (operador === "") {
      operando1 += valor;
      pantalla.textContent = operando1;
    } else {
      operando2 += valor;
      pantalla.textContent = operando1 + " " + operador + " " + operando2;
    }
  });
});

function clearScreen() {
  operando1 = "";
  operando2 = "";
  operador = "";
  pantalla.textContent = "0";
}

pwroffButton.addEventListener("click", () => {
  playClick();
  setTimeout(() => {
    window.location.href = "about:blank";
  }, 350);
});


themeButton.addEventListener("click", () => {
  playClick();
  
  if (document.body.style.backgroundColor === "rgb(60, 58, 58)") {
    document.body.style.backgroundColor = "rgb(243, 243, 243)";
    pantalla.style.color = "black";
    themeButton.textContent = "🌙";
    
    themeButton.style.background = "rgb(255, 245, 245)";
    pwroffButton.style.background = "rgb(255, 245, 245)";
    tittle.style.textShadow = '-1px -1px 2px rgba(0, 0, 0, .2)';
    
    calculadora.style.boxShadow = "-10px 20px 12px 0px rgba(0, 0, 0, 0.5), 0px 0px 20px 0px rgba(0, 0, 0, 0.5)";
    
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
  } else {
    tittle.style.textShadow = '-1px -1px 2px rgba(255, 255, 255, .8)';
    document.body.style.backgroundColor = "rgb(60, 58, 58)";
    themeButton.style.background = "rgb(60, 58, 58)";
    pwroffButton.style.background = "rgb(60, 58, 58)";
    themeButton.textContent = "🌞";
    pantalla.style.color = "rgba(255, 210, 120, 1)";
    
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
  }
});