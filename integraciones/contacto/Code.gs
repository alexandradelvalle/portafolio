const PREGUNTAS = [
  { campo: 'nombre', titulo: 'Tu nombre', tipo: 'TEXT' },
  { campo: 'correo', titulo: 'Tu correo', tipo: 'TEXT' },
  { campo: 'mensaje', titulo: 'Mensaje', tipo: 'PARAGRAPH_TEXT' },
]

function preguntasPorTitulo(formulario) {
  return new Map(formulario.getItems().map(item => [item.getTitle(), item]))
}

function configurarContacto() {
  const bloqueo = LockService.getScriptLock()
  bloqueo.waitLock(10000)
  try {
    const propiedades = PropertiesService.getScriptProperties()
    const idFormulario = propiedades.getProperty('CONTACTO_FORM_ID')
    const formulario = idFormulario
      ? FormApp.openById(idFormulario)
      : FormApp.create('Contacto del portafolio', false)
    propiedades.setProperty('CONTACTO_FORM_ID', formulario.getId())

    const preguntas = preguntasPorTitulo(formulario)
    for (const { titulo, tipo } of PREGUNTAS) {
      const existente = preguntas.get(titulo)
      if (existente) {
        if (existente.getType() !== FormApp.ItemType[tipo]) {
          throw new Error(`Revisa el tipo de la pregunta «${titulo}».`)
        }
        continue
      }
      const pregunta = tipo === 'TEXT' ? formulario.addTextItem() : formulario.addParagraphTextItem()
      pregunta.setTitle(titulo).setRequired(true)
    }
    formulario.setCollectEmail(false)
    formulario.setPublishingSummary(false)

    const idHoja = propiedades.getProperty('CONTACTO_SHEET_ID')
    const libro = idHoja
      ? SpreadsheetApp.openById(idHoja)
      : SpreadsheetApp.create('Mensajes del portafolio')
    propiedades.setProperty('CONTACTO_SHEET_ID', libro.getId())
    libro.setSpreadsheetTimeZone('America/Bogota')

    let hoja = libro.getSheets().find(tab => tab.getFormUrl())
    if (!hoja) {
      formulario.setDestination(FormApp.DestinationType.SPREADSHEET, libro.getId())
      hoja = libro.getSheets().find(tab => tab.getFormUrl())
    }
    if (!hoja) throw new Error('La pestaña de respuestas aún no está disponible. Ejecuta la configuración otra vez.')

    hoja.getRange('A2:A').setNumberFormat('dd/mm/yyyy hh:mm:ss')
    hoja.setColumnWidth(1, 180)
    if (!formulario.isPublished()) formulario.setPublished(true)

    console.log(`Formulario: ${formulario.getEditUrl()}`)
    console.log(`Respuestas: ${libro.getUrl()}#gid=${hoja.getSheetId()}`)
  } finally {
    bloqueo.releaseLock()
  }
}

function doGet() {
  return ContentService.createTextOutput('Usa el formulario de contacto del portafolio para enviar un mensaje.')
}

function doPost(evento) {
  const datos = evento?.parameter ?? {}
  const nombre = (datos.nombre ?? '').trim()
  const correo = (datos.correo ?? '').trim()
  const mensaje = (datos.mensaje ?? '').trim()

  if (!nombre || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return ContentService.createTextOutput('Revisa el nombre, el correo y el mensaje.')
  }

  try {
    const idFormulario = PropertiesService.getScriptProperties().getProperty('CONTACTO_FORM_ID')
    const formulario = FormApp.openById(idFormulario)
    if (!formulario.isAcceptingResponses() || !formulario.getDestinationId()) {
      return ContentService.createTextOutput('El buzón no está recibiendo mensajes en este momento.')
    }

    const preguntas = preguntasPorTitulo(formulario)
    const valores = { nombre, correo, mensaje }
    const respuesta = formulario.createResponse()
    for (const { campo, titulo, tipo } of PREGUNTAS) {
      const item = preguntas.get(titulo)
      const pregunta = tipo === 'TEXT' ? item.asTextItem() : item.asParagraphTextItem()
      respuesta.withItemResponse(pregunta.createResponse(valores[campo]))
    }
    respuesta.submit()
    return ContentService.createTextOutput('Mensaje recibido. Ya puedes cerrar esta pestaña.')
  } catch (error) {
    console.error(error)
    return ContentService.createTextOutput('No pudimos guardar el mensaje. Intenta de nuevo.')
  }
}
