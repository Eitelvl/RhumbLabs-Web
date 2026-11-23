# POLÍTICA DE PRIVACIDAD

Última actualización: 23 de noviembre de 2026

Fecha de entrada en vigor: 8 de diciembre de 2026

Esta Política de Privacidad explica cómo Rhumb Labs, RUT 78.415.842-K, con domicilio en Santiago de Chile (la "Empresa"), recopila, usa, almacena y protege los datos personales de los usuarios de la aplicación móvil RhumbNav (la "Aplicación") y de las páginas de RhumbNav en www.rhumblabs.com.

La Empresa es la responsable del tratamiento de los datos personales que se describen aquí. Contacto: support@rhumblabs.com

Esta Política de Privacidad forma parte de los Términos de Uso y se aplica a todos los Usuarios, cualquiera sea su país de residencia.

## 1. Legislación aplicable

La Empresa trata los datos personales conforme a:

- La Ley N° 19.628 sobre Protección de la Vida Privada y, desde su entrada en vigencia, las modificaciones introducidas por la Ley N° 21.719, que regula la protección y el tratamiento de los datos personales y crea la Agencia de Protección de Datos Personales. La entrada en vigencia de la Ley N° 21.719 estaba prevista para el 1 de diciembre de 2026; en noviembre de 2026 el Congreso aprobó un proyecto que la posterga hasta el 15 de octubre de 2027. La Empresa aplicará la Ley N° 21.719 desde la fecha en que entre en vigencia.
- El Reglamento General de Protección de Datos de la Unión Europea (RGPD), para los Usuarios del Espacio Económico Europeo, y el UK GDPR, para los Usuarios del Reino Unido.
- Las demás leyes de protección de datos que se apliquen a los Usuarios en su país de residencia.

## 2. Cómo funciona RhumbNav: los datos quedan primero en el dispositivo

RhumbNav está diseñada para funcionar **de forma local**. El mapa mundial, los datos aeronáuticos, los cálculos, la bitácora, las aeronaves, los planes de vuelo, los waypoints y el perfil de piloto se almacenan en el dispositivo del Usuario.

Los datos salen del dispositivo solo en los casos descritos en la sección 4: para gestionar la cuenta del Usuario, cuando el Usuario activa la sincronización en la nube, descarga datos aeronáuticos, consulta la meteorología, acepta la analítica o los informes de fallos, usa el servicio de geocodificación del dispositivo, contacta a la Empresa o comparte un documento.

## 3. Datos que tratamos

**3.1 Cuenta.** Para usar la Aplicación se necesita una cuenta. El Usuario puede iniciar sesión con correo electrónico y contraseña o con Google. La Empresa trata el correo electrónico, el nombre que entrega Google si se usa esa opción, un identificador de usuario (UID de Firebase), el método de inicio de sesión y las fechas de creación y último inicio de sesión de la cuenta. Las contraseñas las gestiona Firebase Authentication; la Empresa nunca las ve.

**3.2 Confirmación de edad.** Antes de iniciar sesión, la Aplicación pide al Usuario confirmar que tiene al menos 16 años. La respuesta se guarda en el dispositivo.

**3.3 Perfil de piloto y datos de licencia (voluntarios).** Nombre, número y tipo de licencia, habilitaciones, fechas de vencimiento y fechas del certificado médico, si el Usuario los ingresa. Se usan solo para mostrar el perfil, calcular vencimientos y generar el código QR y el PDF de resumen del piloto cuando el Usuario los solicita.

**3.4 Datos de vuelo y operacionales.** Registros de la bitácora (fechas, aeronaves, rutas, tiempos y observaciones), datos de aeronaves y de peso y balance, planes de vuelo, waypoints personalizados, listas de chequeo y ajustes. Los registros de bitácora creados automáticamente por la navegación guardan la ruta (salida, waypoints y destino) y los tiempos, no un trazado GPS continuo.

**3.5 Ubicación.** Con el permiso del Usuario, la Aplicación usa la ubicación precisa del dispositivo **mientras está en uso** para mostrar la aeronave en el mapa, calcular distancia, rumbo, velocidad respecto al suelo y tiempos, y sugerir aeródromos cercanos. La ubicación se procesa en el dispositivo. No se envía a la Empresa ni a ningún proveedor de mapas. Solo se guarda como parte de lo que el Usuario registra (por ejemplo, un waypoint, un plan de vuelo o un registro de bitácora).

