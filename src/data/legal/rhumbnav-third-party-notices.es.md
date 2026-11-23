# AVISOS DE TERCEROS Y LICENCIAS DE CÓDIGO ABIERTO

Última actualización: 23 de noviembre de 2026

Fecha de entrada en vigor: 8 de diciembre de 2026

RhumbNav (la "Aplicación"), operada por Rhumb Labs (la "Empresa"), utiliza conjuntos de datos, servicios y software de código abierto de terceros. Los derechos sobre ellos pertenecen a sus respectivos titulares y licenciantes. Este documento los identifica y reproduce los avisos que exigen sus licencias.

Este documento debe leerse junto con los Términos de Uso, la Política de Privacidad y el Descargo de Responsabilidad Aeronáutica. La Política de Privacidad describe cómo los servicios de terceros tratan datos personales.

Además, cada versión de la Aplicación muestra sus componentes de código abierto, con el texto completo de sus licencias, en Ajustes → Privacidad y aspectos legales → Licencias de código abierto. Esa lista está disponible sin conexión y sin iniciar sesión.

## 1. Mapa mundial: Natural Earth

La Empresa elabora el mapa base mundial de la Aplicación (tierra, océanos, costas, lagos, ríos principales, fronteras internacionales, relieve sombreado y nombres de países y ciudades) exclusivamente con datos de Natural Earth, versión 5.1.2.

- Fuente: https://www.naturalearthdata.com/
- Licencia: dominio público. Natural Earth declara que no se requiere permiso y que no es necesario citar a sus autores. La Empresa la menciona voluntariamente: *Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.*
- Términos de uso: https://www.naturalearthdata.com/about/terms-of-use/
- Modificaciones: la Empresa proyecta los datos en Web Mercator, los generaliza según el nivel de zoom, aplica colores y tipografía propios y los convierte en teselas raster (PMTiles) incluidas en la Aplicación.

El mapa base se almacena y se dibuja en el dispositivo. Es una referencia mundial general a pequeña escala. No es una carta aeronáutica, no muestra elevaciones del terreno, obstáculos ni espacios aéreos, y puede contener errores o estar desactualizado.

## 2. Representación del mapa: MapLibre

La Aplicación dibuja el mapa con MapLibre, utilizado solo como biblioteca de representación local. La Aplicación no usa servicios de mapas alojados por MapLibre ni por terceros.

**MapLibre Native**: licencia BSD 2-Clause

Copyright (c) 2021 MapLibre contributors
Copyright (c) 2018-2021 MapTiler.com
Copyright (c) 2014-2020 Mapbox

El texto de la licencia se reproduce en inglés, idioma en que fue otorgada:

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Fuente: https://github.com/maplibre/maplibre-native

**MapLibre for Flutter** (paquetes `maplibre`, `maplibre_android`, `maplibre_ios` y `maplibre_platform_interface`): licencia BSD 3-Clause, Copyright 2024 Joscha Eckert (josxha). Fuente: https://github.com/maplibre/flutter-maplibre. La lista de licencias de código abierto de la Aplicación reproduce su texto completo.

## 3. Datos aeronáuticos: openAIP

La Aplicación utiliza datos aeronáuticos de openAIP (https://www.openaip.net): aeródromos, pistas, frecuencias de radio, radioayudas y espacios aéreos.

- Atribución: **Datos aeronáuticos © colaboradores de openAIP (https://www.openaip.net), bajo licencia CC BY-NC 4.0.**
- Licencia: Creative Commons Atribución-NoComercial 4.0 Internacional (CC BY-NC 4.0), https://creativecommons.org/licenses/by-nc/4.0/deed.es
- openAIP declara que terceros pueden incluir datos de openAIP en aplicaciones de pago o comerciales siempre que no vendan exclusivamente esos datos. La Empresa se basa en esa declaración. Los datos de openAIP están siempre disponibles gratuitamente en la Aplicación, y ningún plan de pago vende, desbloquea ni cobra por los datos de openAIP o sus actualizaciones.
- Modificaciones: la Empresa descarga los datos de openAIP por país y los convierte al formato interno de la Aplicación. Normaliza identificadores, tipos, unidades y nombres, y combina el resultado con los datos de OurAirports eliminando duplicados. Cuando ambas fuentes describen el mismo elemento, la Aplicación puede mostrar campos de cualquiera de ellas.
- Avisos legales de openAIP, incluidas sus condiciones de garantía y responsabilidad: https://www.openaip.net/legal
- Los datos de openAIP se entregan sin garantía. Pueden estar incompletos, ser inexactos o estar desactualizados, y deben contrastarse con fuentes oficiales (AIP, NOTAM, cartas).

## 4. Datos de aeródromos: OurAirports

La Aplicación incluye datos de aeródromos, pistas, frecuencias y radioayudas de OurAirports (https://ourairports.com/data/).

- Licencia: OurAirports publica sus datos en el dominio público. Pueden usarse para cualquier fin, incluido el comercial.
- Sin garantía: OurAirports no garantiza que sus datos sean exactos, completos ni aptos para la navegación.
- Modificaciones: la Empresa convierte los datos a una base de datos local, los normaliza y los combina con los datos de openAIP según la sección 3.

## 5. Datos meteorológicos: CheckWX

Los servidores de la Empresa obtienen la meteorología aeronáutica (METAR y TAF) de la API de CheckWX (https://www.checkwxapi.com), operada por BluePony Technologies, Inc.

- Términos de CheckWX: https://www.checkwxapi.com/terms
- Política de privacidad de CheckWX: https://www.checkwxapi.com/privacy
- Los datos de CheckWX se entregan "tal cual". Pueden llegar con retraso, estar incompletos o no estar disponibles, y no reemplazan una exposición meteorológica oficial.

## 6. Google Firebase

La Aplicación utiliza los siguientes servicios de Google Firebase, operados por Google LLC: Firebase Authentication, Cloud Firestore, Cloud Functions for Firebase, Google Analytics for Firebase, Firebase Crashlytics, Firebase App Check y Firebase Remote Config.

- Términos de Firebase: https://firebase.google.com/terms/
- Privacidad y seguridad en Firebase: https://firebase.google.com/support/privacy
- Política de privacidad de Google: https://policies.google.com/privacy

## 7. Tipografías

Las etiquetas del mapa base y partes de la interfaz usan **Roboto**, Copyright Google LLC, bajo la licencia Apache, versión 2.0 (https://www.apache.org/licenses/LICENSE-2.0).

## 8. GeographicLib

Los cálculos geodésicos pueden usar algoritmos de GeographicLib, de Charles Karney, bajo licencia MIT.

Copyright (c) 2008-2023, Charles Karney

El texto de la licencia se reproduce en inglés, idioma en que fue otorgada:

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## 9. Otros componentes de código abierto

La Aplicación está construida con Flutter (licencia BSD 3-Clause, Copyright 2014 The Flutter Authors) y otros paquetes de código abierto. Cada versión de la Aplicación los muestra, con el texto completo de sus licencias, en Ajustes → Privacidad y aspectos legales → Licencias de código abierto.

## 10. Tiendas de aplicaciones

La Aplicación se distribuye a través de Google Play y del App Store de Apple. Su uso está sujeto a los términos y políticas de privacidad de Google LLC (https://policies.google.com/privacy) y de Apple Inc. (https://www.apple.com/legal/privacy/).

## 11. Contacto

Consultas sobre estos avisos: support@rhumblabs.com
