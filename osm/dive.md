# How Grassy derives dive sites, wrecks and dive centers from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds DiveKit's OpenStreetMap-derived wrecks, dive sites, dive centers, places, harbors and coast. It sets out the method of the alterations to the OpenStreetMap database, and it comes with the values that other sources add.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of Florida, Cornwall, Devon, Dorset and Somerset with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** wrecks, sites and centers made from the map have an id of `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number, the date of the last edit and a link to the object. Places and harbors have the same id without `osm-`.

| From the map | Florida | South-west England |
| --- | --- | --- |
| Wrecks | 31 | 45 |
| Dive sites | 35 | 9 |
| Dive centers | 68 | 14 |
| Places | 8,885 | 10,041 |
| Harbors | 2,486 | 578 |

## 1. Selection

Kept is what lies inside the outline of the region. For Florida that is the outline of the Geofabrik extract, for Cornwall, Devon, Dorset and Somerset one that Grassy drew around the four counties and the sea in front of them. The position of a way or relation is the middle of its bounding box.

- **Wrecks:** `historic=wreck`, `seamark:type=wreck`, or an object with a diving tag and "shipwreck" in its name.
- **Dive centers:** `amenity=dive_centre` or `shop=scuba_diving`.
- **Dive sites:** objects with `scuba_diving`, `snorkeling` or `freediving` in `sport`, or with any `scuba_diving:*` tag. Left out are:
  - other shops, clubs, offices, buildings and objects with any other `amenity`
  - swimming pools, sports and fitness centers, marinas, hotels, hostels and training sites
  - protected areas as a whole
  - objects whose name says shop, store, dive center, scuba school or charter
- **Places for the search:** named cities, towns, villages, hamlets, suburbs, islands, islets, archipelagos, localities, bays, reefs, capes, beaches, springs, straits, shoals, piers and breakwaters, with their name tags without a language and in English.
- **Harbors:** slipways, marinas and harbors, with name and access.
- **Coast:** all `natural=coastline` ways of the extracts, simplified by about 30 m.

## 2. Records

- **Kind of a site:** cave, spring, reef, beach, shore (a bay, or `scuba_diving:entry=shore`), artificial reef, quarry or lake (`natural=water`), or simply "site".
- **Facts:** entry, access, fee, website, Wikidata id, depth and greatest depth, as tagged. A depth without a unit counts as meters. Feet are converted, and the original is kept. A depth from a tag is marked as one, without a datum. The date of sinking comes from `wreck:date_sunk`; a day that can be read two ways keeps only its year.
- **Not copied:** difficulty and free text (`description`, `note`). The record of a wreck or site only says that there is a text nobody read.
- **One place mapped twice:** sites with exactly the same name less than 300 m apart are one. The record with more facts stays and lists the other (`alsoMapped`). This happened once, in Florida.
- **Caution:** a spring or cave, and a site within 300 m of a mapped one, is marked, because there can be rock overhead. Words such as "cavern" or "sinkhole" in a name count too, and in Florida every inland water. 19 sites in Florida are marked. A site without this mark is not thereby safe.
- **Dive centers** keep the kind of shop, website, opening hours, town, the date a mapper checked it, diving services, and a telephone number. The number is left out when the center has no name or when it is a British mobile number, because it can belong to a person. E-mail addresses, street addresses and operators are not kept.

## 3. Held back

Authorities in the United States keep the positions of some wrecks to themselves. A wreck in Florida that no register names is left out when the map marks it as protected or as heritage, or when it lies in an area of the National Park Service or in a state archaeological site. One inside an underwater archaeological preserve that NOAA's [Marine Protected Areas Inventory](https://marineprotectedareas.noaa.gov/dataanalysis/mpainventory/) lists stays, because the preserve is public. 8 records are held back. They are not in the published file of values either.

## 4. Land and water

Water lies on the right of every coastline way. With the simplified coast Grassy works out whether a point is at sea, how far it is from the water and whether land lies between two points. It is also used to judge which tide stations stand on the open coast; the result stands in the records of the stations, not in those of the map.

## 5. Values from other sources

They stand beside the map's values and change none of them. Registers and the map are never merged: each source keeps its own record of a wreck.

- **`group`** (28 values): the id of a register's record that is taken as the same wreck. Two records are put together when they have the same name within 1.5 km. One letter may differ, and a longer name may contain the shorter one. They are also put together when at least one has no name and each is the other's only neighbor of that source within 100 m. In Florida the shared id is the map's own, so there is no such value.
- **`linkedBy`** (38 values): how the link was made, the distance to the register's record, and the doubt when it rests on position alone.
- **`sameNameNearby`** (2 values): id and distance of a register's record with the same name up to 5 km away that was not linked, at most four for each wreck.
- **`ukWaters`** (45 values), **`beyondLimit`** (none so far), England only: whether the wreck lies inside the limit of the United Kingdom's territorial sea.

| Source | Used for | License |
| --- | --- | --- |
| UK Hydrographic Office, [wrecks and obstructions](https://www.admiralty.co.uk/access-data/marine-data), state of October 12, 2026 | links in England | [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) |
| UK Hydrographic Office, [limit of the territorial sea](https://datahub.admiralty.co.uk/), read on December 29, 2026 | `ukWaters` | OGL v3.0 |
| NOAA Office of Coast Survey, [ENC Direct to GIS](https://encdirect.noaa.gov/), wrecks on electronic charts, read on December 28, 2026 | links in Florida | US public domain |
| NOAA Florida Keys National Marine Sanctuary, [mooring buoys](https://floridakeys.noaa.gov/mbuoy/), state of September 11, 2025 | links in Florida | US public domain |

A link is a guess by name or place, not a survey. Whether the law protects a wreck is not stored in the record. It is worked out for each answer from lists of the law.

## 6. Manual alterations

None. No tag, name or position from the map was changed by hand. Grassy keeps a short list of names that divers use, three of them for objects of the map. They help the search and are not written into the records. Mistakes in the map are best fixed in OpenStreetMap itself.

## 7. The added values as files

Every value from section 5 that stands in a record made from OpenStreetMap: [Florida](divekit-additions-florida.ndjson.gz) (10 values) and [South-west England](divekit-additions-south-west-england.ndjson.gz) (103 values). The files are renewed when the data of the kit are renewed.

Each file is gzip-compressed text with one JSON object per line. The first line names the region, the date of the map, the sources with their credit and license, and the number of values. Every other line is one value:

| Key | Meaning |
| --- | --- |
| `id` | the record made from OpenStreetMap |
| `field` | the field of the record |
| `value` | the value as it stands in the record |
| `source`, `sourceId` | the source, and its own id for what the value came from |
| `licence` | the license of the source, which stays the license of the value |

**Credit:** Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) from the UK Hydrographic Office. NOAA Office of Coast Survey. NOAA Florida Keys National Marine Sanctuary. The sources give their data as it is, without warranty. **Not for navigation.**

## What is not included

These have their own source and are not derived from OpenStreetMap:

- the records of the registers themselves, protected areas, and the lists of the law
- waves and wind, tide and current stations, buoys, warnings, water temperature, depth of the sea bed
- emergency numbers
