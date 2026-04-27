let pelaaja = 1;
let pisteet = [0, 0]; // 2 pelaajaa
let kierros = 0;

function heitto(){

    let noppa = Math.floor(Math.random() * 6) + 1;

    if(noppa === 1){
        kierros = 0;
        vaihdaPelaaja();
        document.getElementById("viesti").textContent = "Heitit 1! Vuoro vaihtuu.";
    } else {
        kierros += noppa;
        document.getElementById("viesti").textContent = "Heitit: " + noppa;
    }

    paivita();
}

function pida(){

    pisteet[pelaaja - 1] += kierros;
    kierros = 0;

    if(pisteet[pelaaja - 1] >= 100){
        document.getElementById("viesti").textContent = "Pelaaja " + pelaaja + " voitti!";
        return;
    }

    vaihdaPelaaja();
    paivita();
}

function vaihdaPelaaja(){
    pelaaja = pelaaja === 1 ? 2 : 1;
}

function paivita(){
    document.getElementById("pelaaja").textContent = pelaaja;
    document.getElementById("pisteet").textContent = pisteet[pelaaja - 1];
    document.getElementById("kierros").textContent = kierros;
}