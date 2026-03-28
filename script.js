document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault(); // empêche le rechargement de la page
    const nom = this.nom.value;
    const email = this.email.value;
    const message = this.message.value;

    // ici tu peux envoyer le formulaire avec EmailJS ou fetch
    // pour l'instant on affiche juste un message
    document.getElementById("form-message").textContent = `Merci ${nom}, votre message a été envoyé !`;

    this.reset(); // vide le formulaire
});