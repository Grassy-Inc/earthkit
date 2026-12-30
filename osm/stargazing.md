# How Grassy derives places to watch the night sky from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds GalaxyKit's OpenStreetMap-derived viewpoints, observatories, campgrounds, parks and place names. It sets out the method of the alterations to the OpenStreetMap database, and it comes with the values that other sources add.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of Andalusia and California with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a record made from the map has an id of `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number. Most records carry the date of the object's last edit. One object gives one record.

## 1. Selection and kinds

| Tags | Kind |
| --- | --- |
| `man_made=observatory` | observatory |
| `man_made=telescope` with a name | telescope |
| `amenity=planetarium` | planetarium |
| `tourism=viewpoint` | viewpoint |
| `tourism=camp_site` or `caravan_site` with a name | campground |

The first row that fits counts. Left out are objects with `disused=yes`, `abandoned=yes`, `demolished=yes` or `razed=yes`, and objects outside the outline of Andalusia or California plus 0.003°. The result has 2,552 places in Andalusia and 6,076 in California.

**Names for the search:** settlements, islands, valleys, ridges, ranges, meadows, named car parks and picnic sites, peaks, passes, lakes, administrative areas of level 4 and 6, and named national parks, protected areas and nature reserves, each with all its name tags. A list of the names of everything wider than one spot (coasts, municipalities, rivers, forests) is kept only to know that such a name is not one spot.

## 2. Shape and position

An object mapped as an area becomes a point inside it. Positions are rounded to six decimals. Outlines of parks are simplified. An area that the edge of the extract cuts is marked `partial`, and nothing is closed by guessing. Each place lists the parks, counties and state that contain it.

## 3. Facts taken from the tags

- **Name, further names, website, Wikidata number, elevation** (-430 to 9,000 m), as tagged.
- **Operator**, as tagged, only where a word in it shows that it is an organization. One that may be a person's name is left out (12 in California, 7 in Andalusia).
- **Does an observatory look at the sky?** Read from `observatory:type`, `telescope:type` and from words in the name, description and operator: `yes`, `radio`, `no` (birds, weather, sea, earthquakes) or `not_stated`.

## 4. Limits

The map can close a place or raise a doubt. It is never taken as proof that a place is open at night.

- `access` and `foot` with any value other than `yes`, `public`, `permissive` or `designated`. `access=no` or `private` does not count where people on foot are let in.
- `opening_hours` other than `24/7`. Hours that end before the night in every month close the place at night; all others are "not checked against the night".
- `access:conditional`, `foot:conditional`, `operational_status`, `status`, `closed`, `seasonal`, `fee=yes`, `group_only=yes`, `scout=yes`, `ownership=private`, `reservation=required`, military ground.
- Words in a name such as "(closed)" or "Day Use Area", or that an observatory is run remotely.
- A value that is not on the list of known ones is reported as a limit that could not be read. Notes and descriptions are not quoted: the record says that there is one, with the link.

**Limits of areas.** A place takes over the limits of every mapped area that contains it, with the name of the area and its link. Where the area says "no access" and the place itself says "open", the record reports a contradiction. The limit of a closed fence that the map does not call anything else is only a doubt. Administrative and similar borders, roads, railways and waterways pass nothing on.

## 5. Values from other sources

| Source | What it adds to a record from the map | License |
| --- | --- | --- |
| [National Park Service](https://www.nps.gov/aboutus/disclaimer.htm) | what the park says about nights, for the places inside Yosemite, Death Valley and Joshua Tree | US public domain |
| [International Dark Sky Places 2024, Spinner et al., GFZ Potsdam](https://doi.org/10.5880/GFZ.1.4.2024.005) | the ids of the certified places whose approximate border contains the place | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

**Night access** was read by a person from the parks' web pages on December 28, 2026, and typed in:

- The places inside a park are found with the park's outline on the map; for Death Valley, which the edge of the extract cuts, with the certified border.
- A place is marked as named for stargazing when its whole name is on the park's list. Meadows, lakes and bridges on the list that are not viewpoints on the map are added as places. For Joshua Tree only a car park or picnic site whose name begins with the listed name counts. Three names on that list are not on the map and are reported as missing.
- Three areas in Yosemite (the Glacier Point Road, the Tioga Road and Hetch Hetchy) have seasons or hours of their own. Their outlines were drawn by hand, roughly, and only decide which statement of the park a place gets.

**Parks.** A certified park that the edge of the extract cuts is added as a record of its own source. Its id then stands in the list of parks of the places inside it.

No tag, name or position from the map was changed by hand. Mistakes in the map are best fixed in OpenStreetMap itself.

## 6. The added values as files

Every value from section 5 that stands in a record made from OpenStreetMap: [California](galaxykit-additions-california.ndjson.gz) (427 values) and [Andalusia](galaxykit-additions-andalucia.ndjson.gz) (none). The files are renewed when the data of the kit are renewed.

Each file is gzip-compressed text with one JSON object per line. The first line names the region, the date of the map, the sources with their credit and license, and the number of values. Every other line is one value:

| Key | Meaning |
| --- | --- |
| `id` | the record made from OpenStreetMap |
| `field` | the field of the record: `night`, `certified` or `parks` |
| `value` | the value as it stands in the record |
| `source`, `sourceId` | the source, and its own id for the record the value came from; `null` where it has none |
| `licence` | the license of the source, which stays the license of the value |

## What is not included

These have their own source and are not derived from OpenStreetMap:

- stars, constellation figures, planets, the moon, eclipses and meteor showers
- the brightness of the sky, measured or calculated, which is looked up at the position asked for
- borders of certified places, terrain and what it hides
- weather, warnings and aurora
