const canvas = document.getElementById("riemannLõuend");
var slider = document.getElementById("myRange");
const ctx = canvas.getContext("2d");

// Joonesta teljed ja ruudustik
function joonestaTeljed() {

    // ruudustiku horisontaalsed jooned
    for (let i = 1; i < 6; i++) {
        ctx.beginPath();
        ctx.strokeStyle = "#d3d3d3"
        ctx.moveTo(0, i * 100);
        ctx.lineTo(1200, i * 100);
        ctx.stroke();
    }

    // ruudustiku vertikaalsed jooned
    for (let i = 1; i < 6; i++) {
        ctx.beginPath();
        ctx.strokeStyle = "#d3d3d3"
        ctx.moveTo(i * 200, 0);
        ctx.lineTo(i * 200, 600);
        ctx.stroke();
    }

    // x-telg
    ctx.beginPath();
    ctx.strokeStyle = "black"
    ctx.moveTo(0, 400);
    ctx.lineTo(1200, 400);
    ctx.stroke();

    // y-telg
    ctx.beginPath();
    ctx.strokeStyle = "black"
    ctx.moveTo(200, 0);
    ctx.lineTo(200, 600);
    ctx.stroke();
}




// Nupuvajutusel näitab lõuend uut funktsiooni

var valitudFunktsiooniIndeks = 0;
const element = document.querySelectorAll(".funktsiooniMuutmiseNupp");

element.forEach(function(button) {
    button.addEventListener("click", function() {
    valitudFunktsiooniIndeks = Number(button.dataset.value);
    uuenda();
    });
});




// Funktsioonid, mida Riemanni lõuend näitab

function linear(pos_x) {
    let y = (pos_x - 200) / 2 - 100;
    return y;
}

function sin(pos_x) {
    //y = sin x
    let y = Math.sin(pos_x / 100 - 2) * 100;
    return y;
}

function ruut(pos_x) {
    // y = 
    let y = ((pos_x - 400) / 16) ** 2 - 200;
    return y;
}

function arctan(pos_x) {
    let y = Math.atan(pos_x / 100 - 2) * 100;
    return y;
}




// Joonistavad lõuendile funktsioonide graafikujoone

function sin_graph() {
    ctx.fillStyle = "red";
    for (let x = 0; x < 1200; x++) {
        let y = sin(x - Math.PI * 100) + 400;
        ctx.fillRect(x, y, 1, 1);
    }
}


function ruut_graph() {
    ctx.fillStyle = "red";
    for (let x = 0; x <1200; x++) {
        let y = ruut(x) - 400;
        ctx.fillRect(x, -y, 1, 1);
    }
}


function arctan_graph() {
    ctx.fillStyle = "red";
    for (let x = 0; x < 1200; x++) {
        let y = arctan(-(x - Math.PI * 100)+85) + 400;
        ctx.fillRect(x, y, 1, 1);
    }
}




// Joonestamine

// joonesta 1 ristkülik lõuendil
function joonestaRistkülik(pos_x, l, p, pos_y) {
    ctx.strokeStyle = "blue"
    ctx.beginPath();
    ctx.globalAlpha = 0.2;
    ctx.rect(pos_x, pos_y, l, p);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
}

// joonestab ristkülikud lõuendile ja arvutab nende pindala
function tsykkel(funktsioon, l){
    var pos_y = -funktsioon(0) + 400;
    var summa = 0;
    for (let pos_x = 0; pos_x < 1200; pos_x += l) {
        let p = funktsioon(pos_x);
        let vahe = funktsioon(pos_x + l) - funktsioon(pos_x);
        joonestaRistkülik(pos_x, l, p, pos_y);
        pos_y -= vahe;
        summa += p * l;
        
    } 
    return (summa / 10000);
}

// Joonestab lõuendi ümber
function uuenda() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    joonestaTeljed();
    let ristkülikuLaius = 1200 / Number(slider.value);
    var pindalaSummaTekst = document.getElementById("sum");

    var ristkülikuteSummaTekst = document.getElementById("ristkülikuteSummaTekst");
    ristkülikuteSummaTekst.innerHTML = slider.value;

    if (valitudFunktsiooniIndeks == 0) {
        ctx.beginPath();
        ctx.strokeStyle = "red"
        ctx.moveTo(0, 600);
        ctx.lineTo(1200, 0);
        ctx.stroke();
        pindalaSummaTekst.innerHTML = tsykkel(linear, ristkülikuLaius).toFixed(4);
    }
    else if (valitudFunktsiooniIndeks == 1) {
        sin_graph();
        pindalaSummaTekst.innerHTML = tsykkel(sin, ristkülikuLaius).toFixed(4);
    }
    else if (valitudFunktsiooniIndeks == 2) {
        ruut_graph();
        pindalaSummaTekst.innerHTML = tsykkel(ruut, ristkülikuLaius).toFixed(4);
    }
    else if (valitudFunktsiooniIndeks == 3) {
        arctan_graph()
        pindalaSummaTekst.innerHTML = tsykkel(arctan, ristkülikuLaius).toFixed(4);
    }
}

slider.oninput = uuenda;
uuenda();