**3.6 Geocodificación de waypoints personalizados.** Para mostrar el país de un waypoint creado por el Usuario, la Aplicación envía las coordenadas de ese waypoint al servicio de geocodificación del sistema operativo: Google en dispositivos Android y Apple en dispositivos iOS. Estos proveedores tratan la solicitud según sus propias políticas de privacidad.

**3.7 Solicitudes de datos aeronáuticos y meteorología.** Cuando el Usuario descarga cobertura aeronáutica, la Aplicación envía el código del país seleccionado; cuando consulta la meteorología, envía el código OACI del aeródromo. Ambas solicitudes llegan a los servidores de la Empresa (Cloud Functions for Firebase) junto con el identificador del Usuario y un token de App Check. Los servidores guardan un contador diario de uso por Usuario (fecha y número de solicitudes) para aplicar límites de uso razonable.

**3.8 Analítica (solo con consentimiento).** Si el Usuario acepta la analítica, Google Analytics for Firebase recopila eventos de uso, el identificador de instancia de la aplicación, el modelo del dispositivo, el sistema operativo, la versión de la Aplicación, el idioma y el país aproximado. La analítica permanece desactivada hasta que el Usuario la acepta. El almacenamiento publicitario, los datos de usuario para publicidad y la personalización de anuncios están siempre desactivados.

**3.9 Informes de fallos (solo con consentimiento).** Si el Usuario acepta los informes de fallos, Firebase Crashlytics recopila la traza del error, el estado del dispositivo en ese momento (modelo, sistema operativo, memoria y almacenamiento), la versión de la Aplicación y un identificador de instalación. Los informes de fallos permanecen desactivados hasta que el Usuario los acepta.

**3.10 Integridad de la Aplicación.** Firebase App Check usa Google Play Integrity (Android) o Apple App Attest/DeviceCheck (iOS) para verificar que las solicitudes a los servidores de la Empresa provienen de una copia auténtica de la Aplicación. Trata tokens de certificación y señales de integridad del dispositivo.

**3.11 Configuración remota.** Si se usa Firebase Remote Config para ajustar parámetros de la Aplicación, este trata el identificador de instalación de Firebase y datos técnicos como la versión de la Aplicación y la plataforma.

**3.12 Cámara y códigos QR.** La cámara se usa solo mientras el Usuario escanea un código QR de piloto. Las imágenes se procesan en el dispositivo y no se guardan ni se envían. El contenido del código escaneado se muestra en el dispositivo.

**3.13 Documentos compartidos y exportaciones.** Los PDF, códigos QR y archivos CSV se crean en el dispositivo. Solo se envían a terceros cuando el Usuario los comparte con el menú para compartir del sistema operativo; el Usuario elige el destinatario y la aplicación.

**3.14 Soporte.** Si el Usuario escribe a la Empresa, esta guarda el mensaje, el correo electrónico y los datos que el Usuario incluya.

**3.15 Pagos.** Actualmente la Aplicación no procesa pagos ni recopila datos de pago. Si se incorporan planes de pago, la Empresa recibirá de Google Play o del App Store solo la información necesaria para verificar la compra (producto, estado de la compra, período, vencimiento y un token de compra) y actualizará esta Política antes de hacerlo.

**3.16 Lo que no recopilamos.** La Empresa no recopila contactos, fotos, audio del micrófono, identificadores publicitarios ni la ubicación en segundo plano.

## 4. Finalidades, bases de licitud y destinatarios

