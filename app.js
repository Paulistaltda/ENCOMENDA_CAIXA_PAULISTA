// Registra o modo offline e cria o botão "Instalar aplicativo"
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js');
}
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.textContent = 'Instalar aplicativo';
  botao.onclick = () => { e.prompt(); botao.remove(); };
  document.getElementById('ficha').appendChild(botao);
});
