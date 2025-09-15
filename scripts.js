function sortear() {
    const min = Math.ceil(document.querySelector('.mínimo').value);
    const max = Math.floor(document.querySelector('.maximo').value);
    const sorteado = Math.floor(Math.random() * (max - min + 1)) + min;
    document.querySelector('h3').innerText = `O número sorteado é: ${sorteado}`;
    
}