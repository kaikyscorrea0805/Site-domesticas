document.getElementById('filterButton').addEventListener('click', function() {
    const price = document.getElementById('price').value;
    const experience = document.getElementById('experience').value;
    const services = Array.from(document.querySelectorAll('input[name="servico"]:checked')).map(cb => cb.value);

    document.querySelectorAll('.card').forEach(card => {
        const cardPrice = parseFloat(card.querySelector('.price').textContent.split('R$ ')[1]);
        const cardExperience = parseInt(card.querySelector('.experience').textContent.split(': ')[1].split(' ')[0]);
        const cardServices = card.querySelector('.services').textContent.split(': ')[1].split(', ');

        let showCard = true;

        if (price && cardPrice > price) showCard = false;
        if (experience && cardExperience < experience) showCard = false;
        if (services.length > 0 && !services.every(service => cardServices.includes(service))) showCard = false;

        card.style.display = showCard ? 'block' : 'none';
    });
});
