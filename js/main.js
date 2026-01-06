document.addEventListener('DOMContentLoaded', () => {
    const bootScreen = document.getElementById('boot-screen');
    const lockScreen = document.getElementById('lock-screen');
    const homeScreen = document.getElementById('home-screen');

    const timeElements = document.querySelectorAll('.time');
    const dateElement = document.querySelector('#lock-screen .date');

    function showScreen(screen) {
        bootScreen.classList.remove('active');
        lockScreen.classList.remove('active');
        homeScreen.classList.remove('active');
        screen.classList.add('active');
    }

    function updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const timeString = `${hours}:${minutes}:${seconds}`;

        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        const dateString = now.toLocaleDateString(undefined, options);

        timeElements.forEach(el => el.textContent = timeString);
        if (dateElement) {
            dateElement.textContent = dateString;
        }
    }

    // Unlock functionality
    lockScreen.addEventListener('click', () => {
        showScreen(homeScreen);
    });

    // Boot sequence
    showScreen(bootScreen);
    setTimeout(() => {
        showScreen(lockScreen);
    }, 3000); // 3-second boot time

    // Update time every second
    setInterval(updateTime, 1000);
    updateTime(); // Initial call
});
