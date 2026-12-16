// Declarar variables per a les imatges i per la finestra
let imatges = document.querySelectorAll('.imatge_certificat');
let finestra = document.querySelector('#finestra-certificat');
let imatgeAmpliada = document.querySelector('#imatge-ampliada');
let botoTancar = document.querySelector('#tancar-certificat');

// Ampliar el certificat quan es prem
imatges.forEach(function(imatge) {
    imatge.addEventListener('click', function() {
        imatgeAmpliada.src = imatge.src;
        imatgeAmpliada.alt = imatge.alt;
        finestra.style.display = 'flex';
    });
});

// Tancar la finestra
botoTancar.addEventListener('click', function() {
    finestra.style.display = 'none';
});

// Tancar quan es prem fora de la imatge
finestra.addEventListener('click', function(event) {
    if (event.target === finestra) {
        finestra.style.display = 'none';
    }
});

// Tancar amb la tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        finestra.style.display = 'none';
    }
});

// Actualitzar l'any del peu de pàgina
let peuPagina = document.querySelector('#peu-pagina');
peuPagina.textContent = '© Iker Mouta ' + new Date().getFullYear();
