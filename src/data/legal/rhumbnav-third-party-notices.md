# THIRD-PARTY NOTICES AND OPEN-SOURCE LICENSES

Last updated: November 23, 2026

Effective date: December 8, 2026

RhumbNav (the "Application"), operated by Rhumb Labs (the "Company"), uses third-party data sets, services and open-source software. Their rights belong to their respective owners and licensors. This document identifies them and reproduces the notices their licenses require.

Read this document together with the Terms of Use, the Privacy Policy and the Aviation Disclaimer. The Privacy Policy describes how third-party services process personal data.

Each version of the Application also lists its bundled open-source components, with their full license texts, under Settings → Privacy & Legal → Open-source licenses. That list is available offline and without signing in.

## 1. World map: Natural Earth

The Company produces the Application's world base map (land, oceans, coastlines, lakes, major rivers, international boundaries, shaded relief, and country and city names) exclusively from Natural Earth data, version 5.1.2.

- Source: https://www.naturalearthdata.com/
- License: public domain. Natural Earth states that no permission is needed and that crediting the authors is unnecessary. The Company credits it voluntarily: *Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.*
- Terms of use: https://www.naturalearthdata.com/about/terms-of-use/
- Modifications: the Company projects the data to Web Mercator, generalizes it by zoom level, applies its own colours and typography, and renders it into raster tiles (PMTiles) included in the Application.

The base map is stored and drawn on the device. It is a small-scale, general-purpose world reference. It is not an aeronautical chart, does not show terrain elevations, obstacles or airspace, and may be inaccurate or outdated.

## 2. Map rendering: MapLibre

The Application draws the map with MapLibre, used only as a local rendering library. The Application does not use map services hosted by MapLibre or by anyone else.

**MapLibre Native**: BSD 2-Clause License

Copyright (c) 2021 MapLibre contributors
Copyright (c) 2018-2021 MapTiler.com
Copyright (c) 2014-2020 Mapbox

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Source: https://github.com/maplibre/maplibre-native

**MapLibre for Flutter** (packages `maplibre`, `maplibre_android`, `maplibre_ios` and `maplibre_platform_interface`): BSD 3-Clause License, Copyright 2024 Joscha Eckert (josxha). Source: https://github.com/maplibre/flutter-maplibre. The in-app list of open-source licenses reproduces its full text.

## 3. Aeronautical data: openAIP

The Application uses aeronautical data from openAIP (https://www.openaip.net): airports, runways, radio frequencies, navigation aids and airspaces.

- Attribution: **Aeronautical data © openAIP contributors (https://www.openaip.net), licensed under CC BY-NC 4.0.**
- License: Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0), https://creativecommons.org/licenses/by-nc/4.0/
- openAIP states that third parties may ship openAIP data with paid or commercial applications as long as they do not exclusively sell openAIP data. The Company relies on that statement. openAIP data is always available in the Application free of charge, and no paid plan sells, unlocks or charges for openAIP data or its updates.
- Modifications: the Company downloads openAIP data by country and converts it to the Application's internal format. It normalizes identifiers, types, units and names, and combines the result with OurAirports data, removing duplicates. Where both sources describe the same feature, the Application may show fields from either one.
- openAIP's legal notices, including its warranty and liability terms: https://www.openaip.net/legal
- openAIP data is provided without warranty. It may be incomplete, inaccurate or outdated and must be checked against official sources (AIP, NOTAM, charts).

## 4. Airport data: OurAirports

The Application includes airport, runway, frequency and navigation aid data from OurAirports (https://ourairports.com/data/).

- License: OurAirports releases its data to the public domain. It may be used for any purpose, including commercial use.
- No warranty: OurAirports does not guarantee that its data is accurate, complete or fit for navigation.
- Modifications: the Company converts the data to a local database, normalizes it and combines it with openAIP data as described in section 3.

## 5. Weather data: CheckWX

The Company's servers obtain aviation weather (METAR and TAF) from the CheckWX API (https://www.checkwxapi.com), operated by BluePony Technologies, Inc.

- CheckWX Terms: https://www.checkwxapi.com/terms
- CheckWX Privacy Policy: https://www.checkwxapi.com/privacy
- CheckWX data is provided "as is". It may be delayed, incomplete or unavailable, and it does not replace an official meteorological briefing.

## 6. Google Firebase

The Application uses the following Google Firebase services, operated by Google LLC: Firebase Authentication, Cloud Firestore, Cloud Functions for Firebase, Google Analytics for Firebase, Firebase Crashlytics, Firebase App Check and Firebase Remote Config.

- Firebase Terms: https://firebase.google.com/terms/
- Privacy and security in Firebase: https://firebase.google.com/support/privacy
- Google Privacy Policy: https://policies.google.com/privacy

## 7. Fonts

The base map labels and parts of the interface use **Roboto**, Copyright Google LLC, licensed under the Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0).

## 8. GeographicLib

Geodesic calculations may use algorithms from GeographicLib by Charles Karney, licensed under the MIT License.

Copyright (c) 2008-2023, Charles Karney

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## 9. Other open-source components

The Application is built with Flutter (BSD 3-Clause License, Copyright 2014 The Flutter Authors) and other open-source packages. Each version of the Application lists them, with their full license texts, under Settings → Privacy & Legal → Open-source licenses.

## 10. App stores

The Application is distributed through Google Play and the Apple App Store. Their use is subject to the terms and privacy policies of Google LLC (https://policies.google.com/privacy) and Apple Inc. (https://www.apple.com/legal/privacy/).

## 11. Contact

Questions about these notices: support@rhumblabs.com
