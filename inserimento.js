const modulo = document.getElementById('inserimento');
const messaggio = document.getElementById('messaggio');

modulo.onsubmit = function(evento) {
  evento.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const prezzo = document.getElementById('prezzo').value.trim().replace(',', '.');
  const quantita = document.getElementById('quantita').valueAsNumber;

  if (nome.length < 3) {
    messaggio.textContent = 'Inserisci almeno 3 caratteri per il nome.';
    return;
  }
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(prezzo) || Number(prezzo) <= 0) {
    messaggio.textContent = 'Inserisci un prezzo da 0,01 a 999999,99 €.';
    return;
  }

  const i = Number(localStorage.getItem('numOggetti'));
  localStorage.setItem('nome' + i, nome);
  localStorage.setItem('prezzo' + i, Number(prezzo).toFixed(2));
  localStorage.setItem('quantita' + i, quantita);
  localStorage.setItem('numOggetti', i + 1);
  messaggio.textContent = nome + ' aggiunto al catalogo.';
  modulo.reset();
  document.getElementById('nome').focus();
};
