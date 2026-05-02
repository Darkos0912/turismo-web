$(document).ready(function () {
    console.log("jQuery está funcionando");
});

$(document).ready(function () {
    $("#titulo-hero")
        .hide()
        .fadeIn(1500);

    $("#subtitulo-hero")
        .hide()
        .delay(500)
        .fadeIn(1500);
});

/* $(document).ready(function() {
    $(".numero").each(function() {
        
        let $this = $(this);
        let valorFinal = parseInt($this.attr("data-num"));

        $({ contador: 0}).animate({ contador: valorFinal }, {
            duration: 2000,
            easing: "swing",
            step: function() {
                $this.text(Math.floor(this.contador));
            },

            complete: function() {
                $this.text(valorFinal);
            }
        });
    });
});*/

$(document).ready(function () {

    $(".numero").each(function () {

        let $this = $(this);
        let valorFinal = parseInt($this.data("num"));
        let duracion = 2000; // duración total (ms)
        let incremento = valorFinal / (duracion / 20);

        let contador = 0;

        let intervalo = setInterval(function () {

            contador += incremento;

            if (contador >= valorFinal) {
                $this.text(valorFinal);
                clearInterval(intervalo);
            } else {
                $this.text(Math.floor(contador));
            }

        }, 20);

    });

});

$(document).ready(function () {

    $(".filtro").click(function () {

        let filtro = $(this).data("filtro");

        $(".filtro").removeClass("activo");
        $(this).addClass("activo");

        if (filtro === "all") {
            $(".item").fadeIn();
        } else {
            $(".item").hide();
            $(".item." + filtro).fadeIn();
        }

    });

});

$(document).ready(function () {

    $(".rating label").click(function () {

        let estrellas = $(this).parent().find("label");

        estrellas.removeClass("activa");

        $(this).addClass("activa");
        $(this).prevAll("label").addClass("activa");

    });
});

$(document).ready(function () {
    $(".card-flip").click(function () {
        $(this).toggleClass("flip");
    });
})

$(document).ready(function() {

    // VALIDACIÓN EN TIEMPO REAL
    $("#formContacto input, #formContacto textarea").on("input", function() {

        if ($(this).val().trim() === "") {
            $(this).css("border", "2px solid red");
        } else {
            $(this).css("border", "2px solid green");
        }

    });

    // ENVÍO
    $("#formContacto").submit(function(e) {

        e.preventDefault();

        $("#spinner").removeClass("d-none");

        setTimeout(function() {

            $("#spinner").addClass("d-none");

            let modal = new bootstrap.Modal(document.getElementById("modalConfirmacion"));
            modal.show();

            $("#formContacto")[0].reset();
            $("#formContacto input, #formContacto textarea").css("border", "");

        }, 2000);

    });

});

$(document).ready(function() {
    $('[data-bs-toggle="tooltip"]').tooltip();
});

$(document).ready(function() {

    $(".filtro-blog").click(function() {

        let categoria = $(this).data("categoria");

        if (categoria === "all") {
            $(".post").fadeIn();
        } else {
            $(".post").hide();
            $(".post." + categoria).fadeIn();
        }

    });

});

$(window).scroll(function() {

    $(".animado").each(function() {

        let top = $(this).offset().top;
        let scroll = $(window).scrollTop() + $(window).height();

        if (scroll > top) {
            $(this).addClass("visible");
        }

    });

});

$(document).ready(function() {

    $(".opcion").click(function() {

        let correcto = $(this).data("correcto");

        if (correcto) {
            $("#feedback").html("<p style='color:green;'>✔ Correcto! Es una señal de phishing.</p>");
        } else {
            $("#feedback").html("<p style='color:red;'>❌ Incorrecto. Este es un intento de fraude.</p>");
        }

    });

});