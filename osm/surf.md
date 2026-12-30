# How Grassy derives beaches and surf spots from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds SurfKit's OpenStreetMap-derived beaches, surf spots, coast points, waters and places. It sets out the method of the alterations to the OpenStreetMap database, and it comes with the values that other sources add.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:**
  - California: the [Geofabrik](https://download.geofabrik.de/) extract with the OpenStreetMap timestamp 2026-12-27T21:21:36Z.
  - Mainland Portugal: read through the Overpass server of [private.coffee](https://overpass.private.coffee/), in boxes of 0.1° that hold coast, each about 1 km wider on every side. The oldest part is of 2026-12-28T09:01:02Z.
  - Land far away: the simplified land polygons of [osmdata.openstreetmap.de](https://osmdata.openstreetmap.de/data/land-polygons.html), made from OpenStreetMap, downloaded on December 28, 2026.
  - Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a beach or spot made from the map has an id of `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number, and the date of the last edit. A beach joined from several objects lists all of them.

| | California | Mainland Portugal |
| --- | --- | --- |
| Beaches | 1,196 | 881 |
| Spots from the map | 21 | 26 |
| Coast points | 9,381 | 4,433 |

## 1. Selection

Apart from settlements, only objects within about 1.5 km of a way with `natural=coastline` are read.

- **Beaches:** `natural=beach`, when a part of the outline lies within 150 m of the coastline (300 m for a beach mapped as a point). Others, on rivers, lakes and in dunes, are left out: 59 in California and 50 in Portugal. So are beaches beyond the border of the region: 119, all in the Portuguese data.
- **Spots:** objects with a name and with surfing, bodyboarding, kitesurfing, windsurfing or wing foiling in `sport`, at most 3 km from the coastline. Left out are objects that also have `shop`, `amenity`, `club`, `building`, `office`, `tourism`, `craft` or `healthcare`, a `leisure` value other than `pitch` or `slipway`, or a word such as "school", "camp" or "rental" in a name (26 in California, 51 in Portugal). A slipway is called a place to launch. A beach with such a `sport` tag stays a beach and is not called a surf spot.
- **Things near a beach:** reefs, shoals, rocks, obstructions, piers, groynes, breakwaters, lifeguard posts, parking, toilets, showers, and objects tagged with a hazard or with a word on swimming or surfing.
- **Areas:** military land, protected areas, restricted zones at sea, tribal land, and ground with a word on who may enter that is not a plain yes. Buildings, roads, barriers, railways, car parks and pools do not count as ground.
- **Waters behind the coastline:** lagoons, rivers, harbours, basins, docks, marinas and salt ponds from 0.2 hectares, simplified by about 10 m.
- **Names for the search:** named cities, towns, villages, hamlets, suburbs and islands that are mapped as a point; named localities within 5 km of the coast; and the named areas that contain a beach or a spot.

Written notes (`description`, `note` and similar) are not kept. A record only says that there is one. Phone numbers, e-mail addresses, operators and owners are not in the records.

## 2. Beaches

- **Joining:** beaches with the same name less than 400 m apart become one. The object with the largest area gives the id. This joined 14 objects to another one in California and 32 in Portugal.
- **Waterline:** the points of the coastline within 45 m of the beach, or within 90 or 150 m when there are fewer than three.
- **Direction it faces:** in OpenStreetMap, water lies on the right of a coastline. The line is cut into points 25 m apart, and the directions square to it are averaged over the waterline, and again within 300 and 700 m. Where they spread too widely (more than 100°, without the outermost tenth on each side), the beach has no single direction (173 in California, 120 in Portugal).
- **Limits:** from the tags of the beach, of a much larger beach around it, and of the areas that it lies in or touches. Ground that is read only for its word on who may enter counts when at least a twentieth of the beach or of its waterline lies in it. A beach with limits within 200 m is told as a neighbor.
- **Nearby:** rocks, structures and hazards within 500 m, lifeguard posts within 300 m, and the nearest parking, toilets and showers within 500 m. Parking along a street is left out, and one without a limit comes first.
- **Town:** the settlement within 30 km that weighs most by distance and kind.

## 3. Coast points and exposure

- **Coast point** (`coast-<region>-<number>`): a point every 500 m along the coastline, with its direction, areas, hazards within 500 m and beaches with limits within 300 m. The numbers belong to one build. 13 points in California and 422 in Portugal lie beyond the border; they are kept in the list, and nothing is said about them.
- **Exposure:** from a point on the water, up to 100 m off the shore, three straight rays go out in each of 36 directions to the first land, at most 200 km away. The middle distance counts. A beach is looked at from up to five points, and the longest distance counts. Breakwaters, groynes and moles stop a ray, piers on piles do not. Islets with less than 800 m of shoreline are ignored. The coastline is simplified by 15 m for this.
- **Kind of water:** open sea (200 km free in some direction), enclosed (land within 10 km all round), or partly sheltered (in between).
- **Bays:** a circle 4 km across is moved through the water from the open sea. A point counts as in a bay when it lies more than 2.5 km behind the water that the circle reaches, or more than 1.3 km when fewer than five of the 36 directions have 50 km of water. A point with fewer than three such directions counts as behind a narrow gap. When most points of a beach are in one of the two, the beach gets no wave height, unless a third of its points look out on wide open sea and none lies in a bay.

## 4. Meaning of the tags

Access, season, opening hours, hazards and the state of rocks and piers are put into fixed sentences. A `yes` in the map is what a mapper wrote. It is not told as a permission. A tag about access, closing, danger or bathing that is on no list is told as one that could not be read. Hazard values that speak to drivers, such as `curve`, are left out when they stand on something other than a beach. A missing tag never becomes a "no".

## 5. Values from other sources

They stand beside the map's values and change none of them:

- **`buoys`** (4,868 values): the station numbers of the nearest wave buoys in the list of NOAA's [National Data Buoy Center](https://www.ndbc.noaa.gov/), at most four within 250 km, each with the distance and whether land lies between. Some of these buoys belong to partners of NOAA. Only number and position are used.
- **`nws`** (10,304 values): number, office and name of the [public forecast zone](https://www.weather.gov/gis/PublicZones) of the US National Weather Service that contains the shore of the place, or of the nearest one within 0.022° (about 2 km). 1,215 beaches and spots and 9,089 coast points have one.
- **`sameAs`, `alsoPlaced`** (no value so far): the id of a [Wikidata](https://www.wikidata.org/) surf spot with the same name within 1 km of a spot from the map, or 1 to 15 km away, then with its name and distance.

All of them were read on December 28, 2026. The surf spots of Wikidata, six in California and one in Portugal, are records of their own (`wikidata-…`) and are never merged with one from the map. Their direction, exposure, limits and nearby things are worked out from OpenStreetMap as for any other spot.

## 6. Manual alterations

None. No tag, name or position from the map was changed by hand. For nine places Grassy keeps a list of names that surfers use, such as "El Porto" for the north end of Manhattan Beach. They help the search and are not written into the records. Mistakes in the map are best fixed in OpenStreetMap itself.

## 7. The added values as files

Every value from section 5 that stands in a record made from OpenStreetMap: [California](surfkit-additions-california.ndjson.gz) (15,172 values) and [Mainland Portugal](surfkit-additions-portugal.ndjson.gz) (none). The files are renewed when the data of the kit are renewed.

Each file is gzip-compressed text with one JSON object per line. The first line names the region, the date of the map, the sources with their credit and license, and the number of values. Every other line is one value:

| Key | Meaning |
| --- | --- |
| `id` | the record made from OpenStreetMap |
| `field` | the field of the record |
| `value` | the value as it stands in the record |
| `source`, `sourceId` | the source, and its own id for what the value came from |
| `licence` | the license of the source, which stays the license of the value |

**Credit and licenses:** NOAA National Data Buoy Center and US National Weather Service, US public domain. Wikidata, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The sources give their data as it is, without warranty.

## What is not included

These have their own source and are not derived from OpenStreetMap:

- wave and wind forecasts
- the buoys themselves and what they measure, tide stations and tide constants, warnings and surf zone texts
- depths of the seabed
