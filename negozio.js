function prezzo(i) {
  return Math.round(Number(localStorage.getItem('prezzo' + i)) * 100);
}

function euro(centesimi) {
  return (centesimi / 100).toFixed(2).replace('.', ',') + ' €';
}

function controllaCliente(nome, cognome, email, telefono) {
  const lettere = /^(?=.{2,30}$)\p{L}+([ '’-]\p{L}+)*$/u;
  const posta = /^[\w%+-]+(\.[\w%+-]+)*@([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
  const cellulare = /^(\+39)?3\d{8,9}$/;

  if (!lettere.test(nome)) return 'Nome non valido.';
  if (!lettere.test(cognome)) return 'Cognome non valido.';
  if (!posta.test(email)) return 'Email non valida.';
  if (!cellulare.test(telefono)) return 'Inserisci un numero di cellulare italiano.';
  return '';
}
