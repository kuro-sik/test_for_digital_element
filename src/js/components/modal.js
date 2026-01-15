export function modal() {
    const modal = document.getElementById('contact-modal');
    const openBtn = document.querySelector('.footer__cta-button');
    const closeBtn = modal?.querySelector('.modal__close');

    if (!modal || !openBtn || !closeBtn) return;

    openBtn.onclick = (e) => {
        e.preventDefault();
        modal.classList.add('is-open');
        document.body.classList.add('modal-open');
    };

    closeBtn.onclick = () => {
        modal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
    };

    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        }
    };
}