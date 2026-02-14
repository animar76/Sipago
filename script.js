const precioInput = document.getElementById('precio');
const resultadosDiv = document.getElementById('resultados');

const IVA_TASA = 0.21;
const ALICUOTA_IMP_CHEQUE = 0.012; // 0.6% deb + 0.6% cred = 1.2% total

const planes = [
    {
        nombre: "Cabal, Visa, Mastercard",
        opciones: [
            { cuotas: 3, tasa: 6.80 },
            { cuotas: 6, tasa: 12.80 },
            { cuotas: 9, tasa: 20.00 },
            { cuotas: 12, tasa: 25.20 }
        ]
    },
    {
        nombre: "American Express y Naranja",
        opciones: [
            { cuotas: 3, tasa: 14.50 },
            { cuotas: 6, tasa: 24.00 },
            { cuotas: 9, tasa: 33.00 },
            { cuotas: 12, tasa: 40.00 }
        ]
    }
];

precioInput.addEventListener('input', () => {
    const precio = parseFloat(precioInput.value);
    if (isNaN(precio) || precio <= 0) {
        resultadosDiv.innerHTML = '<p class="placeholder-text">Ingresa un monto para calcular.</p>';
        return;
    }
    renderizarTablas(precio);
});

function renderizarTablas(precio) {
    let html = '';

    planes.forEach(plan => {
        html += `<div class="table-title">${plan.nombre}</div>`;
        html += `
            <table>
                <thead>
                    <tr>
                        <th>Cuotas</th>
                        <th>Tasa+IVA</th>
                        <th>Subtotal</th>
                        <th title="6‰ Crédito + 6‰ Débito">Imp. Déb/Créd</th>
                        <th>Total Final</th>
                        <th>Valor Cuota</th>
                    </tr>
                </thead>
                <tbody>
        `;

        plan.opciones.forEach(opt => {
            // 1. Tasa financiera + IVA
            const tasaConIva = opt.tasa * (1 + IVA_TASA);
            const subtotal = precio * (1 + (tasaConIva / 100));
            
            // 2. Impuesto al Cheque (1.2% sobre el movimiento bancario)
            const impuestoCheque = subtotal * ALICUOTA_IMP_CHEQUE;
            
            // 3. Monto final que debe cubrir el comerciante/cliente
            const totalFinal = subtotal + impuestoCheque;
            const valorCuota = totalFinal / opt.cuotas;

            html += `
                <tr>
                    <td>${opt.cuotas}</td>
                    <td>${tasaConIva.toFixed(2)}%</td>
                    <td>$${subtotal.toLocaleString('es-AR', {minimumFractionDigits: 2})}</td>
                    <td class="tax-col">$${impuestoCheque.toLocaleString('es-AR', {minimumFractionDigits: 2})}</td>
                    <td class="total-final">$${totalFinal.toLocaleString('es-AR', {minimumFractionDigits: 2})}</td>
                    <td><strong>$${valorCuota.toLocaleString('es-AR', {minimumFractionDigits: 2})}</strong></td>
                </tr>
            `;
        });

        html += `</tbody></table>`;
    });

    resultadosDiv.innerHTML = html;
}