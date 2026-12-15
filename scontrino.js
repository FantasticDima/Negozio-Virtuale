const stampa = document.getElementById('stampa');

function mostraScontrino() {
  const nome = localStorage.getItem('clienteNome') || '';
  const cognome = localStorage.getItem('clienteCognome') || '';
  const email = localStorage.getItem('clienteEmail') || '';
  const telefono = localStorage.getItem('clienteTel') || '';
  const articoli = document.getElementById('articoli');
  const n = Number(localStorage.getItem('numOggetti'));
  let totale = 0;

  if (controllaCliente(nome, cognome, email, telefono)) return;

  for (let i = 0; i < n; i++) {
    const pezzi = Number(localStorage.getItem('acq' + i));
    if (pezzi == 0) continue;

    const importo = pezzi * prezzo(i);
    const riga = articoli.insertRow();
    riga.insertCell().textContent = localStorage.getItem('nome' + i);
    riga.insertCell().textContent = pezzi;
    riga.insertCell().textContent = euro(prezzo(i));
    riga.insertCell().textContent = euro(importo);
    totale += importo;
  }

  if (totale == 0) return;
  document.getElementById('data').textContent = localStorage.getItem('dataAcquisto');
  document.getElementById('cliente').textContent = nome + ' ' + cognome;
  document.getElementById('email').textContent = email;
  document.getElementById('telefono').textContent = telefono;
  document.getElementById('totale').textContent = euro(totale);
  document.getElementById('messaggio').hidden = true;
  document.getElementById('dettagli').hidden = false;
  stampa.hidden = false;
}

stampa.onclick = function() {
  if (typeof printJS == 'function') {
    printJS({ printable: 'scontrino', type: 'html', css: 'style.css' });
  } else {
    window.print();
  }
};

mostraScontrino();
