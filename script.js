function toggleMenu() {
	document.getElementById('menu').classList.toggle('activo');
}
let c = 0;
const s = document.querySelectorAll('.diapositiva-carrusel');
const t = document.getElementById('seguim');
const ind = document.getElementById('indicadores');
if (s.length > 0 && t && ind) {
	for (let i = 0; i < s.length; i++) {
		const d = document.createElement('div');
		d.classList.add('indicador');
		if (i === 0) d.classList.add('activo');
		d.onclick = () => { c = i; actualizar(); };
		ind.appendChild(d);
	}
	function actualizar() {
		t.style.transform = `translateX(-${c * 100}%)`;
		document.querySelectorAll('.indicador').forEach((el, i) => el.classList.toggle('activo', i === c));
	}
	function moverDiapositiva(d) {
		c += d;
		if (c < 0) c = s.length - 1;
		else if (c >= s.length) c = 0;
		actualizar();
	}
	setInterval(() => moverDiapositiva(1), 5000);
	let x1 = 0, x2 = 0;
	t.addEventListener('touchstart', (e) => x1 = e.changedTouches[0].screenX);
	t.addEventListener('touchend', (e) => {
		x2 = e.changedTouches[0].screenX;
		if (x2 < x1 - 50) moverDiapositiva(1);
		if (x2 > x1 + 50) moverDiapositiva(-1);
	});
}
document.addEventListener('DOMContentLoaded', function() {
	const videos = document.querySelectorAll('iframe[id^="video-youtube"]');
	if (videos.length > 0) {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				const iframe = entry.target;
				const src = iframe.src;
				if (entry.isIntersecting) {
					if (!src.includes('&autoplay=1')) {
						iframe.src = src + '&autoplay=1';
					}
				} else {
					if (src.includes('&autoplay=1')) {
						iframe.src = src.replace('&autoplay=1', '');
					}
				}
			});
		}, { threshold: 0.5 });
		videos.forEach(video => {
			observer.observe(video);
		});
	}
});
function cerrarBanner() {
	const banner = document.getElementById('banner');
	if (banner) {
		banner.classList.add('oculto');
	}
}
function setCookie(name, value, days) {
	var expires = "";
	if (days) {
		var date = new Date();
		date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
		expires = "; expires=" + date.toUTCString();
	}
	document.cookie = name + "=" + (value || "") + expires + "; path=/";
}
function getCookie(name) {
	var nameEQ = name + "=";
	var ca = document.cookie.split(';');
	for (var i = 0; i < ca.length; i++) {
		var c = ca[i];
		while (c.charAt(0) == ' ') c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
	}
	return null;
}
function eraseCookie(name) {
	document.cookie = name + '=; Max-Age=-99999999;';
}
function leerCookie() {
	const barraCookies = document.getElementById('barraaceptacion');
	if (barraCookies) {
		if (getCookie('aceptar_cookie') != '1') {
			barraCookies.style.display = 'block';
		} else {
			barraCookies.style.display = 'none';
		}
	}
}
function ponerCookie() {
	setCookie('aceptar_cookie', '1', 365);
	const barraCookies = document.getElementById('barraaceptacion');
	if (barraCookies) {
		barraCookies.style.display = 'none';
	}
}
$(document).ready(function() {
	leerCookie();
	
	$("#contenedor-menu input").click(function() {
		ponerCookie();
	});
});
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('contactForm');
	
	if (form) {
		const inputs = form.querySelectorAll('input');
		inputs.forEach(input => {
			input.addEventListener('blur', () => {
				validateField(input);
			});

			input.addEventListener('input', () => {
				if (input.parentElement.classList.contains('error')) {
					validateField(input);
				}
			});
		});
		function validateField(input) {
			const formGroup = input.parentElement;
			
			if (!input.value.trim()) {
				formGroup.classList.add('error');
				input.style.borderColor = '#ff4444';
				input.style.backgroundColor = '#ff44441a';
				return false;
			} else if (input.type === 'email' && !isValidEmail(input.value)) {
				formGroup.classList.add('error');
				input.style.borderColor = '#ff4444';
				input.style.backgroundColor = '#ff44441a';
				return false;
			} else if (input.type === 'tel' && !isValidPhone(input.value)) {
				formGroup.classList.add('error');
				input.style.borderColor = '#ff4444';
				input.style.backgroundColor = '#ff44441a';
				return false;
			} else {
				formGroup.classList.remove('error');
				input.style.borderColor = '#c89b3c';
				input.style.backgroundColor = '#0a1428';
				return true;
			}
		}
		function isValidEmail(email) {
			const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			return re.test(email);
		}
		function isValidPhone(phone) {
			const re = /^[0-9]{9}$/;
			return re.test(phone);
		}
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			let isValid = true;
			inputs.forEach(input => {
				if (!validateField(input)) {
					isValid = false;
				}
			});
			if (isValid) {
				const formData = new FormData(form);
				fetch(form.action, {
					method: 'POST',
					body: formData
				})
				.then(response => response.json())
				.then(data => {
					console.log('Éxito:', data);
					alert('Formulario enviado correctamente! Revisa la consola para ver los datos.');
					form.reset();
				})
				.catch(error => {
					console.error('Error:', error);
					alert('Hubo un error al enviar el formulario.');
				});
			} else {
				alert('Por favor, corrige los errores en el formulario.');
			}
		});
	}
});
document.addEventListener('DOMContentLoaded', function() {
	const galeriaGrid = document.getElementById('galeriaGrid');
	if (!galeriaGrid) return;
	const campeones = [
		{
			nombre: "Ahri",
			rol: "Mago",
			categoria: "mago",
			descripcion: "Ahri es una vastaya con conexión innata a la magia latente de Runaterra. Puede crear orbes de energía mágica pura, seducir a sus enemigos y consumir su esencia vital. Su agilidad y encanto la convierten en una amenaza mortal.",
			imagen: "img/ahri.jpg"
		},
		{
			nombre: "Yasuo",
			rol: "Luchador / Asesino",
			categoria: "luchador",
			descripcion: "Yasuo es un espadachín jonio decidido y ágil que usa el mismo viento contra sus enemigos. Fue acusado injustamente de asesinar a su maestro, y ahora busca limpiar su nombre mientras domina el arte del viento.",
			imagen: "img/yasuo.jpg"
		},
		{
			nombre: "Jinx",
			rol: "Tirador",
			categoria: "tirador",
			descripcion: "Una criminal maniática e impulsiva de Zaun, Jinx vive para causar caos y destrucción. Con un arsenal de armas mortíferas, deja un rastro de caos allá donde va, riéndose de la anarquía que crea.",
			imagen: "img/jinx.jpg"
		},
		{
			nombre: "Lee Sin",
			rol: "Luchador",
			categoria: "luchador",
			descripcion: "Un maestro de las artes marciales jonio, Lee Sin es un guerrero ciego que domina las técnicas ancestrales. Usa su fuerza interior y habilidades sobrehumanas para luchar con disciplina absoluta.",
			imagen: "img/leesin.jpg"
		},
		{
			nombre: "Lux",
			rol: "Mago / Soporte",
			categoria: "mago",
			descripcion: "Lux es una maga de Demacia que puede manipular la luz. A pesar de que la magia está prohibida en su tierra, ella lucha por encontrar su lugar entre la luz y la oscuridad, usando sus poderes para proteger a los demás.",
			imagen: "img/lux.jpg"
		},
		{
			nombre: "Zed",
			rol: "Asesino",
			categoria: "asesino",
			descripcion: "Zed es el líder de la Orden de la Sombra, un maestro del combate sin honor que domina las artes oscuras. Usa sombras letales para acabar con sus enemigos rápidamente, sin dejar rastro.",
			imagen: "img/zed.jpeg"
		},
		{
			nombre: "Ezreal",
			rol: "Tirador / Mago",
			categoria: "tirador",
			descripcion: "Un explorador aventurero de Piltover, Ezreal recorre el mundo en busca de reliquias antiguas. Porta un guantelete mágico que le otorga increíbles poderes arcanos y habilidades de teletransporte.",
			imagen: "img/ezreal.jpg"
		},
		{
			nombre: "Akali",
			rol: "Asesino",
			categoria: "asesino",
			descripcion: "Abandonando la Orden Kinkou, Akali ahora ataca sola, lista para ser el arma mortal que su gente necesita. Usa sigilo y velocidad para eliminar a sus objetivos sin ser vista.",
			imagen: "img/akali.jpg"
		},
		{
			nombre: "Thresh",
			rol: "Soporte",
			categoria: "soporte",
			descripcion: "Thresh es un ser sádico y astuto que recolecta almas atormentadas. Con su linterna y cadenas, atrapa a los incautos y los arrastra a una eternidad de sufrimiento en las Islas de la Sombra.",
			imagen: "img/thresh.jpg"
		},
		{
			nombre: "Garen",
			rol: "Luchador / Tanque",
			categoria: "tanque",
			descripcion: "Garen es un guerrero noble y orgulloso miembro de la Vanguardia de Demacia. Empuñando su espada masiva, es un símbolo de fuerza y justicia, protegiendo a su reino de cualquier amenaza.",
			imagen: "img/garen.jpg"
		},
		{
			nombre: "Malphite",
			rol: "Tanque",
			categoria: "tanque",
			descripcion: "Malphite es un coloso de roca viviente, un fragmento de la montaña. Su cuerpo de piedra le otorga una resistencia sobrenatural, y su golpe devastador puede cambiar el rumbo de cualquier batalla.",
			imagen: "img/malphite.jpg"
		},
		{
			nombre: "Talon",
			rol: "Asesino",
			categoria: "asesino",
			descripcion: "Talon es la cuchilla en la oscuridad, un asesino silencioso que sirve a la Casa Du Couteau. Sus cuchillas vuelan con precisión mortal, eliminando objetivos antes de que sepan que están siendo cazados.",
			imagen: "img/talon.jpg"
		}
	];
	let indiceActual = 0;
	function crearGaleria() {
		galeriaGrid.innerHTML = '';
		campeones.forEach((campeon, index) => {
			const item = document.createElement('div');
			item.className = 'galeria-item';
			item.setAttribute('data-categoria', campeon.categoria);
			item.setAttribute('data-index', index);
			
			item.innerHTML = `
				<img src="${campeon.imagen}" alt="${campeon.nombre}">
				<div class="galeria-info">
					<h3>${campeon.nombre}</h3>
					<p>${campeon.rol}</p>
				</div>
			`;
			item.addEventListener('click', function() {
				abrirModal(index);
			});
			galeriaGrid.appendChild(item);
		});
	}
	const filtros = document.querySelectorAll('.filtro-btn');
	filtros.forEach(btn => {
		btn.addEventListener('click', function() {
			filtros.forEach(b => b.classList.remove('activo'));
			this.classList.add('activo');
			const filtro = this.getAttribute('data-filter');
			const items = document.querySelectorAll('.galeria-item');
			items.forEach(item => {
				if (filtro === 'todos' || item.getAttribute('data-categoria') === filtro) {
					item.classList.remove('oculto');
				} else {
					item.classList.add('oculto');
				}
			});
		});
	});
	const modal = document.getElementById('modalGaleria');
	const imagenModal = document.getElementById('imagenModal');
	const nombreModal = document.getElementById('nombreModal');
	const rolModal = document.getElementById('rolModal');
	const descripcionModal = document.getElementById('descripcionModal');
	const cerrarModal = document.getElementById('cerrarModal');
	const anteriorModal = document.getElementById('anteriorModal');
	const siguienteModal = document.getElementById('siguienteModal');
	function abrirModal(index) {
		indiceActual = index;
		const campeon = campeones[index];

		imagenModal.src = campeon.imagen;
		nombreModal.textContent = campeon.nombre;
		rolModal.textContent = campeon.rol;
		descripcionModal.textContent = campeon.descripcion;

		modal.classList.add('mostrar');
		document.body.style.overflow = 'hidden';
	}
	function cerrarModalFunc() {
		modal.classList.remove('mostrar');
		document.body.style.overflow = 'auto';
	}
	function navegarModal(direccion) {
		indiceActual += direccion;
		if (indiceActual < 0) indiceActual = campeones.length - 1;
		if (indiceActual >= campeones.length) indiceActual = 0;
		const campeon = campeones[indiceActual];
		imagenModal.src = campeon.imagen;
		nombreModal.textContent = campeon.nombre;
		rolModal.textContent = campeon.rol;
		descripcionModal.textContent = campeon.descripcion;
	}
	cerrarModal.addEventListener('click', cerrarModalFunc);
	anteriorModal.addEventListener('click', () => navegarModal(-1));
	siguienteModal.addEventListener('click', () => navegarModal(1));
	modal.addEventListener('click', function(e) {
		if (e.target === modal) {
			cerrarModalFunc();
		}
	});
	document.addEventListener('keydown', function(e) {
		if (modal.classList.contains('mostrar')) {
			if (e.key === 'Escape') cerrarModalFunc();
			if (e.key === 'ArrowLeft') navegarModal(-1);
			if (e.key === 'ArrowRight') navegarModal(1);
		}
	});
	crearGaleria();
});