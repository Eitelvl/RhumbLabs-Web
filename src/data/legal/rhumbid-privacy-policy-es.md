# Política de privacidad de Rhumb ID

Versión 2026-12-22. Vigencia prevista para el 22 de diciembre de 2026.

Rhumb Labs SpA, RUT 78.415.842-K, con domicilio en Santiago, Región Metropolitana, Chile, es responsable del tratamiento de los datos personales que administra al operar Rhumb ID. Puedes escribirnos a [support@rhumblabs.com](mailto:support@rhumblabs.com).

En Chile se aplica la [Ley N.º 19.628](https://www.bcn.cl/leychile/navegar?idNorma=141599). Las modificaciones de la Ley N.º 21.719 entrarán en vigor el 15 de octubre de 2027, según la [Ley N.º 21.855](https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf). La Ley N.º 19.496 se aplica a las relaciones de consumo comprendidas en ella.

## Cuenta y autenticación

Firebase Authentication procesa tu correo electrónico, el identificador de cuenta y las credenciales o tokens necesarios para crear tu cuenta, iniciar sesión y recuperar el acceso. Si eliges iniciar sesión con Google o Apple, donde estén disponibles, el proveedor puede comunicar tu nombre y correo electrónico, incluido un correo de retransmisión si eliges ocultarlo con Apple.

Guardamos en Firestore, en un registro privado de tu cuenta, la versión de los documentos, tu aceptación de los Términos de uso, tu confirmación de privacidad y la fecha. Las decisiones sobre diagnósticos se guardan por separado en el dispositivo o navegador, para cada cuenta.

## Datos en tu dispositivo y respaldo privado

- **En el dispositivo o navegador.** Rhumb ID guarda tu perfil en la app, los borradores y datos de tus tarjetas, los contactos guardados y sus notas, y preferencias como el idioma y la apariencia. Los datos que agregas a una tarjeta pueden incluir el nombre, el cargo, la empresa, la biografía, el correo, el teléfono, la ubicación o dirección que escribas, las fotos y los enlaces. Rhumb ID usa los contactos que guardas en la app. La app no lee automáticamente la agenda del dispositivo.
- **Fotos.** Puedes tomar una foto de perfil o de tarjeta con la cámara o elegirla en la galería, donde esté disponible. Rhumb ID guarda una copia reducida sin los metadatos del archivo original. Las fotos de perfil y de tarjeta quedan fuera de la ficha pública y de los enlaces temporales. Para escanear un QR, la app procesa las imágenes de la cámara en el dispositivo.
- **Respaldo privado.** Si guardas un respaldo manual o activas la sincronización, Cloud Firestore guarda bajo tu cuenta una copia de tus tarjetas, incluidos sus borradores y fotos, los contactos y sus notas, y la foto de perfil. Puedes restaurar ese respaldo con la misma cuenta. Si ya existe un respaldo y el dispositivo carece de foto de perfil, la app puede recuperarla al iniciar sesión aunque la sincronización continua esté apagada. Desactivarla detiene la sincronización en esa instalación y la última copia sigue disponible en el servicio.

## Tarjetas públicas, enlaces temporales y otras formas de compartir

Al publicar, Rhumb ID guarda una ficha separada del borrador. Cualquiera que tenga su enlace puede abrirla sin iniciar sesión. La ficha muestra el nombre de la tarjeta, tu nombre visible, el cargo, la empresa, el sitio web HTTPS y los enlaces HTTPS habilitados que hayas añadido, según los campos que completes. También aplica el tema visual de la tarjeta. La URL incluye identificadores técnicos de la cuenta y de la tarjeta. El correo, el teléfono, la dirección o ubicación, la biografía y las fotos quedan fuera como campos separados. Revisa esos datos si los escribes en un nombre, una etiqueta de enlace u otro campo que la ficha sí muestra. Puedes revisar la vista de visitante antes de publicar, actualizar la publicación o retirarla.

Un enlace temporal muestra una copia de los nombres, cargo, empresa y tema de la tarjeta, más el sitio web o los enlaces que elijas. Cualquiera que obtenga el enlace puede abrirlo por 1, 3 o 7 días, según el plazo que elijas, salvo que lo revoques antes. El título que le das a la ocasión, la copia de la ficha compartida y las fechas de creación, vencimiento o revocación se guardan en un historial privado de tu cuenta. Si retiras la tarjeta principal, gestiona también los enlaces temporales que creaste a partir de ella.

El QR de una ficha publicada y una etiqueta NFC pueden contener su enlace. El QR de contacto sin conexión contiene directamente tu nombre y, si los seleccionas, el correo y el teléfono. Al exportar un archivo de contacto o compartir datos con otra aplicación, entregas a esa aplicación o al destinatario los datos incluidos en el archivo o mensaje. Los destinatarios pueden conservar o reenviar la información. Esas copias y el contenido de las etiquetas físicas pueden seguir existiendo después de retirar una ficha, revocar un enlace o eliminar la cuenta.

Puedes añadir enlaces a LinkedIn, un portafolio u otros sitios. Rhumb ID guarda el texto y la URL que agregas y los muestra si los publicas. Añadir el enlace no conecta tu cuenta de Rhumb ID con la de LinkedIn ni importa sus contactos. Al abrirlo, el sitio de destino puede recibir información de tu visita y aplica sus propias condiciones y política de privacidad.

## Denuncias, bloqueos y soporte

Si denuncias una ficha o un enlace temporal, guardamos la referencia de la publicación y de su titular, el motivo elegido, la fecha y el estado para revisar la denuncia. El registro de moderación no guarda el nombre ni el identificador del denunciante. La infraestructura que recibe la solicitud puede tratar datos técnicos, como la dirección IP.

Si has iniciado sesión, puedes bloquear al autor para ocultar sus fichas y enlaces temporales al navegar con tu cuenta. Guardamos el identificador y el nombre visible del autor en la lista privada que puedes gestionar en **Configuración → Usuarios bloqueados**. Si nos escribes, usamos tu dirección de correo y el contenido que nos envíes para atender tu consulta o solicitud.

## Diagnósticos opcionales

Las estadísticas de uso de Firebase Analytics y los informes de fallos de Firebase Crashlytics se activan por separado y vienen apagados para cada cuenta en un dispositivo o navegador nuevo. Las estadísticas están disponibles en iOS, Android y en la web donde estén habilitadas. Pueden incluir eventos de uso, como visitas a pantallas, datos del dispositivo o navegador, versiones de la app, identificadores técnicos y ubicación aproximada que Google puede derivar de la dirección IP. Los informes de fallos están disponibles en iOS y Android y pueden incluir tipos de error, trazas, información del sistema y la app e identificadores técnicos de la instalación.

Usamos estos datos para entender el uso y funcionamiento de la app y corregir problemas. Puedes cambiar cada opción en **Configuración → Diagnósticos y privacidad** en el dispositivo o navegador donde la activaste. Al desactivarla se detiene la recolección futura correspondiente. Rhumb ID no usa estos diagnósticos para personalizar publicidad.

## Proveedores, finalidades y autorización

Usamos servicios de Google Firebase para autenticación, almacenamiento y sincronización, alojamiento de las fichas, operaciones de cuenta, denuncias y diagnósticos autorizados. Firebase Remote Config usa un identificador de instalación y puede tratar datos técnicos, como el código de país de la región configurada en el dispositivo, el idioma, la zona horaria y las versiones del sistema para entregar la configuración de la app. Esta operación es independiente de las estadísticas opcionales. Google y Apple intervienen en la autenticación cuando eliges sus servicios.

En las versiones móviles configuradas para consultar suscripciones, al abrir **Plan** enviamos a RevenueCat, Inc. el identificador de tu cuenta para comprobar si tienes acceso a Pro, incluso si no compras. Si compras o restauras una suscripción, RevenueCat procesa información de la transacción para validar el producto, el estado y las fechas de la suscripción. App Store o Google Play procesa el pago. En la web, Rhumb ID consulta el estado disponible para tu cuenta a través de Firebase.

Según el proveedor y el servicio, los datos pueden procesarse fuera de Chile. Rhumb ID no vende datos personales. Tratamos los datos para prestar las funciones que solicitas, gestionar cuenta y suscripciones, mantener el registro de aceptación, investigar denuncias, atender solicitudes y cumplir obligaciones legales. Pedimos autorización expresa cuando la ley la exige. Cada diagnóstico opcional requiere su propia autorización.

## Conservación y eliminación de cuenta

Conservamos los datos de cuenta mientras la mantengas abierta, el último respaldo hasta que lo sustituyas o elimines la cuenta, y las fichas públicas hasta que las retires o se eliminen. El vencimiento de un enlace temporal termina el acceso público. El historial privado sigue disponible en tu cuenta. Los antecedentes de soporte, moderación, diagnósticos, suscripciones y registros técnicos pueden seguir sujetos a plazos propios de su finalidad, del proveedor o de una obligación legal aplicable.

Para eliminar tu cuenta, ve a **Configuración → Cuenta → Eliminar cuenta** o abre la [página de eliminación de cuenta](https://rhumb-id.web.app/delete-account). Te pediremos confirmar la solicitud y volver a autenticarte. Si usas Apple para iniciar sesión, el flujo revoca la autorización de Rhumb ID en Apple antes de completar la eliminación. Al finalizar se elimina la cuenta de autenticación, se retiran las fichas y los enlaces temporales y se borra el respaldo, el historial privado, la lista de bloqueos y el registro de aceptación de esa cuenta. La app cierra la sesión y borra la copia local del espacio de trabajo donde completas el proceso. Pueden quedar copias en otros dispositivos o en manos de destinatarios. Algunos registros de moderación, soporte, diagnósticos o transacciones se gestionan por separado.

## Tus derechos y cómo contactarnos

Puedes escribir a [support@rhumblabs.com](mailto:support@rhumblabs.com) para pedir acceso, rectificación, eliminación o bloqueo de datos, ejercer otros derechos que te reconozca la ley aplicable, o consultar o revocar una autorización. Podemos pedirte información proporcional para comprobar tu identidad. El retiro de una autorización surte efecto hacia el futuro y puede afectar la disponibilidad de la función que depende de esos datos.
