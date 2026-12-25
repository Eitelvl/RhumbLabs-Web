# AVISOS DE TERCEROS / LICENCIA DE CÓDIGO ABIERTO

Última actualización: 25/12/2026

Fecha de entrada en vigor: al publicarse la Aplicación

RhumbNav (la "Aplicación") utiliza ciertos servicios de terceros, conjuntos de datos públicos, API y componentes de software de código abierto. Sus respectivos derechos pertenecen a sus propietarios y licenciantes.

Este documento debe leerse junto con los Términos y condiciones, la Política de privacidad y el Descargo de responsabilidad de aviación. Para obtener información sobre cómo los servicios de terceros procesan los datos personales, consulte la Política de privacidad.

## 1. GeographicLib

La Aplicación utiliza una implementación propia de la Compañía en Dart, basada en los algoritmos de GeographicLib de Charles Karney.

Licenciado bajo la Licencia MIT.

Copyright (c) 2008-2023, Charles Karney

Por la presente se concede permiso, sin costo, a toda persona que obtenga una copia de este software y de los archivos de documentación asociados (el «Software») para utilizar el Software sin restricciones, incluidos, entre otros, los derechos de usar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar o vender copias del Software, o realizar más de una de esas acciones, y para permitir que las personas a quienes se suministre el Software hagan lo mismo, sujeto a las siguientes condiciones:

El aviso de derechos de autor anterior y este aviso de permiso se incluirán en todas las copias o partes sustanciales del Software.

EL SOFTWARE SE PROPORCIONA «TAL CUAL», SIN GARANTÍA DE NINGÚN TIPO, EXPRESA O IMPLÍCITA, INCLUIDAS, ENTRE OTRAS, LAS GARANTÍAS DE COMERCIABILIDAD, IDONEIDAD PARA UN FIN DETERMINADO Y AUSENCIA DE INFRACCIÓN. EN NINGÚN CASO LOS AUTORES O TITULARES DE LOS DERECHOS DE AUTOR RESPONDERÁN POR RECLAMACIONES, DAÑOS U OTRAS RESPONSABILIDADES, YA SEAN CONTRACTUALES, EXTRACONTRACTUALES O DE OTRA ÍNDOLE, QUE SURJAN DEL SOFTWARE, DE SU USO O DE OTRAS OPERACIONES CON EL SOFTWARE, O QUE GUARDEN RELACIÓN CON CUALQUIERA DE ELLOS.

## 2. OpenAIP

