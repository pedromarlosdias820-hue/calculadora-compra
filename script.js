function calcular() {

    let produto = Number(document.getElementById("valor").value);

    let frete = Number(document.getElementById("frete").value);

    let prod_fret = produto + frete;

    let desconto = 30 / 100 * prod_fret;

    let final = prod_fret - desconto;

    document.getElementById("freteResultado").textContent = frete.toFixed(2);
    
    document.getElementById("desconto").textContent = desconto.toFixed(2);

    document.getElementById("final").textContent = final.toFixed(2);
}