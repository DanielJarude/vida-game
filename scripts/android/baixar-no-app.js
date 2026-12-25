/**
 * Só dentro do app Android (posto no index.html por gerar-apk.mjs): o WebView ignora <a download>, então o arquivo vai
 * para o VidaPlugin, que o grava no aparelho e avisa onde ficou. O jogo continua usando o mesmo código do navegador.
 */
(function () {
  function salvar(a) {
    var cap = window.Capacitor;
    if (!a.hasAttribute('download') || a.href.indexOf('blob:') !== 0 || !cap || !cap.nativePromise) return false;
    var nome = a.download || 'vida';
    fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) {
      var l = new FileReader();
      l.onload = function () {
        cap.nativePromise('Vida', 'salvar', { nome: nome, tipo: b.type.split(';')[0] || 'application/octet-stream', dados: String(l.result).split(',')[1] || '' })
          .catch(function () { /* o próprio plugin já avisou na tela */ });
      };
      l.readAsDataURL(b);
    });
    return true;
  }
  var clicar = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (!salvar(this)) clicar.call(this); };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[download]');
    if (a && salvar(a)) e.preventDefault();
  }, true);
})();
