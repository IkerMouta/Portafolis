// Declarar variables per a les habilitats i per la informació
let habilitats = document.querySelectorAll('.habilitat');
let informacio = document.querySelector('#informacio-habilitat');

// Exemples de codi
let codis = {
    // HTML
    html: `<pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;La meva pàgina&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hola, món&lt;/h1&gt;
    &lt;p&gt;Aquesta és la meva pàgina web&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`,

    // CSS
    css: `<pre><code>body {
    background-color: lightblue;
    font-family: Arial;
}

h1 {
    color: midnightblue;
    text-align: center;
}</code></pre>`,

    // JavaScript
    javascript: `<pre><code>function saludar() {
    alert("Hola, benvingut al meu portafolis");
}

saludar();</code></pre>`,

    // PHP
    php: `<pre><code>&lt;?php
$nom = "Iker";
echo "Hola, " . $nom;
?&gt;</code></pre>`
};

// Canviar el codi quan es prem un botó
habilitats.forEach(function(boto) {
    boto.addEventListener('click', function() {
        let llenguatge = boto.getAttribute('data-codi');

        informacio.innerHTML = codis[llenguatge];

        habilitats.forEach(function(element) {
            element.classList.remove('seleccionada');
        });

        boto.classList.add('seleccionada');
    });
});

// Mostrar les seccions quan apareixen a la pantalla
let seccionsAnimades = document.querySelectorAll('.animacio');

let observador = new IntersectionObserver(function(elements) {
    elements.forEach(function(element) {
        if (element.isIntersecting) {
            element.target.classList.add('mostrar');
        }
    });
}, {
    threshold: 0.15
});

seccionsAnimades.forEach(function(seccio) {
    observador.observe(seccio);
});

// Marcar al menú la secció actual
let seccions = document.querySelectorAll('main section');
let enllacosMenu = document.querySelectorAll('nav a[href^="#"]');

let observadorMenu = new IntersectionObserver(function(elements) {
    elements.forEach(function(element) {
        if (element.isIntersecting) {
            enllacosMenu.forEach(function(enllac) {
                enllac.classList.remove('actiu');
            });

            let enllacActual = document.querySelector(
                'nav a[href="#' + element.target.id + '"]'
            );

            if (enllacActual) {
                enllacActual.classList.add('actiu');
            }
        }
    });
}, {
    threshold: 0.5
});

seccions.forEach(function(seccio) {
    observadorMenu.observe(seccio);
});

// Mostrar o amagar el botó per tornar amunt
let botoAmunt = document.querySelector('#tornar-amunt');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        botoAmunt.style.display = 'block';
    } else {
        botoAmunt.style.display = 'none';
    }
});

// Tornar a l'inici de la pàgina
botoAmunt.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Actualitzar l'any del peu de pàgina
let peuPagina = document.querySelector('#peu-pagina');
peuPagina.textContent = '© Iker Mouta ' + new Date().getFullYear();
