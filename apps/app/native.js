// Lo que solo puede hacer el teléfono. La web busca self.NATIVA y funciona igual sin esto.
if (capacitorExports.Capacitor.isNativePlatform()) {
  const App = capacitorExports.registerPlugin('App'), Ajustes = capacitorExports.registerPlugin('Preferences');
  const PREFIJO = 'oss.', CLAVE = 'oss';
  const propias = () => Object.keys(localStorage).filter((k) => k.startsWith(PREFIJO));

  // El sistema puede borrar lo que guarda una página, así que los caminos y el idioma tienen una copia en los ajustes de la app.
  let lista = false;
  self.NATIVA = {
    copiar() {
      if (!lista) return;
      Ajustes.set({ key: CLAVE, value: JSON.stringify(Object.fromEntries(propias().map((k) => [k, localStorage.getItem(k)]))) }).catch(() => {});
    },
  };
  (async () => {
    const { value } = await Ajustes.get({ key: CLAVE });
    if (value && !propias().length) {
      for (const [k, v] of Object.entries(JSON.parse(value))) localStorage.setItem(k, v);
      if (propias().length) { location.reload(); return; }
    }
    lista = true; self.NATIVA.copiar();
  })().catch(() => { lista = true; });

  App.addListener('backButton', ({ canGoBack }) => { if (canGoBack) history.back(); else App.minimizeApp(); });
}
