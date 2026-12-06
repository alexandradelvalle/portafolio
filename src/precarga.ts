// El navegador pide las fuentes y las imágenes de fondo solo cuando una vista ya está pintada,
// y eso se ve como texto que cambia de fuente y fondos que aparecen tarde. Los loaders del
// router esperan aquí a que lleguen antes de mostrar la vista; con red lenta se rinden al
// cumplirse el límite y la vista sale igual.
const LIMITE_MS = 2000

let fuentes: Promise<unknown> | undefined

function cargarFuentes() {
  fuentes ??= Promise.all(
    ['16px Silkscreen', '16px VT323', '400 16px Poppins', '500 16px Poppins', '600 16px Poppins'].map((f) =>
      document.fonts.load(f),
    ),
  ).catch(() => {})
  return fuentes
}

function cargarImagen(src: string) {
  const img = new Image()
  img.src = src
  return img.decode().catch(() => {})
}

export function precargar(...imagenes: string[]) {
  return async () => {
    await Promise.race([
      Promise.all([cargarFuentes(), ...imagenes.map(cargarImagen)]),
      new Promise((listo) => setTimeout(listo, LIMITE_MS)),
    ])
    return null
  }
}
