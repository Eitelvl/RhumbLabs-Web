# THIRD-PARTY NOTICES / OPEN SOURCE LICENSE

Last Updated: 25/12/2026

Effective Date: Upon publication of the Application

RhumbNav (the "Application") uses certain third-party services, public datasets, APIs, and open-source software components. Their respective rights belong to their owners and licensors.

This document should be read in conjunction with the Terms and Conditions, the Privacy Policy, and the Aviation Disclaimer. For information on how third-party services process personal data, please refer to the Privacy Policy.

## 1. GeographicLib

The Application uses the Company's own Dart implementation based on GeographicLib algorithms by Charles Karney.

Licensed under the MIT License.

Copyright (c) 2008-2023, Charles Karney

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and-or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## 2. OpenAIP

Aeronautical data © openAIP contributors (https://www.openaip.net), licensed under CC BY-NC 4.0. https://creativecommons.org/licenses/by-nc/4.0/. Rhumb Labs normalizes this data and combines it with OurAirports data. openAIP data is always free in RhumbNav and is not sold.

The Application uses openAIP data for aerodromes, runways, airspace, navaids, and VFR reporting points. The Company does not guarantee its accuracy, completeness, or currency.

The flight plan PDF carries the following credit:

> Aeronautical data: © openAIP contributors (openaip.net, CC BY-NC 4.0) · OurAirports (public domain)

## 3. OurAirports

Airport, runway, frequency and navaid data from OurAirports (https://ourairports.com), thanks to David Megginson and the OurAirports contributors. Released into the public domain with no guarantee of accuracy or fitness for use. Credit given voluntarily.

The Application uses OurAirports to supplement openAIP with aerodrome, runway, frequency, and navaid data.

## 4. RhumbMap

RhumbMap is the Company's own map engine. The current map uses the sources below and no longer uses Natural Earth. The map attribution in the Application is shown as «© OpenStreetMap ⓘ». Selecting it opens **Map data**, which lists each source, its contribution, and its license.

### 4.1 OpenStreetMap

© OpenStreetMap contributors. The world base map's land and coastline, the detailed worldwide map (roads, water, borders and places), the names of natural features in Chile and Colombia, and the optional country packages, contain data available under the Open Database License 1.0. Rhumb Labs generalizes this data with its own tools; the derived database is available under the ODbL on request to Rhumb Labs. https://www.openstreetmap.org/copyright · https://opendatacommons.org/licenses/odbl/1-0/

The derived database may be requested at [support@rhumblabs.com](mailto:support@rhumblabs.com). OpenStreetMap also provides urban-area data.

### 4.2 geoBoundaries

Country borders at small scales, first-order region lines and labels: geoBoundaries CGAZ 6.0.0 (Runfola et al., 2020, PLoS ONE 15(4): e0231866), licensed under CC BY 4.0. Rhumb Labs derived shared borders, region lines and label positions from it. https://www.geoboundaries.org · https://creativecommons.org/licenses/by/4.0/

The cited article is [*geoBoundaries: A global database of political administrative boundaries*](https://doi.org/10.1371/journal.pone.0231866). The Company corrected misencoded region names using GeoNames.

### 4.3 GeoNames

City, town and country names (Spanish and English) and positions, and names, positions and summit elevations of natural features (oceans, seas, lakes, mountain ranges, summits, islands and others): GeoNames (cities15000, allCountries, countryInfo and alternate names), licensed under CC BY 4.0. Rhumb Labs selects and ranks the places and features. https://www.geonames.org · https://creativecommons.org/licenses/by/4.0/

### 4.4 Wikidata

Importance (number of Wikipedia articles) and Spanish and English labels of natural features: Wikidata, available under CC0 1.0 (public domain dedication). Rhumb Labs uses them to rank and name the features shown on the map. https://www.wikidata.org · https://creativecommons.org/publicdomain/zero/1.0/

### 4.5 Copernicus LC100

Land cover, lakes, and built-up areas and inland water in the elevation colours: Copernicus Global Land Service, Land Cover 100 m (LC100) 2019, Buchhorn et al., licensed under CC BY 4.0. Rhumb Labs resampled, classified and vectorized the data. https://land.copernicus.eu/global/ · https://creativecommons.org/licenses/by/4.0/

### 4.6 ETOPO 2022

Global relief and elevation colours: NOAA National Centers for Environmental Information, ETOPO 2022 15 Arc-Second Global Relief Model. Public domain (U.S. Government work). https://www.ncei.noaa.gov/products/etopo-global-relief-model

### 4.7 Copernicus DEM (GLO-90 and GLO-30)

Relief and elevation colour detail: produced using Copernicus WorldDEM-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Copernicus DEM GLO-90 is distributed free of charge under the Copernicus DEM licence. https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model

GLO-90 provides the relief and elevation colours of the country packages. Where it has no data, the packages use ETOPO 2022. GLO-30 provides detailed terrain for part of Chile; its full notice is in the license list of the Application. The Copernicus DEM data are provided without warranty.

## 5. Google Firebase Services

This Application may use the following Google Firebase services:
- Firebase / Firestore (data storage and synchronization)
- Firebase Storage (country map package downloads protected by Firebase App Check)
- Firebase Authentication (user authentication)
- Cloud Functions for Firebase (requests for aeronautical and weather data)
- Firebase Analytics (usage analytics and product improvement)
- Firebase Crashlytics (error reporting and technical diagnostics)
- Firebase App Check (application integrity verification)
- Firebase Remote Config (remote feature configuration)

Such services are operated by Google LLC and are subject to Google's Terms of Service and Privacy Policy available at https://policies.google.com/privacy.

## 6. Weather Data Providers

The Application uses CheckWX for METAR and TAF reports. These reports are available as part of RhumbNav Premium after Early Access. They are for reference only and do not replace official pre-flight weather information.

See the [CheckWX terms](https://www.checkwxapi.com/terms) and the [Aviation Disclaimer](/legal/rhumbnav/aviation-disclaimer).

## 7. Additional Third-Party Components

The Application includes additional software components subject to their respective licenses and notices:
- `purchases_flutter` (MIT License, © RevenueCat)
- `flutter_local_notifications` (BSD 3-Clause License, © Michael Bui)
- `timezone` (BSD 2-Clause License)
- `mobile_scanner` (QR code scanning)

**Roboto** (used in PDF exports). Copyright Google LLC. Apache License 2.0.

**Inter.** SIL Open Font License 1.1.

The complete list of software licenses is available within the Application under **Settings > Licenses**.

This Application uses Google Play Billing and Apple App Store for payment processing. Such services are subject to Google's and Apple's respective terms and privacy policies.
- Google: https://policies.google.com/privacy
- Apple: https://www.apple.com/legal/privacy
