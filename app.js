// Esperem que el DOM estigui carregat (opcional si el script està al final del body, però bona pràctica)
document.addEventListener('DOMContentLoaded', () => {
    const llistaProductes = document.getElementById('llista-productes');
    const llistaCistella = document.getElementById('llista-cistella');
    const totalElement = document.getElementById('total');

    let cistella = [];

    // Funció per mostrar els productes
    function mostrarProductes() {
        productes.forEach(producte => {
            const divProducte = document.createElement('div');
            divProducte.classList.add('producte');

            divProducte.innerHTML = `
                <img src="${producte.imatge}" alt="${producte.nom}">
                <h3>${producte.nom}</h3>
                <p class="preu">${producte.preu.toFixed(2)} €</p>
                <button onclick="afegirALaCistella(${producte.id})">Afegir a la cistella</button>
            `;

            llistaProductes.appendChild(divProducte);
        });
    }

    // Funció per afegir a la cistella (necessitem fer-la global o usar event delegation)
    // Usarem event delegation al contenidor de productes per evitar problemes d'àmbit o fer-la global
    // Per simplicitat en aquest exercici, la farem global assignant-la a window
    window.afegirALaCistella = function (id) {
        const producte = productes.find(p => p.id === id);
        if (producte) {
            cistella.push(producte);
            actualitzarCistella();
        }
    };

    // Funció per actualitzar la cistella visualment
    function actualitzarCistella() {
        // Netejar la llista actual
        llistaCistella.innerHTML = '';

        let total = 0;

        cistella.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = `${item.nom} - ${item.preu.toFixed(2)} €`;

            // Botó per eliminar (opcional, però útil)
            const botoEliminar = document.createElement('button');
            botoEliminar.textContent = 'X';
            botoEliminar.style.marginLeft = '10px';
            botoEliminar.style.background = '#e74c3c';
            botoEliminar.style.padding = '2px 5px';
            botoEliminar.onclick = () => eliminarDeLaCistella(index);

            li.appendChild(botoEliminar);
            llistaCistella.appendChild(li);

            total += item.preu;
        });

        totalElement.textContent = `Total: ${total.toFixed(2)} €`;
    }

    window.eliminarDeLaCistella = function (index) {
        cistella.splice(index, 1);
        actualitzarCistella();
    };

    // Inicialitzar
    mostrarProductes();
});
