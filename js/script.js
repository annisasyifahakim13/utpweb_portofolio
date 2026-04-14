const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name === "" || email === "" || message === "") {
            formFeedback.innerHTML = `<div class="alert alert-danger">Mohon isi semua kolom, ya!</div>`;
            formFeedback.classList.remove('d-none');
        } else {
            formFeedback.innerHTML = `
                <div class="alert alert-success">
                    <strong>Terima kasih, ${name}!</strong><br>
                    Pesan Anda telah terkirim. Saya akan segera menghubungi Anda melalui ${email}.
                </div>`;
            formFeedback.classList.remove('d-none');
            contactForm.reset();
        }
    });
}