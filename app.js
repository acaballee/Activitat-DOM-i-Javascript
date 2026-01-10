// Esperem que el DOM estigui carregat (opcional si el script està al final del body, però bona pràctica)
document.addEventListener('DOMContentLoaded', () => {
    const llistaProductes = document.getElementById('llista-productes');
    const llistaCistella = document.getElementById('llista-cistella');
    const totalElement = document.getElementById('total');

    let cistella = [];

    // --- FASE 1: Poblar el Catàleg ---
    function mostrarProductes() {
        productes.forEach(producte => {
            // Creem la targeta (card) des de zero amb JavaScript
            const divProducte = document.createElement('div');
            divProducte.classList.add('producte');

            // Imatge
            const img = document.createElement('img');
            img.src = producte.imatge;
            img.alt = producte.nom;

            // Nom
            const h3 = document.createElement('h3');
            h3.textContent = producte.nom;

            // Preu
            const pPreu = document.createElement('p');
            pPreu.classList.add('preu');
            pPreu.textContent = `${producte.preu.toFixed(2)} €`;

            // Botó "Afegir" amb atribut data-id (Fase 1)
            const botoAfegir = document.createElement('button');
            botoAfegir.textContent = 'Afegir';
            botoAfegir.setAttribute('data-id', producte.id);
            botoAfegir.classList.add('boto-afegir');

            // Afegim els elements a la targeta
            divProducte.appendChild(img);
            divProducte.appendChild(h3);
            divProducte.appendChild(pPreu);
            divProducte.appendChild(botoAfegir);

            // Afegim la targeta al catàleg
            llistaProductes.appendChild(divProducte);
        });
    }

    // --- FASE 2: La Lògica d'Afegir ---
    // Assignem un event listener als botons (usant delegació d'esdeveniments per eficiència)
    llistaProductes.addEventListener('click', (e) => {
        if (e.target.classList.contains('boto-afegir')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            const producte = productes.find(p => p.id === id);

            if (producte) {
                // Gestió de Quantitat (Bona Nota)
                const itemExistent = cistella.find(item => item.producte.id === id);
                if (itemExistent) {
                    itemExistent.quantitat++;
                } else {
                    cistella.push({ producte: producte, quantitat: 1 });
                }
                actualitzarVistaCistella(); // Cridem la funció de la Fase 3
            }
        }
    });

    // Buidar Cistella
    const botoBuidar = document.getElementById('boto-buidar');
    botoBuidar.addEventListener('click', () => {
        cistella = [];
        actualitzarVistaCistella();
    });

    // --- FASE 3: Sincronitzar la Interfície ---
    function actualitzarVistaCistella() {
        // 1. Refrescar la llista: buidar i tornar a pintar
        llistaCistella.innerHTML = '';

        // 2. Calcular el Total simultàniament
        let total = 0;

        cistella.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = `${item.producte.nom} x${item.quantitat} - ${(item.producte.preu * item.quantitat).toFixed(2)} €`;

            // Botó per eliminar (mantenim la funcionalitat per utilitat)
            const botoEliminar = document.createElement('button');
            botoEliminar.textContent = 'X';
            botoEliminar.classList.add('boto-eliminar');
            botoEliminar.onclick = () => {
                cistella.splice(index, 1);
                actualitzarVistaCistella();
            };

            li.appendChild(botoEliminar);
            llistaCistella.appendChild(li);

            total += item.producte.preu * item.quantitat;
        });

        // Mostrar el total formatat amb dos decimals
        totalElement.textContent = `Total: ${total.toFixed(2)} €`;
    }

    // Inicialitzar el catàleg (Fase 1)
    mostrarProductes();
});
