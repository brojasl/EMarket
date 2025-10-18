/*Definimos los datos para los productos y sus imágenes*/
        const products = [
            { id: 1, name: 'Manzanas Orgánicas', category: 'frutas', price: 12.99, description: 'Manzanas rojas frescas y jugosas', image: 'images/productos/manzana.jpg' },
            { id: 2, name: 'Plátanos Orgánicos', category: 'frutas', price: 8.99, description: 'Plátanos maduros ricos en potasio', image: 'images/productos/platanos.jpg' },
            { id: 3, name: 'Naranjas Orgánicas', category: 'frutas', price: 10.99, description: 'Naranjas dulces llenas de vitamina C', image: 'images/productos/naranjas.jpg' },
            { id: 4, name: 'Fresas Orgánicas', category: 'frutas', price: 15.99, description: 'Fresas frescas y deliciosas', image: 'images/productos/fresas.jpg' },
            { id: 5, name: 'Espinacas Orgánicas', category: 'verduras', price: 6.99, description: 'Espinacas frescas ricas en hierro', image: 'images/productos/espinacas.jpg' },
            { id: 6, name: 'Tomates Orgánicos', category: 'verduras', price: 9.99, description: 'Tomates rojos jugosos y sabrosos', image: 'images/productos/tomates.jpg' },
            { id: 7, name: 'Zanahorias Orgánicas', category: 'verduras', price: 7.99, description: 'Zanahorias crujientes y dulces', image: 'images/productos/zanahorias.jpg' },
            { id: 8, name: 'Brócoli Orgánico', category: 'verduras', price: 11.99, description: 'Brócoli fresco lleno de nutrientes', image: 'images/productos/brocoli.jpg' },
            { id: 9, name: 'Quinoa Orgánica', category: 'granos', price: 18.99, description: 'Quinoa premium rica en proteínas', image: 'images/productos/quinua.jpg' },
            { id: 10, name: 'Arroz Integral', category: 'granos', price: 14.99, description: 'Arroz integral de grano largo', image: 'images/productos/arroz.jpg' },
            { id: 11, name: 'Avena Orgánica', category: 'granos', price: 13.99, description: 'Avena integral para desayunos saludables', image: 'images/productos/avena.jpg' },
            { id: 12, name: 'Lentejas Orgánicas', category: 'legumbres', price: 11.99, description: 'Lentejas rojas ricas en fibra', image: 'images/productos/lentejas.jpg' },
            { id: 13, name: 'Garbanzos Orgánicos', category: 'legumbres', price: 12.99, description: 'Garbanzos de alta calidad', image: 'images/productos/garbanzo.jpg' },
            { id: 14, name: 'Frijoles Negros', category: 'legumbres', price: 10.99, description: 'Frijoles negros nutritivos', image: 'images/productos/frijoles.jpg' }
        ];

        /* Datos para los artículos del Blog*/
        const blogArticles = {
            1: {
                title: 'Beneficios de una Alimentación Orgánica',
                date: '15 de Octubre, 2025',
                image: 'images/blog/frutasblog01.jpg',
                content: `
                    <h4>¿Por qué elegir alimentos orgánicos?</h4>
                    <p>Los alimentos orgánicos son cultivados sin el uso de pesticidas sintéticos, fertilizantes químicos o modificaciones genéticas. Esta forma de agricultura respeta los ciclos naturales y promueve la biodiversidad.</p>
                    
                    <h5>Principales beneficios para tu salud:</h5>
                    <ul>
                        <li><strong>Mayor contenido nutricional:</strong> Los estudios demuestran que los alimentos orgánicos contienen hasta un 60% más de antioxidantes que los convencionales.</li>
                        <li><strong>Sin residuos tóxicos:</strong> Al no usar pesticidas químicos, reduces la exposición a sustancias potencialmente dañinas.</li>
                        <li><strong>Mejor sabor:</strong> Los alimentos orgánicos suelen tener un sabor más intenso y auténtico debido a que maduran de forma natural.</li>
                        <li><strong>Más omega-3:</strong> La carne y lácteos orgánicos contienen aproximadamente 50% más ácidos grasos omega-3.</li>
                        <li><strong>Sistema inmunológico fortalecido:</strong> Los nutrientes adicionales ayudan a fortalecer tus defensas naturales.</li>
                    </ul>
                    
                    <h5>Beneficios para el medio ambiente:</h5>
                    <ul>
                        <li>Protección de la biodiversidad y los ecosistemas</li>
                        <li>Reducción de la contaminación del agua y el suelo</li>
                        <li>Menor huella de carbono</li>
                        <li>Conservación de recursos naturales</li>
                    </ul>
                    
                    <h5>¿Cómo empezar?</h5>
                    <p>No necesitas cambiar toda tu dieta de inmediato. Comienza incorporando frutas y verduras orgánicas que consumes con frecuencia, especialmente aquellas que sueles comer con cáscara como manzanas, fresas y tomates.</p>
                    
                    <p><strong>Recuerda:</strong> Cada elección orgánica que haces es un voto por tu salud y por un planeta más sostenible. ¡Tu cuerpo y la Tierra te lo agradecerán!</p>
                `
            },
            2: {
                title: 'Cómo Almacenar Productos Orgánicos',
                date: '12 de Octubre, 2025',
                image: 'images/blog/verdurasblog2.jpg',
                content: `
                    <h4>Guía completa para conservar tus alimentos orgánicos</h4>
                    <p>Los productos orgánicos, al no contener conservantes artificiales, requieren cuidados especiales para mantener su frescura. Aquí te compartimos las mejores técnicas de almacenamiento.</p>
                    
                    <h5>Frutas y Verduras:</h5>
                    <ul>
                        <li><strong>En el refrigerador:</strong> Verduras de hoja verde, zanahorias, brócoli, uvas, fresas. Guárdalas en bolsas perforadas o contenedores con ventilación.</li>
                        <li><strong>A temperatura ambiente:</strong> Tomates, aguacates, plátanos, cítricos, papas, cebollas. Estos productos pierden sabor y textura en el frío.</li>
                        <li><strong>Maduración:</strong> Coloca frutas que necesitan madurar (como plátanos, aguacates) en una bolsa de papel con una manzana para acelerar el proceso.</li>
                    </ul>
                    
                    <h5>Reglas de oro:</h5>
                    <ol>
                        <li><strong>Separa frutas y verduras:</strong> Muchas frutas emiten etileno, un gas que acelera la maduración de otros productos.</li>
                        <li><strong>No laves antes de guardar:</strong> La humedad extra puede promover el crecimiento de moho. Lava justo antes de consumir.</li>
                        <li><strong>Revisa regularmente:</strong> Retira cualquier producto que empiece a deteriorarse para evitar que afecte a los demás.</li>
                        <li><strong>Usa contenedores adecuados:</strong> Prefiere recipientes de vidrio o acero inoxidable sobre el plástico.</li>
                    </ol>
                    
                    <h5>Técnicas de conservación avanzadas:</h5>
                    <ul>
                        <li><strong>Congelación:</strong> Ideal para frutas del bosque, verduras blanqueadas y hierbas picadas en cubitos de aceite.</li>
                        <li><strong>Deshidratación:</strong> Perfecta para frutas, hierbas y verduras. Crea snacks saludables que duran meses.</li>
                        <li><strong>Encurtidos:</strong> Conserva verduras en vinagre o salmuera para extender su vida útil.</li>
                    </ul>
                    
                    <h5>Tiempos de almacenamiento aproximados:</h5>
                    <ul>
                        <li>Verduras de hoja: 3-7 días en el refrigerador</li>
                        <li>Zanahorias, apio: 2-3 semanas</li>
                        <li>Manzanas: 3-4 semanas en refrigerador</li>
                        <li>Cítricos: 1-2 semanas a temperatura ambiente</li>
                        <li>Tomates: 3-5 días fuera del refrigerador</li>
                    </ul>
                    
                    <p><strong>Consejo final:</strong> Planifica tus compras según tu consumo real. Comprar menos cantidad más frecuentemente asegura que siempre disfrutes de productos en su punto óptimo de frescura.</p>
                `
            }
        };

        /*Variables globales */
        let cart = [];
        let currentFilter = 'todos';

        /* Función para cargar los productos*/
        function loadProducts(filter = 'todos', searchTerm = '') {
            const grid = document.getElementById('productsGrid');
            const loading = document.getElementById('loading');
            
            loading.style.display = 'block';
            grid.innerHTML = '';

            setTimeout(() => {
                let filteredProducts = products;

                if (filter !== 'todos') {
                    filteredProducts = products.filter(p => p.category === filter);
                }

                if (searchTerm) {
                    filteredProducts = filteredProducts.filter(p => 
                        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.description.toLowerCase().includes(searchTerm.toLowerCase())
                    );
                }

                filteredProducts.forEach(product => {
                    const col = document.createElement('div');
                    col.className = 'col-md-6 col-lg-3';
                    col.innerHTML = `
                        <div class="product-card" onclick="showProductDetail(${product.id})">
                            <img src="${product.image}" alt="${product.name}" class="product-image">
                            <div class="product-body">
                                <h5 class="product-title">${product.name}</h5>
                                <p class="product-description">${product.description}</p>
                                <div class="product-price">S/ ${product.price.toFixed(2)}</div>
                                <button class="btn-add-cart" onclick="addToCart(event, ${product.id})">
                                    <i class="fas fa-shopping-cart"></i> Agregar al Carrito
                                </button>
                            </div>
                        </div>
                    `;
                    grid.appendChild(col);
                });

                if (filteredProducts.length === 0) {
                    grid.innerHTML = '<div class="col-12 text-center"><p style="font-size: 1.2rem; color: #666;">No se encontraron productos.</p></div>';
                }

                loading.style.display = 'none';
            }, 500);
        }

        /*Función para filtrar productos*/
        function filterProducts(category) {
            currentFilter = category;
            
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');

            loadProducts(category);
        }

        /* Función para buscar los Productos*/
        function searchProducts() {
            const searchTerm = document.getElementById('searchInput').value;
            loadProducts(currentFilter, searchTerm);
        }

        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });

        /* Función para añadir producto al carrito */
        function addToCart(event, productId) {
            event.stopPropagation();
            
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCartCount();
            showNotification(`${product.name} agregado al carrito`);
        }

        /* Actualizar productos añadidos al carrito*/
        function updateCartCount() {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartCount').textContent = count;
        }

        /*Mostrar datos de los productos en el carrito */
        function showCart() {
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }

            let cartHTML = 'CARRITO DE COMPRAS\n\n';
            let total = 0;

            cart.forEach(item => {
                const subtotal = item.price * item.quantity;
                total += subtotal;
                cartHTML += `${item.name}\nCantidad: ${item.quantity} x S/ ${item.price.toFixed(2)} = S/ ${subtotal.toFixed(2)}\n\n`;
            });

            cartHTML += `TOTAL: S/ ${total.toFixed(2)}`;
            alert(cartHTML);
        }

        /* Mostrar detalles de los productos */
        function showProductDetail(productId) {
            const product = products.find(p => p.id === productId);
            alert(`${product.name}\n\n${product.description}\n\nPrecio: S/ ${product.price.toFixed(2)}\n\nCategoría: ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}`);
        }

        /* Mostrar detalles del los artículos del Blog*/
        function showBlogDetail(event, articleId) {
            event.preventDefault();
            
            const article = blogArticles[articleId];
            
            // Crear modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                overflow-y: auto;
            `;
            
            modal.innerHTML = `
                <div style="
                    background: white;
                    border-radius: 15px;
                    max-width: 900px;
                    width: 100%;
                    max-height: 90vh;
                    overflow-y: auto;
                    position: relative;
                ">
                    <button onclick="this.closest('div[style*=fixed]').remove()" style="
                        position: absolute;
                        top: 20px;
                        right: 20px;
                        background: var(--secondary-color);
                        color: white;
                        border: none;
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        cursor: pointer;
                        font-size: 1.5rem;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 10;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.background='var(--primary-color)'" onmouseout="this.style.background='var(--secondary-color)'">
                        <i class="fas fa-times"></i>
                    </button>
                    
                    <img src="${article.image}" alt="${article.title}" style="
                        width: 100%;
                        height: 300px;
                        object-fit: cover;
                        border-radius: 15px 15px 0 0;
                    ">
                    
                    <div style="padding: 40px;">
                        <div style="
                            color: var(--secondary-color);
                            font-size: 0.9rem;
                            font-weight: 600;
                            margin-bottom: 10px;
                        ">
                            <i class="far fa-calendar"></i> ${article.date}
                        </div>
                        
                        <h2 style="
                            color: var(--primary-color);
                            margin-bottom: 30px;
                            font-size: 2rem;
                        ">${article.title}</h2>
                        
                        <div style="
                            color: #666;
                            line-height: 1.8;
                            font-size: 1.05rem;
                        ">
                            ${article.content}
                        </div>
                        
                        <div style="
                            margin-top: 40px;
                            padding-top: 30px;
                            border-top: 2px solid var(--bg-light);
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            flex-wrap: wrap;
                            gap: 20px;
                        ">
                            <div>
                                <h5 style="color: var(--primary-color); margin-bottom: 10px;">Comparte este artículo:</h5>
                                <div style="display: flex; gap: 10px;">
                                    <a href="#" style="
                                        display: inline-flex;
                                        align-items: center;
                                        justify-content: center;
                                        width: 40px;
                                        height: 40px;
                                        background: var(--secondary-color);
                                        color: white;
                                        border-radius: 50%;
                                        text-decoration: none;
                                        transition: all 0.3s ease;
                                    " onmouseover="this.style.background='var(--primary-color)'" onmouseout="this.style.background='var(--secondary-color)'">
                                        <i class="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" style="
                                        display: inline-flex;
                                        align-items: center;
                                        justify-content: center;
                                        width: 40px;
                                        height: 40px;
                                        background: var(--secondary-color);
                                        color: white;
                                        border-radius: 50%;
                                        text-decoration: none;
                                        transition: all 0.3s ease;
                                    " onmouseover="this.style.background='var(--primary-color)'" onmouseout="this.style.background='var(--secondary-color)'">
                                        <i class="fab fa-twitter"></i>
                                    </a>
                                    <a href="#" style="
                                        display: inline-flex;
                                        align-items: center;
                                        justify-content: center;
                                        width: 40px;
                                        height: 40px;
                                        background: var(--secondary-color);
                                        color: white;
                                        border-radius: 50%;
                                        text-decoration: none;
                                        transition: all 0.3s ease;
                                    " onmouseover="this.style.background='var(--primary-color)'" onmouseout="this.style.background='var(--secondary-color)'">
                                        <i class="fab fa-whatsapp"></i>
                                    </a>
                                </div>
                            </div>
                            
                            <button onclick="this.closest('div[style*=fixed]').remove()" style="
                                background: var(--secondary-color);
                                color: white;
                                border: none;
                                padding: 12px 30px;
                                border-radius: 50px;
                                cursor: pointer;
                                font-weight: 600;
                                transition: all 0.3s ease;
                            " onmouseover="this.style.background='var(--primary-color)'" onmouseout="this.style.background='var(--secondary-color)'">
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            // Agregar estilos para el contenido del artículo
            const styleElement = document.createElement('style');
            styleElement.textContent = `
                div[style*="line-height: 1.8"] h4 {
                    color: var(--primary-color);
                    margin-top: 25px;
                    margin-bottom: 15px;
                    font-size: 1.5rem;
                }
                div[style*="line-height: 1.8"] h5 {
                    color: var(--secondary-color);
                    margin-top: 20px;
                    margin-bottom: 12px;
                    font-size: 1.2rem;
                }
                div[style*="line-height: 1.8"] ul, 
                div[style*="line-height: 1.8"] ol {
                    margin-left: 25px;
                    margin-bottom: 20px;
                }
                div[style*="line-height: 1.8"] li {
                    margin-bottom: 10px;
                }
                div[style*="line-height: 1.8"] p {
                    margin-bottom: 15px;
                }
                div[style*="line-height: 1.8"] strong {
                    color: var(--primary-color);
                }
            `;
            document.head.appendChild(styleElement);
            
            document.body.appendChild(modal);
            
            // Prevenir scroll del body cuando el modal está abierto
            document.body.style.overflow = 'hidden';
            
            // Cerrar modal al hacer clic fuera
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.remove();
                    document.body.style.overflow = 'auto';
                }
            });
        }

        /* Mostrar notificación*/
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: #5B8C3E;
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                z-index: 9999;
                animation: slideIn 0.3s ease;
            `;
            notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 2000);
        }

        /* Funciones del formulario*/
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const asunto = document.getElementById('asunto').value;
            const mensaje = document.getElementById('mensaje').value;

            if (!nombre || !email || !asunto || !mensaje) {
                alert('Por favor complete todos los campos requeridos');
                return;
            }

            const formMessage = document.getElementById('formMessage');
            formMessage.style.display = 'block';
            formMessage.style.cssText = `
                padding: 15px;
                border-radius: 10px;
                background: #5B8C3E;
                color: white;
                font-weight: 600;
            `;
            formMessage.innerHTML = '<i class="fas fa-check-circle"></i> ¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.';

            this.reset();

            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });

        /* Suscribirse al newsletter*/
        function subscribeNewsletter() {
            const email = document.getElementById('newsletterEmail').value;
            
            if (!email || !email.includes('@')) {
                alert('Por favor ingresa un email válido');
                return;
            }

            showNotification('¡Gracias por suscribirte a nuestro newsletter!');
            document.getElementById('newsletterEmail').value = '';
        }

        /* Scroll para la sección*/
        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
        }

        /* Scroll para ir arriba*/
        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        window.addEventListener('scroll', function() {
            const scrollBtn = document.getElementById('scrollToTop');
            if (window.pageYOffset > 300) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
        });


        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        navbarCollapse.classList.remove('show');
                    }
                }
            });
        });

        /*Cargar productos*/
        document.addEventListener('DOMContentLoaded', function() {
            loadProducts();
        });

        /* Animaciones CSS*/
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);


/*function enviarMensaje() {
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const asunto = document.getElementById("asunto").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const estado = document.getElementById("estado");

  if (!nombre || !email || !telefono || !asunto || !mensaje) {
    alert("⚠️ Por favor, completa todos los campos obligatorios.");
  }
    else{
    
        alert("✅ ¡Mensaje enviado correctamente!");
    }

  // Limpiar campos después de 1.5 segundos
  setTimeout(() => {
    document.getElementById("contactForm").reset();
    estado.textContent = "";
  }, 1500);
}*/

function enviarMensaje() {
  
  // Capturar los valores de los campos
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const asunto = document.getElementById("asunto").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  // Validar campos obligatorios
  if (!nombre || !email || !asunto || !mensaje) {
    mostrarAlerta("⚠️ Por favor, completa todos los campos obligatorios.", "error");
    return;
  }

  // Simular proceso de envío
  mostrarAlerta("📨 Enviando mensaje...", "info");

  // Simular tiempo de envío con un retraso de 1.5 segundos
  setTimeout(() => {
    mostrarAlerta("✅ ¡Tu mensaje fue enviado con éxito!", "success");
    document.getElementById("contactForm").reset(); // limpiar el formulario
  }, 3000);
}

// Función para mostrar alertas personalizadas
function mostrarAlerta(texto, tipo) {
  // Crear el contenedor de alerta si no existe
  let alerta = document.getElementById("alerta");
  if (!alerta) {
    alerta = document.createElement("div");
    alerta.id = "alerta";
    alerta.style.position = "fixed";
    alerta.style.top = "20px";
    alerta.style.right = "20px";
    alerta.style.padding = "12px 18px";
    alerta.style.borderRadius = "8px";
    alerta.style.fontWeight = "600";
    alerta.style.zIndex = "9999";
    alerta.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
    alerta.style.transition = "opacity 0.5s ease";
    document.body.appendChild(alerta);
  }

  // Estilos según el tipo de mensaje
  switch (tipo) {
    case "success":
      alerta.style.background = "#28a745";
      alerta.style.color = "#fff";
      break;
    case "error":
      alerta.style.background = "#dc3545";
      alerta.style.color = "#fff";
      break;
    default: // "info"
      alerta.style.background = "#17a2b8";
      alerta.style.color = "#fff";
      break;
  }

  // Mostrar texto y desaparecer
  alerta.textContent = texto;
  alerta.style.opacity = "1";
  setTimeout(() => {
    alerta.style.opacity = "0";
  }, 3500);
}

 function showLoginModal(event) {
      event.preventDefault();
      document.getElementById("loginModal").style.display = "flex";
    }

    function closeModal() {
      document.getElementById("loginModal").style.display = "none";
      document.getElementById("errorMsg").style.display = "none";
    }

    function login() {
      const user = document.getElementById("username").value.trim();
      const pass = document.getElementById("password").value.trim();
      const errorMsg = document.getElementById("errorMsg");

      // Credenciales simuladas
      const validUser = "admin";
      const validPass = "r00t@dmin";

      if (user === validUser && pass === validPass) {
        window.location.href = "app.html";
      } else {
        errorMsg.style.display = "block";
      }
    }

    // Cerrar modal si se hace clic fuera
    window.onclick = function(event) {
      const modal = document.getElementById("loginModal");
      if (event.target === modal) {
        closeModal();
      }
    };
        