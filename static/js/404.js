document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('missing-url').textContent = `'${location.pathname}'`;

    // Matrix-like effect in console
    console.log('%c404 - Page Not Found', 'color: #ee9287; font-size: 24px; font-weight: bold;');
    console.log('%cLooks like you found the secret console message!', 'color: #f6d0c6; font-size: 14px;');
    console.log('%cThe page you were looking for has vanished into the digital void...', 'color: #dd776c; font-size: 12px;');
    
    // Easter egg: Konami code
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', function(e) {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
    
    function activateEasterEgg() {
        document.body.style.animation = 'rotate 2s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
            alert('You found the secret! The page is still not here though...');
        }, 2000);
    }
});