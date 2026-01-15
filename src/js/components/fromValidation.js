export function formValidation() {
    const form = document.querySelector('.contact-form__form');
    if (!form) return;

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    const successPopup = document.getElementById('success-popup');
    const successClose = successPopup?.querySelector('.success-popup__close');

    form.onsubmit = async (e) => {
        e.preventDefault();
        clearErrors();

        let valid = true;

        if (name.value.trim().length < 2) {
            error(name, 'Enter your name');
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            error(email, 'Enter a valid email');
            valid = false;
        }

        if (message.value.trim().length < 5) {
            error(message, 'Message is too short');
            valid = false;
        }

        if (!valid) return;

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.value,
                    email: email.value,
                    message: message.value
                })
            });

            if (response.ok) {
                showSuccess();
                form.reset();
            } else {
                alert('Something went wrong. Try again.');
            }
        } catch (err) {
            alert('Error: ' + err.message);
        }
    };

    function error(input, text) {
        const field = input.closest('.contact-form__field');
        field.classList.add('field-error');

        let msg = field.querySelector('.form-error');
        if (!msg) {
            msg = document.createElement('span');
            msg.className = 'form-error';
            field.appendChild(msg);
        }

        msg.textContent = text;
    }

    function clearErrors() {
        form.querySelectorAll('.contact-form__field').forEach(f => {
            f.classList.remove('field-error');
            f.querySelector('.form-error')?.remove();
        });
    }

    function showSuccess() {
        if (!successPopup) return;
        successPopup.classList.add('is-open');
        document.body.classList.add('modal-open');

        successClose?.addEventListener('click', () => {
            successPopup.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        });

        successPopup.addEventListener('click', (e) => {
            if (e.target === successPopup) {
                successPopup.classList.remove('is-open');
                document.body.classList.remove('modal-open');
            }
        });
    }
}