| Función | Datos | Finalidad | Base de licitud | Destinatarios | Dónde se guardan | Conservación |
|---|---|---|---|---|---|---|
| Cuenta | 3.1 | Inicio de sesión y gestión de la cuenta | Ejecución del contrato | Google (Firebase Authentication) | Servidores de Google | Hasta que se elimine la cuenta |
| Sincronización en la nube (opcional) | 3.3, 3.4, ajustes | Respaldo y sincronización entre dispositivos | Ejecución del contrato, a solicitud del Usuario | Google (Cloud Firestore) | Servidores de Google | Hasta que el Usuario la desactive y elimine los datos, o elimine la cuenta |
| Uso local | 3.2–3.5, 3.12, 3.13 | Funciones de la Aplicación | Ejecución del contrato; la ubicación requiere además el permiso del sistema | Nadie | Solo en el dispositivo | Hasta que el Usuario la elimine o desinstale |
| Geocodificación de waypoints | Coordenadas del waypoint | Mostrar el país del waypoint | Interés legítimo en mostrar información útil; el Usuario puede evitarlo no creando waypoints personalizados | Google (Android) o Apple (iOS) | Proveedor | Según la política del proveedor |
| Datos aeronáuticos y meteorología | Código de país u OACI, UID, token de App Check, contador de uso | Descargar datos, aplicar límites de uso razonable, prevenir abusos | Ejecución del contrato; interés legítimo (seguridad) | Google (Cloud Functions, Firestore); openAIP y CheckWX reciben desde los servidores de la Empresa solo el código de país u OACI, no la identidad ni la dirección IP del Usuario | Servidores de Google | El contador se sobrescribe cada día; se elimina con la cuenta |
| Analítica | 3.8 | Entender el uso y mejorar la Aplicación | Consentimiento | Google (Analytics for Firebase) | Servidores de Google | Hasta 14 meses |
| Informes de fallos | 3.9 | Detectar y corregir errores | Consentimiento | Google (Crashlytics) | Servidores de Google | Hasta 90 días |
| App Check | 3.10 | Seguridad y prevención de abusos | Interés legítimo | Google (Firebase App Check, Play Integrity) o Apple (App Attest) | Proveedores | Según las políticas de los proveedores |
| Soporte | 3.14 | Responder solicitudes y defender reclamaciones | Interés legítimo; obligación legal | Proveedor de correo electrónico | Buzón de la Empresa | Hasta 3 años desde el último mensaje |

La Empresa no vende datos personales, no los usa con fines publicitarios, no los comparte con intermediarios de datos, no rastrea a los Usuarios en aplicaciones o sitios web de otras empresas y no los usa para entrenar modelos de inteligencia artificial.

## 5. Mapa: procesado en el dispositivo

La Empresa elabora el mapa base mundial con datos de **Natural Earth** (dominio público) y lo incluye en la Aplicación. Lo dibuja en el dispositivo **MapLibre**, una biblioteca de renderizado de código abierto.

- Mostrar, mover o acercar el mapa no genera solicitudes de red ni envía la ubicación o la actividad en el mapa a ningún proveedor de mapas. Natural Earth y MapLibre no reciben datos de la Aplicación.
- El mapa funciona sin conexión a internet.
- Las capas aeronáuticas (aeródromos, radioayudas, espacios aéreos, rutas) se dibujan con datos guardados en el dispositivo.

## 6. Permiso de ubicación

- La Aplicación solicita la ubicación "mientras se usa la app". No solicita la ubicación en segundo plano.
- Si el Usuario niega o revoca el permiso en los ajustes del sistema operativo, el mapa, los cálculos con posiciones ingresadas manualmente, la bitácora y las demás funciones siguen funcionando, pero dejan de funcionar la posición de la aeronave, la distancia y el rumbo en tiempo real y las sugerencias de aeródromos cercanos.
- Revocar el permiso no elimina los datos que el Usuario ya guardó.

## 7. Consentimiento para analítica e informes de fallos

Durante la configuración inicial, el Usuario elige si acepta la analítica y los informes de fallos. Ambos permanecen desactivados hasta que el Usuario los acepta. La elección puede cambiarse en cualquier momento en Ajustes → Diagnósticos y privacidad; retirar el consentimiento detiene la recopilación futura y no afecta el tratamiento anterior.

## 8. Transferencias internacionales

Google LLC (Firebase) puede tratar datos en Estados Unidos y en otros países donde tiene centros de datos. Las funciones de servidor de la Empresa se ejecutan en Estados Unidos (us-central1). Google ofrece cláusulas contractuales tipo y participa en el Marco de Privacidad de Datos UE-EE. UU. Cuando la ley lo exige, la Empresa se apoya en esas garantías y en los términos de tratamiento de datos de los proveedores. CheckWX (Estados Unidos) y openAIP no reciben datos personales de la Aplicación. Los Usuarios pueden pedir información sobre estas garantías a support@rhumblabs.com.

## 9. Conservación y eliminación