Datos aeronáuticos © colaboradores de openAIP (https://www.openaip.net), con licencia CC BY-NC 4.0. https://creativecommons.org/licenses/by-nc/4.0/. Rhumb Labs normaliza estos datos y los combina con datos de OurAirports. Los datos de openAIP son siempre gratuitos en RhumbNav y no se venden.

La Aplicación utiliza datos de openAIP sobre aeródromos, pistas, espacios aéreos, ayudas a la navegación y puntos de notificación VFR. La Compañía no garantiza su exactitud, integridad ni vigencia.

El PDF del plan de vuelo incluye la siguiente atribución:

> Datos aeronáuticos: © colaboradores de openAIP (openaip.net, CC BY-NC 4.0) · OurAirports (dominio público)

## 3. OurAirports

Datos de aeropuertos, pistas, frecuencias y ayudas a la navegación de OurAirports (https://ourairports.com), gracias a David Megginson y a los colaboradores de OurAirports. Puestos a disposición en el dominio público sin garantía de exactitud ni de idoneidad para su uso. Atribución otorgada voluntariamente.

La Aplicación utiliza OurAirports para complementar openAIP con datos de aeródromos, pistas, frecuencias y ayudas a la navegación.

## 4. RhumbMap

RhumbMap es el motor cartográfico propio de la Compañía. El mapa actual utiliza las fuentes que se indican a continuación y ya no utiliza Natural Earth. La atribución del mapa se muestra en la Aplicación como «© OpenStreetMap ⓘ». Al seleccionarla se abre **Datos del mapa**, donde se indica cada fuente, su contribución y su licencia.

### 4.1 OpenStreetMap

© colaboradores de OpenStreetMap. Las tierras y líneas de costa del mapa base mundial, el mapa mundial detallado (carreteras, cuerpos de agua, fronteras y lugares), los nombres de accidentes geográficos de Chile y Colombia y los paquetes de país opcionales contienen datos disponibles bajo la Open Database License 1.0. Rhumb Labs generaliza estos datos con sus propias herramientas; la base de datos derivada está disponible bajo la ODbL previa solicitud a Rhumb Labs. https://www.openstreetmap.org/copyright · https://opendatacommons.org/licenses/odbl/1-0/

La base de datos derivada puede solicitarse en [support@rhumblabs.com](mailto:support@rhumblabs.com). OpenStreetMap también proporciona datos de zonas urbanas.

### 4.2 geoBoundaries

Fronteras nacionales a escalas pequeñas, límites de divisiones administrativas de primer nivel y sus etiquetas: geoBoundaries CGAZ 6.0.0 (Runfola et al., 2020, PLoS ONE 15(4): e0231866), con licencia CC BY 4.0. Rhumb Labs derivó de esta fuente las fronteras compartidas, los límites regionales y la posición de las etiquetas. https://www.geoboundaries.org · https://creativecommons.org/licenses/by/4.0/

El artículo citado es [*geoBoundaries: A global database of political administrative boundaries*](https://doi.org/10.1371/journal.pone.0231866). La Compañía corrigió nombres de regiones mal codificados utilizando GeoNames.

### 4.3 GeoNames

Nombres en español e inglés y ubicaciones de ciudades, localidades y países, así como nombres y ubicaciones de accidentes geográficos (océanos, mares, lagos, cordilleras, cumbres, islas y otros) y elevaciones de cumbres: GeoNames (cities15000, allCountries, countryInfo y nombres alternativos), con licencia CC BY 4.0. Rhumb Labs selecciona y ordena los lugares y accidentes geográficos. https://www.geonames.org · https://creativecommons.org/licenses/by/4.0/

### 4.4 Wikidata

Importancia (número de artículos de Wikipedia) y etiquetas en español e inglés de los accidentes geográficos: Wikidata, disponible bajo CC0 1.0 (dedicación al dominio público). Rhumb Labs utiliza estos datos para ordenar y nombrar los accidentes geográficos que se muestran en el mapa. https://www.wikidata.org · https://creativecommons.org/publicdomain/zero/1.0/

### 4.5 Copernicus LC100

Cobertura del suelo, lagos y, en los colores de elevación, zonas edificadas y aguas interiores: Copernicus Global Land Service, Land Cover 100 m (LC100) 2019, Buchhorn et al., con licencia CC BY 4.0. Rhumb Labs remuestreó, clasificó y vectorizó los datos. https://land.copernicus.eu/global/ · https://creativecommons.org/licenses/by/4.0/

### 4.6 ETOPO 2022

Relieve global y colores de elevación: modelo de relieve global ETOPO 2022 de 15 segundos de arco de los National Centers for Environmental Information de la NOAA. Dominio público (obra del Gobierno de los Estados Unidos). https://www.ncei.noaa.gov/products/etopo-global-relief-model

### 4.7 Copernicus DEM (GLO-90 y GLO-30)

Detalle del relieve y de los colores de elevación: producido utilizando Copernicus WorldDEM-90 © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, proporcionado en el marco de COPERNICUS por la Unión Europea y la ESA; todos los derechos reservados. Copernicus DEM GLO-90 se distribuye gratuitamente bajo la licencia de Copernicus DEM. https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model

GLO-90 proporciona el relieve y los colores de elevación de los paquetes de país. Donde esta fuente carece de datos, los paquetes utilizan ETOPO 2022. GLO-30 proporciona terreno detallado para parte de Chile; su aviso completo figura en la lista de licencias de la Aplicación. Los datos de Copernicus DEM se proporcionan sin garantía.

## 5. Servicios de Google Firebase

Esta Aplicación puede utilizar los siguientes servicios de Google Firebase:
- Firebase/Firestore (almacenamiento y sincronización de datos)
- Firebase Storage (descarga de paquetes de mapas de país protegida por Firebase App Check)
- Autenticación de Firebase (autenticación de usuario)
- Cloud Functions for Firebase (solicitudes de datos aeronáuticos y meteorológicos)
- Firebase Analytics (análisis de uso y mejora de productos)
- Firebase Crashlytics (informes de errores y diagnósticos técnicos)
- Firebase App Check (verificación de la integridad de la aplicación)
- Firebase Remote Config (configuración remota de funciones)

Dichos servicios son operados por Google LLC y están sujetos a los Términos de servicio y la Política de privacidad de Google disponibles en https://policies.google.com/privacy.

## 6. Proveedores de datos meteorológicos

La Aplicación utiliza CheckWX para los informes METAR y TAF. Estos informes están disponibles como parte de RhumbNav Premium después del Acceso anticipado. Son solo de referencia y no sustituyen la información meteorológica oficial previa al vuelo.

Consulte los [términos de CheckWX](https://www.checkwxapi.com/terms) y el [Descargo de responsabilidad de aviación](/legal/rhumbnav/aviation-disclaimer).

## 7. Componentes adicionales de terceros

La Aplicación incluye componentes de software adicionales sujetos a sus respectivas licencias y avisos:
- `purchases_flutter` (licencia MIT, © RevenueCat)
- `flutter_local_notifications` (licencia BSD de 3 cláusulas, © Michael Bui)
- `timezone` (licencia BSD de 2 cláusulas)
- `mobile_scanner` (escaneo de códigos QR)

**Roboto** (utilizada en las exportaciones a PDF). Derechos de autor de Google LLC. Licencia Apache 2.0.

**Inter.** SIL Open Font License 1.1.

La lista completa de licencias de software está disponible en la Aplicación, en **Ajustes > Licencias**.

Esta aplicación utiliza Google Play Billing y Apple App Store para procesar pagos. Dichos servicios están sujetos a los términos y políticas de privacidad respectivos de Google y Apple.
- Google: https://policies.google.com/privacy
- Apple: https://www.apple.com/legal/privacy
