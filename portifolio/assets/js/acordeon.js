const acordeonTriggers = document.querySelectorAll('.acordeon .trigger');

acordeonTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const acordeon = trigger.parentElement;
        const isOpen = acordeon.classList.contains('open');

        if (isOpen) {
            acordeon.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
        } else {
            acordeon.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
        }
    });
});
