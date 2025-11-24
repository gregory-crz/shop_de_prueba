document.addEventListener('DOMContentLoaded', () => {

    // --- Definición de Productos ---
    const productos = [
        // Asegúrate de que estas rutas coincidan EXACTAMENTE con tu carpeta 'imagenes/'
        { id: 1, nombre: "Smartphone X20", descripcion: "Teléfono de alta gama con cámara 108MP.", precio: 799.99, imagen: "imagenes/smartphone.png" },
        { id: 2, nombre: "Laptop ProBook", descripcion: "Portátil ultraligero para trabajo profesional.", precio: 1250.00, imagen: "imagenes/laptop.png" },
        { id: 3, nombre: "Auriculares Noise-Off", descripcion: "Cancelación de ruido activa, 40h batería.", precio: 149.50, imagen: "imagenes/auriculares.png" },
        { id: 4, nombre: "Smartwatch Sport", descripcion: "Monitor de salud y GPS, resistente al agua.", precio: 85.99, imagen: "imagenes/smartwatch.png" }
    ];

    // --- Funciones de Utilidad y Carrito ---

    function obtenerCarrito() {
        return JSON.parse(localStorage.getItem('carritoElectroShop')) || [];
    }

    function actualizarContadorCarrito() {
        const carrito = obtenerCarrito();
        const botonCarrito = document.getElementById('boton-carrito');
        if (botonCarrito) {
            botonCarrito.textContent = `🛒 Ir al Carrito (${carrito.length})`;
            botonCarrito.href = carrito.length > 0 ? 'carrito.html' : '#'; 
        }
    }
    
    function agregarAlCarrito(idProducto) {
        const productoSeleccionado = productos.find(p => p.id == idProducto);
        let carrito = obtenerCarrito();
        
        if (!carrito.some(p => p.id === productoSeleccionado.id)) {
             carrito.push(productoSeleccionado);
             localStorage.setItem('carritoElectroShop', JSON.stringify(carrito));
             console.log(`Producto ${productoSeleccionado.nombre} añadido.`);
        }
    }

    // --- Lógica de la Página de Login (index.html) ---

    const botonLogin = document.getElementById('boton-login');
    if (botonLogin) {
        botonLogin.addEventListener('click', manejarLogin);
    }

    function manejarLogin() {
        const usuario = document.getElementById('nombre-usuario').value;
        const contrasena = document.getElementById('contrasena').value;
        const mensajeError = document.getElementById('mensaje-error');

        const usuarioValido = 'tester';
        const contrasenaValida = 'secreto';

        if (usuario === usuarioValido && contrasena === contrasenaValida) {
            localStorage.setItem('sesionActiva', 'true');
            mensajeError.textContent = '';
            window.location.href = 'inventario.html';
        } else {
            mensajeError.textContent = 'Usuario o contraseña incorrectos.';
        }
    }

    // --- Lógica de la Página de Inventario (inventario.html) ---
    
    const contenedorProductos = document.getElementById('contenedor-productos');
    
    function cargarProductos() {
        const htmlProductos = productos.map(producto => `
            <div class="item-producto" id="producto-${producto.id}">
                <img src="${producto.imagen}" alt="${producto.nombre}" class="imagen-producto">
                <div class="nombre-producto">${producto.nombre}</div>
                <div class="descripcion-producto">${producto.descripcion}</div>
                <div class="precio-producto">$${producto.precio.toFixed(2)}</div>
                <button class="boton-primario boton-agregar" data-id="${producto.id}">Añadir al Carrito</button>
            </div>
        `).join('');

        if (contenedorProductos) {
             contenedorProductos.innerHTML = htmlProductos;
        }
    }

    if (contenedorProductos) {
        if (localStorage.getItem('sesionActiva') !== 'true') {
            window.location.href = 'index.html'; 
            return;
        }
        
        cargarProductos();
        actualizarContadorCarrito();
        
        contenedorProductos.addEventListener('click', (evento) => {
            if (evento.target.classList.contains('boton-agregar')) {
                const idProducto = evento.target.dataset.id;
                agregarAlCarrito(idProducto);
                evento.target.textContent = 'Añadido';
                evento.target.disabled = true;
                actualizarContadorCarrito();
            }
        });
    }

    // --- Lógica de la Página del Carrito (carrito.html) ---
    
    const listaCarrito = document.getElementById('lista-carrito');
    
    function cargarCarrito() {
        const carrito = obtenerCarrito();
        const totalElemento = document.getElementById('total-carrito');
        const resumenElemento = document.querySelector('.resumen-compra');
        const formularioCliente = document.getElementById('formulario-cliente');
        
        if (carrito.length === 0) {
            listaCarrito.innerHTML = `<p id="carrito-vacio-mensaje">Tu carrito está vacío.</p>`;
            if (resumenElemento) resumenElemento.style.display = 'none';
            if (formularioCliente) formularioCliente.style.display = 'none';
            return;
        }

        if (resumenElemento) resumenElemento.style.display = 'block';
        if (formularioCliente) formularioCliente.style.display = 'block';

        let total = 0;
        
        const htmlCarrito = carrito.map(producto => {
            total += producto.precio;
            return `
                <div class="item-producto" id="carrito-item-${producto.id}">
                    <img src="${producto.imagen}" alt="${producto.nombre}" class="imagen-producto-pequena">
                    <div class="detalle-producto">
                        <div class="nombre-producto">${producto.nombre}</div>
                        <div class="precio-producto">$${producto.precio.toFixed(2)}</div>
                    </div>
                </div>
            `;
        }).join('');
        
        listaCarrito.innerHTML = htmlCarrito;
        totalElemento.textContent = `$${total.toFixed(2)}`;
    }
    
    function finalizarCompra() {
        const carrito = obtenerCarrito();
        
        if (carrito.length === 0) {
            alert('El carrito está vacío. Añade productos primero.');
            return;
        }

        const nombre = document.getElementById('nombre-cliente').value.trim();
        const apellido = document.getElementById('apellido-cliente').value.trim();
        const correo = document.getElementById('correo-cliente').value.trim();
        const telefono = document.getElementById('telefono-cliente').value.trim();

        if (!nombre || !apellido || !correo || !telefono) {
            alert('Por favor, completa todos los campos de Datos del Cliente.');
            return;
        }
        
        const total = carrito.reduce((sum, item) => sum + item.precio, 0).toFixed(2);
        
        console.log("--- Compra Exitosa (Registro del Sistema) ---");
        console.log(`Cliente: ${nombre} ${apellido}`);
        console.log(`Total pagado: $${total}`);
        
        alert(`
            ¡🎉 Compra Finalizada con éxito!
            Tu pedido ha sido procesado.
            Total: $${total}
        `);
        
        localStorage.removeItem('carritoElectroShop'); 
        
        document.getElementById('nombre-cliente').value = '';
        document.getElementById('apellido-cliente').value = '';
        document.getElementById('correo-cliente').value = '';
        document.getElementById('telefono-cliente').value = '';
        
        window.location.reload(); 
    }
    
    if (listaCarrito) {
        cargarCarrito();
        
        const botonCheckout = document.getElementById('boton-checkout');
        if (botonCheckout) {
            botonCheckout.addEventListener('click', finalizarCompra);
        }
    }
});