- **Los datos del dispositivo** permanecen en él hasta que el Usuario los elimina o desinstala la Aplicación.
- **Los datos de la cuenta y los sincronizados** se conservan mientras exista la cuenta.
- **Eliminación de la cuenta.** El Usuario puede eliminar la cuenta en la Aplicación (Ajustes → Cuenta → Eliminar cuenta) o solicitarlo en https://www.rhumblabs.com/rhumbnav/delete-account o en support@rhumblabs.com. La eliminación desde la Aplicación borra de inmediato, en los servidores de la Empresa, la cuenta de autenticación y todos los datos asociados a la cuenta del Usuario en Cloud Firestore, incluidos los contadores de uso. Las copias residuales en los sistemas de Google se eliminan según los procesos de borrado de Google. Las solicitudes por correo electrónico se completan dentro de 30 días.
- **La analítica y los informes de fallos** se conservan por los plazos indicados en la sección 4 y no se asocian al nombre ni al correo del Usuario.
- **Conservación por obligación legal.** Los datos necesarios para cumplir una obligación legal o para formular, ejercer o defender reclamaciones pueden conservarse el tiempo necesario, y no más de 2 años desde la eliminación de la cuenta salvo que la ley exija otro plazo.

## 10. Exportación y portabilidad

El Usuario puede exportar su bitácora en formato CSV y generar documentos PDF desde la Aplicación, sin plan de pago. A solicitud enviada a support@rhumblabs.com, la Empresa entregará dentro de 30 días una copia de los datos guardados en sus servidores en un formato estructurado, de uso común y lectura mecánica (JSON).

## 11. Seguridad

- Cifrado en tránsito (TLS) entre la Aplicación y los servidores de Google, y cifrado en reposo por parte de Google.
- Reglas de seguridad de Firestore que limitan cada cuenta a sus propios datos.
- Firebase App Check y límites de solicitudes por Usuario en las funciones de servidor de la Empresa.
- La eliminación de la cuenta exige un inicio de sesión reciente.
- Acceso restringido del personal de la Empresa, solo cuando es necesario.

Ningún sistema es completamente seguro. Si un incidente de seguridad genera un riesgo para los derechos de los Usuarios, la Empresa avisará a los Usuarios afectados y a la autoridad competente según exija la ley.

## 12. Derechos de los Usuarios

Los Usuarios pueden solicitar el acceso, la rectificación, la supresión (cancelación), la oposición, la portabilidad y el bloqueo o la limitación del tratamiento de sus datos, retirar su consentimiento en cualquier momento y no ser objeto de decisiones basadas únicamente en tratamientos automatizados. La Empresa no adopta ese tipo de decisiones.

Solicitudes: support@rhumblabs.com, desde el correo asociado a la cuenta o con información que permita a la Empresa verificar la identidad. Las solicitudes son gratuitas y se responden dentro de 30 días corridos, prorrogables una vez hasta por 30 días con aviso y justificación.

Reclamos:

- **Chile:** ante la Agencia de Protección de Datos Personales una vez que la Ley N° 21.719 esté vigente y la Agencia en funcionamiento; en caso contrario, ante los tribunales competentes conforme a la Ley N° 19.628.
- **Espacio Económico Europeo:** ante la autoridad de control del país del Usuario (https://www.edpb.europa.eu/about-edpb/about-edpb/members_es).
- **Reino Unido:** ante la Information Commissioner's Office (https://ico.org.uk).

La Empresa invita a los Usuarios a contactarla primero para intentar resolver el asunto.

## 13. Menores de edad

La Aplicación no está dirigida a menores de 16 años y pide confirmar la edad antes de iniciar sesión. Si la Empresa sabe que una persona menor de 16 años creó una cuenta sin la autorización de su padre, madre o tutor cuando esta se exige, eliminará la cuenta y sus datos dentro de 30 días. Los padres o tutores pueden escribir a support@rhumblabs.com.

## 14. Sitio web

Las páginas de www.rhumblabs.com que publican estos documentos y la página de eliminación de cuenta:

- No usan cookies ni herramientas de analítica o publicidad.
- Guardan en el navegador (localStorage) solo la preferencia de tema de visualización del visitante.
- Están alojadas en Vercel Inc., que trata datos técnicos de conexión (como la dirección IP y el navegador) en sus registros de servidor para entregar y proteger el sitio.
- Cargan la tipografía Inter desde Google Fonts, por lo que el navegador se conecta a servidores de Google.

## 15. Cambios a esta Política

La fecha de la última actualización aparece al inicio. La Empresa avisará los cambios relevantes en la Aplicación y, si el Usuario tiene cuenta, por correo electrónico, con al menos 15 días de anticipación a su entrada en vigor, salvo que la ley exija aplicar un cambio antes. Las versiones anteriores están disponibles a solicitud en support@rhumblabs.com.

## 16. Contacto

Rhumb Labs, RUT 78.415.842-K, Santiago de Chile. support@rhumblabs.com
