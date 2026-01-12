window.onload = () => {
    const nameHeader = document.getElementById('animate-name');
    const letters = nameHeader.innerText.split('');
    nameHeader.innerText = '';

    letters.forEach((char, index) => {
        const span = document.createElement('span');
        span.innerText = char;
        nameHeader.appendChild(span);
        
        // Stagger the animation of each letter
        setTimeout(() => {
            span.classList.add('visible');
        }, index * 100);
    });
};