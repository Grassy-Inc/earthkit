# How Grassy derives public transport stops from OpenStreetMap

Under section 4.6 of the Open Database License 1.0 (ODbL), this page describes how Grassy makes TransportKit's stops from OpenStreetMap, and links the whole result as a file. Both are free to download.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extract of Switzerland with the OpenStreetMap timestamp in the first line of the file (`mapDate`).
- **License of the result:** ODbL 1.0.
- **The file:** [Switzerland](transportkit-switzerland-stops.ndjson.gz). It is made anew when a release has other official stops or another map.

Timetables, lines, operators and official stops are not from OpenStreetMap. They are kept in a database of their own, and nothing of the map is written into it. The two are linked by number only. Norway has no OpenStreetMap data.

## 1. Which objects are read

Nodes and closed or open ways with one of these tags. The first that fits decides the kind:

| Kind | Tags |
| --- | --- |
| rail, metro, funicular | `railway=station` or `halt`; `station=subway` is metro, `station=funicular` a funicular. Left out: `station=miniature`, `usage=tourism` |
| tram | `railway=tram_stop` |
| cable car | `aerialway=station` |
| ferry | `amenity=ferry_terminal` |
| bus | `highway=bus_stop`, `amenity=bus_station` |
| by its vehicle | `public_transport=station`, `platform` or `stop_position` with `train`, `tram`, `bus`, `ferry`, `aerialway` or `funicular` = `yes` |

Left out: objects with a `disused`, `abandoned`, `razed` or `demolished` tag, `railway=abandoned`, `disused` or `razed`, and `access=private` or `no`. Relations are not read. A way becomes one point, the mean of its nodes, rounded to six decimal places.

Of the tags only the name, the number (`uic_ref`, else `ref:didok`) and `wheelchair` are read. `yes` and `designated` become "yes", `limited` and `no` stay, any other value is left out.

## 2. How a stop is joined to an official one

By the number alone, never by the name:

- the number is that of an official stop and the two lie at most 100 m apart: joined;
- 100 to 300 m: joined, and marked "official number, but far apart: to be checked";
- farther, or without a known number: not joined. Is there an official stop within 300 m, the object is left out, as it is most likely that stop drawn once more. Otherwise it is kept as a stop that is only on the map.

Of the joined stops only those that say something about wheelchairs are kept. The position, the name and the number of the official stop are not changed.

## 3. Which official stops lie abroad

The border is the relation with `boundary=administrative` and `ISO3166-1=CH`. Its member ways are joined to an area. An official stop outside of it is listed as beyond the border: for such a stop the timetable knows only the lines that the Swiss file carries.

## 4. Manual alterations

None as of December 29, 2026.

## 5. The file

Gzip-compressed text with one JSON object per line. The first line has the region, the date of the map, the credits and the number of rows. Every other line is one row:

| Key | Meaning |
| --- | --- |
| `what` | `stop of the map`, or `official stop beyond the border` |
| `id` | the OpenStreetMap object: `n` (node) or `w` (way) and its number |
| `name`, `lat`, `lon`, `kind`, `wheelchair` | from the map, as described above |
| `officialStop.id` | the `stop_id` of the official stop in the timetable file |
| `officialStop.how`, `officialStop.metresApart` | how it was joined, and how far apart the two are |

**Official stops:** Source: [opentransportdata.swiss](https://opentransportdata.swiss), [terms of use](https://opentransportdata.swiss/en/terms-of-use/). The file holds their numbers only; the stops themselves are in the timetable file (GTFS) of that platform.

The sources give their data as it is, without warranty.
