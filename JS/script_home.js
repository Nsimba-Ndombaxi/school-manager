
function gostar(id, n_id) {
    var gosto = document.getElementById(`${id}`)
    var num_gosto = document.getElementById(`${n_id}`)
    if (`${window.location.protocol}//${window.location.host}/SRC/Img/card_gosto.png` === gosto.src) {
        gosto.src = "SRC/Img/card_gosto_clicado.png"
        num_gosto.innerHTML = parseInt(num_gosto.innerHTML) + 1
    } else {
        gosto.src = "SRC/Img/card_gosto.png"
        num_gosto.innerHTML = parseInt(num_gosto.innerHTML) - 1
    }
    console.log(gosto.src)
    console.log(window.location.host)
    console.log(window.location.protocol)
    console.log(`${window.location.protocol}//${window.location.host}/SRC/Img/card_gosto_clicado.png`)
    console.log(`${window.location.protocol}//${window.location.host}/SRC/Img/card_gosto.png` === gosto.src)
}


function mostrar_caixa_comentarios(ca) {
    var caixa_comen = document.getElementById(`${ca}`);
    caixa_comen.style.transform = "translateY(0px)"
    caixa_comen.focus()
}
function esconder_caixa_comentarios(ca, es) {
    var caixa_comen = document.getElementById(`${ca}`);
    var escrever_comen = document.getElementById(`${es}`);
    escrever_comen.addEventListener("focus", () => {
        caixa_comen.style.transform = "translateY(0px)"
        return
    })
    caixa_comen.style.transform = "translateY(400px)"

}

function enviar_comen(lo, es, ca, n_co) {
    var caixa_comen = document.getElementById(`${ca}`);
    caixa_comen.style.transform = "translateY(0px)"
    var local_comentarios = document.getElementById(`${lo}`);
    var escrever_comen = document.getElementById(`${es}`);
    var num_comentario = document.getElementById(`${n_co}`);
    if (escrever_comen.value != null && escrever_comen.value != "") {

        const comentario = `
     <div class="comentario">
            <img src="SRC/Img/usuario.jpg" alt="">
            <p>${escrever_comen.value}</p>
    </div>
    `
        local_comentarios.innerHTML += comentario;
        local_comentarios.scrollTop = local_comentarios.scrollHeight
        escrever_comen.value = ""
    }
    caixa_comen.focus()
    num_comentario.innerHTML = local_comentarios.getElementsByClassName("comentario").length
}



