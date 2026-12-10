window.SOURCES = { lessons: [] };
(function () {
  for (var i = 1; i <= 14; i++) {
    var n = (i < 10 ? "0" + i : "" + i);
    document.write('<script src="src/s' + n + '.js"><\/script>');
  }
})();
