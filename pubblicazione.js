const modulo = document.getElementById('acquisto');
const catalogo = document.getElementById('catalogo');
const messaggio = document.getElementById('messaggio');
const quantita = catalogo.getElementsByTagName('input');

function mostraCatalogo() {
  const n = Number(localStorage.getItem('numOggetti'));
  catalogo.textContent = '';
  messaggio.textContent = n == 0 ? 'Il catalogo è vuoto.' : '';
  modulo.hidden = n == 0;
  document.getElementById('ultimo').hidden = !localStorage.getItem('clienteNome');

  for (let i = 0; i < n; i++) {
    const nome = localStorage.getItem('nome' + i);
    const disponibili = Number(localStorage.getItem('quantita' + i));
    const riga = catalogo.insertRow();
    riga.insertCell().textContent = nome;
    riga.insertCell().textContent = euro(prezzo(i));
    riga.insertCell().textContent = disponibili;

    const campo = document.createElement('input');
    campo.type = 'number';
    campo.min = 0;
    campo.max = disponibili;
    campo.value = 0;
    campo.disabled = disponibili == 0;
    campo.setAttribute('aria-label', 'Quantità di ' + nome);
    riga.insertCell().appendChild(campo);
  }
  aggiornaTotale();
}

function aggiornaTotale() {
  let totale = 0;
  for (let i = 0; i < quantita.length; i++) {
    totale += prezzo(i) * Number(quantita[i].value);
  }
  document.getElementById('totale').textContent = modulo.querySelector('tbody :invalid') ? '—' : euro(totale);
  return totale;
}

modulo.onsubmit = function(evento) {
  evento.preventDefault();
  if (aggiornaTotale() == 0) {
    messaggio.textContent = 'Scegli almeno un oggetto.';
    return;
  }

  const nome = document.getElementById('nome').value.trim();
  const cognome = document.getElementById('cognome').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefono = document.getElementById('telefono').value.replace(/\s/g, '');
  const errore = controllaCliente(nome, cognome, email, telefono);
  if (errore) {
    messaggio.textContent = errore;
    return;
  }

  let cambiato = quantita.length != Number(localStorage.getItem('numOggetti'));
  for (let i = 0; i < quantita.length; i++) {
    if (quantita[i].max != localStorage.getItem('quantita' + i)) cambiato = true;
  }
  if (cambiato) {
    mostraCatalogo();
    messaggio.textContent = 'Il catalogo è cambiato. Controlla le quantità.';
    return;
  }

  for (let i = 0; i < quantita.length; i++) {
    const pezzi = Number(quantita[i].value);
    const disponibili = Number(quantita[i].max);
    localStorage.setItem('acq' + i, pezzi);
    localStorage.setItem('quantita' + i, disponibili - pezzi);
  }
  localStorage.setItem('clienteNome', nome);
  localStorage.setItem('clienteCognome', cognome);
  localStorage.setItem('clienteEmail', email);
  localStorage.setItem('clienteTel', telefono);
  localStorage.setItem('dataAcquisto', new Date().toLocaleString('it-IT'));
  location.href = 'scontrino.html';
};

catalogo.oninput = aggiornaTotale;
window.onpageshow = mostraCatalogo;
