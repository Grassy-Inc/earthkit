# How Grassy derives climbing places from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds ClimbKit's OpenStreetMap-derived climbing areas, crags, boulders, routes, via ferratas and gyms. It sets out the method of the alterations to the OpenStreetMap database.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of Colorado and Switzerland with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a record has an id of `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number, and the date of the object's last edit. The ids of objects merged into it stay with it (`mergedIds`).

## 1. Selection and kinds

An object is read when it has `sport=climbing`, `ice_climbing`, `bouldering`, `via_ferrata`, `climbing_adventure` or `free_climbing`, a tag `climbing` or `climbing:*`, or `highway=via_ferrata`, `route=via_ferrata` or `via_ferrata_scale`. The kind comes from the tags:

| Kind | From |
| --- | --- |
| area, crag, sector, boulder, route, problem | the value of `climbing`; a route whose only style is bouldering is a problem |
| via ferrata | `highway`, `route`, `climbing` or `sport` with `via_ferrata`, or a path with `via_ferrata_scale` other than 0 |
| gym | sports centres, halls, buildings and objects with `indoor=yes` |
| artificial wall | pitches, playgrounds, towers and other built things outdoors |
| crag, boulder or area, marked as assumed | cliffs, rocks, stones and relations with a climbing tag but no kind |

Left out are high ropes courses, shops, offices and clubs, anchors, belays and abseil points, and places tagged `disused:sport` or `abandoned:sport`. A place with `disused=yes` stays, and the record says that it has a limit that could not be read. The result has 451 records in Colorado and 2,906 in Switzerland.

**Names for the search:** settlements, valleys, ridges, peaks, passes, huts, stations and similar places with all their name tags, states or cantons, counties, and named parks.

## 2. Merging and nesting

- The foot and the top of a route are merged into its line. A via ferrata of several ways becomes one record.
- A crag mapped as a point and as a line or outline becomes one record when both have the same name, lie within 60 m, there is only one such point, and they are not in different areas.
- Each record has at most one parent: the relation that holds it, else the crag on whose line the route starts, else the outline that contains it, else the closest crag within 40 m (a sector: 100 m). The record says which of these it is, and the last one is marked as a guess. Every other place that holds it is listed too.
- An outline is simplified by 0.00001°, those of parks and administrative areas by 0.0005°. An area that the edge of the extract cuts is marked, and nothing is closed by guessing.

## 3. Facts taken from the tags

A fact is given only when a tag states it. A missing tag never becomes a "no".

- **Grades:** the text as mapped and its system, from `climbing:grade:*`. For comparing, each grade also gets a place on a scale for its family (routes, boulders, ice and so on), its `band`. It is looked up in the table of section 6. Values across systems are marked as approximate.
- **Style, length** (feet converted to metres)**, pitches, bolts, number of routes,** as tagged.
- **Rock** from `climbing:rock`, `rock` or `geological:rock`, with spellings and languages brought to one word. A crag passes it on to what lies directly in it.
- **Direction of the wall:** from `climbing:orientation` and similar tags; else estimated from a cliff line within 60 m, which OpenStreetMap draws with the lower ground on the right. The estimate is marked.
- **Links** and, for gyms and climbing walls, address and phone number, as tagged.

Only tags on a list of known ones are kept, and only when the value has the expected form. Descriptions and notes are never passed on, because they may name people. The record says that there is one.

## 4. Limits

- `access`, `foot`, `climbing`, `climbing:allowed`, `climbing:prohibited`, `climbing:status` and similar tags are sorted into closed, restricted, permit, opening hours, or open. A value that is not on the list is reported as a limit that could not be read, never as open.
- Words in names, descriptions and notes that speak of a closure, a ban, private land or a season, in English, German, French and Italian, become a limit. The text itself is not passed on. When it is about an animal or a nest, only the limit and its season are given.
- A record also has the limits of every place and park that contains it, with the name of the place they come from.

## 5. The walk

For each outdoor place the shortest way on mapped paths is worked out from up to three parking places and from the nearest road, up to 6 km:

- Ways closed to walkers, motorways and trunk roads are not used, unless the map says that one may walk there. A way with a via ferrata grade is used only when a way without one is five times as long.
- The record gives the length, the minutes at 4.5 km/h on level ground, the hardest `sac_scale` on the way, ladders and cables, and the line.
- When no path comes within 400 m of the place, no walk is given.
- Toilets, water, huts, camp sites and stops nearby are listed with their distance.

## 6. Values from other sources and manual alterations

**One: the table of grades.** Each grade that could be read (1,340 records) has a `band`, two numbers that say where the grade lies on the scale of its family. They do not come from OpenStreetMap but from our own table [`grade_tables.json`](grade_tables.json), which is published with this page: for each system every spelling that is read, the grade it stands for, and the two numbers. With the tags and this table every `band` can be worked out again.

- **Origin of the table:** written by hand after the comparison tables for routes and boulders in Wikipedia, [Grade (climbing)](https://en.wikipedia.org/wiki/Grade_(climbing)), by the Wikipedia contributors, and after the OpenStreetMap wiki's page [Key:via_ferrata_scale](https://wiki.openstreetmap.org/wiki/Key:via_ferrata_scale). Changed: the grades are put on one ladder of numbers, spellings are added, and a range is widened where other tables disagree.
- **License of the table:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), as that of the Wikipedia article.

No other value of another source stands in a record made from OpenStreetMap. No tag, name or position from the map was changed by hand. Mistakes in the map are best fixed in OpenStreetMap itself.

A list of well-known climbing areas, set by hand with a rough middle and radius, is used only to count what the map has there.

## What is not included

These have their own source and are not derived from OpenStreetMap:

- weather, rain, warnings, and what they mean for wet rock
- sun and shade, computed from the position and the direction of the wall
