// Guarda o recorde no próprio aparelho (funciona no navegador e no app).

const CHAVE = 'corre-pega-pintar-recorde';

export function lerRecorde() {
  return Number(localStorage.getItem(CHAVE)) || 0;
}

/** Salva se for maior que o recorde atual. Retorna true se bateu o recorde. */
export function salvarRecorde(moedas) {
  if (moedas > lerRecorde()) {
    localStorage.setItem(CHAVE, String(moedas));
    return true;
  }
  return false;
}
