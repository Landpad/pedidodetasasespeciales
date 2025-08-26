// Mostrar siempre el contenedor de Monotributo al inicio
document.getElementById('monotributoCategoriaContainer').style.display = 'block';

// Escuchar cambios en la condición fiscal
document.getElementById('condicionFiscal').addEventListener('change', function() {
    const monotributoContainer = document.getElementById('monotributoCategoriaContainer');
    if (this.value === 'Responsable Inscripto' || this.value === 'Iva Exento') {
        monotributoContainer.style.display = 'none';
    } else {
        monotributoContainer.style.display = 'block';
    }
});

// Manejar el envío del formulario
document.getElementById('pedidoForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Capturar todos los valores
    const categoriaCongelar = document.getElementById('categoriaCongelar').value;
    const nombreAsesor = document.getElementById('nombreAsesor').value;
    const equipo = document.getElementById('equipo').value;
    const tipoSeller = document.getElementById('tipoSeller').value;
    const consultor = document.getElementById('consultor').value;
    const cuit = document.getElementById('cuit').value;
    const cuentaMP = document.getElementById('cuentaMP').value;
    const condicionFiscal = document.getElementById('condicionFiscal').value;
    const monotributoCategoria = document.getElementById('monotributoCategoria').value;
    const facturacionPoint = document.getElementById('facturacionPoint').value;
    const facturacionQR = document.getElementById('facturacionQR').value;
    const cantidadDispositivos = document.getElementById('cantidadDispositivos').value;
    const observaciones = document.getElementById('observaciones').value;

    // Armado del mensaje
    let mensaje = 
`TASA: Pedido autorización
Categoría de tasa solicitada: ${categoriaCongelar}

Asesor: ${nombreAsesor}
Equipo: ${equipo}
Tipo seller: ${tipoSeller}
Consultor : ${consultor}

Datos Seller
CUIT: ${cuit}
Cuenta Mercado Pago: ${cuentaMP}
Condición Fiscal: ${condicionFiscal}`;

    // Agregar monotributo categoría solo si corresponde
    if (condicionFiscal === 'Monotributo' && monotributoCategoria.trim() !== '') {
        mensaje += `\nMonotributo Categoría: ${monotributoCategoria}`;
    }

    mensaje += `
Facturación que pasaría por flujo POINT: ${facturacionPoint}`

    if (facturacionQR != 0) {
        mensaje += `\nFacturación que pasaría por flujo QR: ${facturacionQR}`;
    }

    mensaje +=`
    
Cantidad de Dispositivos: ${cantidadDispositivos}`;

    if (observaciones != "") {
        mensaje += `\nObservaciones: ${observaciones}`;
    }

    mensaje +=

console.log(mensaje);

    // Redirigir a WhatsApp
    const url = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
});


