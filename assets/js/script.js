document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Toggle
    const toggleButton = document.createElement('button');
    toggleButton.innerText = 'Toggle Dark Mode';
    toggleButton.className = 'fixed bottom-8 left-8 z-50 px-4 py-2 bg-gray-800 text-white dark:bg-white dark:text-black rounded shadow-lg text-xs font-bold opacity-50 hover:opacity-100 transition-opacity';
    document.body.appendChild(toggleButton);
    toggleButton.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
});
