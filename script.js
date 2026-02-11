function letrehoz() {

    let darab = parseInt(document.getElementById("elemek_szam").value);

    let div = document.getElementById("DIV_generalt_lista");

    let ol = document.createElement("ol");

    for (let i = 1; i <= darab; i++) {
        let li = document.createElement("li");

        let box = document.createElement("div");
        box.className = "doboz";

        li.appendChild(box);
        ol.appendChild(li);
    }
    div.appendChild(ol);
}

function szinez() {

    let n = parseInt(document.getElementById("nth_n").value);

    let first = parseInt(document.getElementById("nth_first").value);

    let szin = document.getElementById("szinek_listaja").value;

    let div = document.getElementById("DIV_generalt_lista");

    let listak = div.getElementsByTagName("ol");

    for (let j = 0; j < listak.length; j++) {
        let ol = listak[j];
        let elemek = ol.getElementsByTagName("li");

        for (let i = 0; i < elemek.length; i++) {
            let index = i + 1;

            if (index >= first && (index - first) % n === 0) {
                elemek[i].style.backgroundColor = szin;
            }
        }
    }
}

function szinekTorles() {
    
    let div = document.getElementById("DIV_generalt_lista");

    let listak = div.getElementsByTagName("ol");

    for (let j = 0; j < listak.length; j++) {
        let ol = listak[j];
        let elemek = ol.getElementsByTagName("li");

        for (let i = 0; i < elemek.length; i++) {
            elemek[i].style.backgroundColor = "";
        }
    }
}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}
