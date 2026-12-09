/* ============ Vera Studio · Rappel rapide (un numéro de téléphone, envoyé par Formspree) ============ */
(() => {
  document.querySelectorAll('form.rappel').forEach((form) => {
    const champ = form.querySelector('input[name="telephone"]');
    const bouton = form.querySelector('[type="submit"]');
    const libelle = bouton.querySelector('.btn-label') || bouton;
    const msg = form.querySelector('.rappel-msg');
    const texteBouton = libelle.textContent;
    const dire = (texte, erreur) => {
      msg.textContent = texte;
      msg.classList.toggle('is-erreur', !!erreur);
    };

    champ.addEventListener('input', () => {
      champ.classList.remove('is-invalid');
      if (msg.classList.contains('is-erreur')) dire('');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const tel = champ.value.trim();
      if ((tel.match(/\d/g) || []).length < 9) {
        champ.classList.add('is-invalid');
        champ.focus();
        dire('Indiquez un numéro complet, par exemple 06 12 34 56 78.', true);
        return;
      }
      bouton.disabled = true;
      libelle.textContent = 'Envoi…';
      try {
        const reponse = await fetch(form.dataset.endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            _subject: 'Demande de rappel · vera-studio.fr',
            telephone: tel,
            page: location.pathname,
            message: 'Merci de me rappeler au ' + tel,
          }),
        });
        if (!reponse.ok) throw new Error('Réponse serveur non OK');
        form.classList.add('is-envoye');
        champ.value = '';
        libelle.textContent = 'Demande envoyée';
        dire('Merci ! On vous rappelle dans la journée.');
      } catch (err) {
        bouton.disabled = false;
        libelle.textContent = texteBouton;
        dire("L'envoi a échoué. Appelez-nous au 06 51 33 94 82 ou écrivez à contact@vera-studio.fr.", true);
      }
    });
  });
})();
