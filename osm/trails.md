# How Grassy derives trails and places from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds the OpenStreetMap-derived trails, places and path network served by TrailKit and the Earth Kit API. It sets out the method of the alterations to the OpenStreetMap database, and it comes with a file of the manual alterations ([`trailkit-osm-alterations.geojson`](trailkit-osm-alterations.geojson)). Both are free to download, and this folder is the copy Grassy keeps up to date.

- **Source:** OpenStreetMap, © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the regional extracts of Geofabrik (https://download.geofabrik.de/) downloaded on December 20, 2026: Arizona, California, Colorado, Montana, New Hampshire, North Carolina, Oregon, Utah, Washington, Wyoming, Austria, Switzerland, Norway, New Zealand and Rhône-Alpes (France). They reflect OpenStreetMap as it stood shortly before. The date of each region is in the answer of `list_regions` (`osmSnapshot`). Anyone can reproduce that state from the full-history planet file (https://planet.openstreetmap.org/).
- **License of the result:** ODbL 1.0, with the attribution "© OpenStreetMap contributors".
- **Provenance:** every trail, place and planned route is served with the OpenStreetMap ids it was made from (`osm`, or the id itself: `n`, `w` or `r` plus the number).

## 1. Selection

From each extract:

- **Route relations** (`type=route`) with `route=hiking`, `foot`, `running`, `horse`, `mtb` or `bicycle`, and superroutes. Relations with `state=proposed`, `disused` or `abandoned` are left out. So are bicycle routes with less than half of their length on trails, and routes without any name, reference or start and end.
- **Trail ways:** `highway=path`, `footway`, `track`, `bridleway` and `steps`, and `cycleway` when it is unpaved or has a hiking or mountain bike grade. Left out are sidewalks, crossings, areas, indoor ways, and ways with `access=private` or `no` unless walking is allowed (`foot=yes`, `designated` or `permissive`).
- **Every way that is a member of a kept route relation,** also when it is a road.
- **Points of interest:** trailheads, peaks, saddles, viewpoints, waterfalls, springs, arches, caves, huts, shelters, camp sites, car parks, toilets, drinking water, stops and stations, guideposts, and small things along a trail (gates, stiles, benches, picnic sites, fords, hot springs, historic sites, hazards, information boards). Car parks and toilets tagged private or for customers only are left out.
- **Areas:** named lakes and glaciers, national parks, protected areas and nature reserves.
- **Named rivers, streams and canals,** and **named settlements and landforms** (`place=city` to `locality` and `island`; `natural=valley`, `ridge`, `mountain_range`, `gorge`).

## 2. Trails

**Signed routes** (`osm-r…`). The member ways of a relation, including those of the relations inside it, are joined into lines where their ends meet. Members with the roles platform, stop, guidepost, information, start point or finish point are skipped. A route that lies partly outside the extract is marked `partial`, and left out when less than 5 km of it is inside.

**Named trails** (`osm-w…`, the lowest way id). Trail ways that have the same name (upper and lower case count as the same) and share a point are joined into one trail. Left out are:

- trails shorter than 400 m
- tracks, unless their name reads like a trail's ("trail", "path", "Weg", "sentier" and similar) or they have a hiking grade
- names that end like a road's ("Road", "Street", "Forest Road 12")
- trails of which more than half already belongs to a signed route of the same name
- a second, separate piece with the same name whose bounding box lies more than 60% inside that of a longer one

**Hikes** (`hike-…`, the destination's id). For every named peak, waterfall, viewpoint, hut and arch, and every named lake between 0.01 and 3 km², one there-and-back hike is composed:

1. The destination is attached to the nearest point of the trail network, at most 150 m away (viewpoints 100 m, lake shores 80 m).
2. The starts are mapped trailheads and car parks named as such. In Austria, Switzerland and France public transport stops count as well. Other car parks and the places where a trail meets a road are used when no such start can be reached, or when the way from there costs less than 1/1.6 as much and at least 1.5 km less.
3. The hike is the cheapest way from a start to the destination over the ways of step 1. The cost of a way is its length, times 1.4 to 8 for `sac_scale` from `demanding_mountain_hiking` to `difficult_alpine_hiking`, times 1.5 to 2.5 for bad, horrible or no `trail_visibility`, times 1.5 for `informal=yes`, and times 1.25 for roads in a route.
4. It is kept when it is between 400 m and 20 km one way. Its name is "<destination> via <trail>", with the name that covers the longest part of the way, if that is more than a fifth of it.

A signed route or named trail of 400 m to 20 km that runs in one line from a start (within 300 m) to such a destination (within 200 m) becomes the there-and-back hike to it. Its line is turned around where needed, so that it runs from the start to the destination.

**Loops** (`loop-…`). From each trailhead (in the Alps also from railway and cable car stations), loops are composed to named destinations within 7 km: out by the cheapest way, and back by the cheapest way when the way out costs 16 times as much. A loop is kept when at most 30% of the segments of the way out are walked again, it is 3 to 25 km long, and the way back is at most 1.6 times as long as the way out. A start gets at most two loops. For each destination one is kept: from a trailhead before a station, then the one that repeats less, then the shorter one.

**Geometry.** Lines are simplified by at most 0.000005° (about 0.5 m). No line is moved, and none is merged with a line from another source.

**The same trail in two regions** is served once, from the region that holds the longer part.

## 3. Values taken from the tags along a trail

- **Length:** the sum of the way lengths (there-and-back hikes: both directions).
- **Route type:** a loop when tagged `roundtrip=yes` or when both ends lie within 150 m of each other; point to point when it is one line; a network when no single line holds more than 90% of it.
- **Surface:** the `surface` that covers the greatest length, and the share of each surface.
- **Hiking grade and visibility:** the hardest `sac_scale` and the worst `trail_visibility` of any of its ways.
- **Bridges and tunnels:** listed, so that heights are not read from the valley floor below.
- **Dogs, wheelchairs, strollers, horses, bicycles:** from the matching tags of the ways, read at points along the line, together with steps, stiles, gates and fords.
- **Waypoints and features:** points of interest within 15 to 200 m of the line, depending on their kind, with their distance along it.
- **Names:** every name tag is kept with its language (`name`, `alt_name`, `loc_name`, `official_name`, `old_name`, `short_name`, `name:<language>` and so on). For the search, shorter forms are derived from them ("Quandary Peak Trail" also as "Quandary Peak").

## 4. Places

- A point of interest mapped as an area becomes a point inside it; one mapped as an open line becomes the middle of that line.
- Points of interest are kept when they lie within 250 m of the trail network (peaks, waterfalls, alpine huts and trailheads: 1 km). Named lakes are always kept.
- Areas are assembled from closed ways and multipolygons and simplified by 0.0005° (parks and protected areas) or 0.0001° (lakes and glaciers). Since December 24, 2026, an area that crosses the edge of an extract is completed with the missing ways from the extracts next to it, the next time its region is built.
- Settlements and landforms become a point, with a bounding box where they are mapped as a line or an area. Administrative boundaries are skipped, because they repeat the town's own point.

## 5. The path network (planned routes)

`plan_route`, `suggest_routes` and `check_on_route` use a network of the same extracts:

- **Ways:** paths, footways, tracks, bridleways, steps, cycleways, pedestrian streets and via ferratas; sidewalks and crossings; and quiet roads as connections (`tertiary`, `unclassified`, `residential`, `living_street`, `service`, `road`, without driveways). Ways closed to walkers are left out.
- **Pruning:** roads and sidewalks are kept only within 500 m of a hiking trail, their dead ends are removed, and separate pieces with less than 500 m of trail are dropped.
- **Edges:** ways are cut where they meet. Pieces with the same tags that continue each other are joined into one edge, which keeps the ids of its ways.
- **Geometry:** simplified by at most 1.5 m (roads and sidewalks 3 m), with coordinates rounded to 6 decimal places.

## 6. Getting to a trailhead

Where an answer says how to get to a trail (`access`), it is built from the roads, tracks, paths, gates, car parks, stops, lifts and ferries of the same extracts. Each road and gate gets a state for every day of the year (open, varies, permit, closed or unknown) from its access tags, conditions, seasons and tolls. The way in is, day by day, the worst of its parts. Untagged tracks and anything that cannot be read in full count as unknown, never as open.

## 7. Maps

The base map in map files and offline packages is made from the same extracts with [Planetiler](https://github.com/onthegomap/planetiler) in a schema of Grassy's own (water, land cover, parks, roads, paths, places, buildings, points of interest), plus the trails of step 2. The sea comes from the OpenStreetMap water polygons (https://osmdata.openstreetmap.de/).

## 8. Manual alterations

None as of December 27, 2026. `trailkit-osm-alterations.geojson` lists any hand corrections to OpenStreetMap-derived trails or places, keyed by trail or place id. It is empty today. Mistakes in the map are best fixed in OpenStreetMap itself.

## What is not included

Grassy's own data and data from other sources are kept apart from the OpenStreetMap-derived database, are marked with their source, and are not covered by this document:

- heights, elevation profiles, climb, steepness, walking times, slope angles and difficulty, which come from government terrain models and Grassy's measurements
- names, numbers, grades and rules from official trail and road lists, land ownership, land cover, and names and popularity from Wikidata and Wikipedia
- photos
- weather, snow, fire, air quality, avalanche, closure and fee information

Official lines are never merged into the trail geometry. Only the facts of the official trail that a trail follows are recorded next to it.
