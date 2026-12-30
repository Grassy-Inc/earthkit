# How Grassy derives bike rides and passes from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds BikeKit's OpenStreetMap-derived rides, passes, services and places. It sets out the method of the alterations to the OpenStreetMap database, and it comes with a file of the manual alterations ([`bikekit-osm-alterations.geojson`](bikekit-osm-alterations.geojson)). Both are free to download, and this folder is the copy Grassy keeps up to date.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of Switzerland and Utah with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** every record carries the OpenStreetMap object it was made from: `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number.

## 1. Selection

From each extract:

- **Route relations** with `route=mtb` or `route=bicycle`, and superroutes, route masters and networks for them.
- **Trail ways:** `highway=path`, `track` and `bridleway` when they have a name or any `bicycle*`, `mtb*`, `class:bicycle*` or `electric_bicycle*` tag, and every `cycleway`.
- **Footways and pedestrian streets** with such a bicycle tag. Left out are sidewalks, crossings, steps, and ways with `bicycle=no` or `dismount` that have no name.
- **Roads:** `trunk`, `primary`, `secondary`, `tertiary` and `unclassified` with a name or number. Other roads (`residential`, `living_street`, `road`, `service` and link roads) only with a name and either a loose surface or an `mtb*` tag.
- **Every way that is a member of a kept route relation.**
- **Services and points:** repair stations, compressed air, bicycle shops and rental, e-bike charging, drinking water, toilets, car parks (not underground, multi-storey or rooftop), bicycle parking, railway stations, lifts with an `aerialway:bicycle*` tag, trailheads, camp sites, alpine huts, pump tracks, dirt jumps, BMX tracks, bike parks, mountain passes and named peaks.
- **Areas:** named administrative areas of level 4 and 6, national parks, protected areas and nature reserves.
- **Named settlements and landforms** (`place=city` to `locality` and `island`; valleys, canyons, ridges, gorges, mountain ranges).

Left out everywhere: `area=yes`, `indoor=yes`, and `highway=construction`, `proposed`, `abandoned` or `platform`. A way that the edge of the extract cuts is dropped.

Only tags about riding, access, surface, names and the service itself are read. The text of `note`, `description` and `comment` on ways is not kept. What is kept is that such a text exists, and whether it contains a word about closures, seasons or permission.

## 2. Rides

**Signed routes** (`osm-r…`). The member ways of a relation, including those of the relations inside it, form one ride. Members with these roles are skipped: backward, alternative, alternate, excursion, approach, connection, link, platform, stop, guidepost, information, start_point, finish_point. Relations with `state=proposed`, `abandoned` or `disused`, and relations without a way in the region, are left out. The name is `name`, else `ref`, else "from – to". A route without any of these is kept without a name. The number of member ways that are not in the extract is recorded.

**Named ways** (`osm-w…`, the lowest way id). These ways are grouped by name:

- trail ways, and footways with a bicycle tag
- named roads with a loose surface (gravel, natural, unpaved, cobbles), `tracktype=grade2` to `grade5`, or an `mtb*` tag

Ways with the same name (upper and lower case count as the same) form one ride when they share a point or when their ends lie within 150 m of each other. A group shorter than 60 m is left out. So is one of which more than 90% already belongs to a signed route of the same name. By the kind of way that covers the greatest length, the ride is a `road` (roads, tracks and pedestrian streets), a `cycleway` or a `trail`.

**Unnamed graded trails.** An unnamed trail way of at least 50 m with a valid `mtb:scale` or `mtb:scale:imba` is a ride of its own.

**Geometry.** Ways are joined where they share an end point. A walk begins at a loose end and goes on as straight as possible at a fork, so a ride can have several parts. A ride is turned round when most of its one-way length points the other way. Lines are simplified by at most 0.000008° (about 1 m) and rounded to 6 decimal places. No line is merged with a line from another source.

## 3. Passes

A pass (`osm-n…`) is a named node with `mountain_pass=yes` on a road (`trunk` to `unclassified`, `residential`, `service`), track or cycleway. From it, each side follows the ways with the same number or name, as straight as possible, until they end or 30 km are reached. Sides shorter than 400 m are left out.

## 4. Values taken from the tags along a ride

- **Length, start, end, bounding box**, and **loop:** one part, longer than 500 m, with ends closer together than 120 m and than 10% of its length.
- **Surface:** the length in each of six classes (paved, cobbles, gravel, natural, unpaved, unknown). Where a way has several values, the roughest counts. The order of the surfaces along the ride is given when it has up to 200 stretches. The six kinds of way with the greatest length are listed.
- **Grades:** the hardest `mtb:scale`, `mtb:scale:uphill` and `mtb:scale:imba` of any of its ways, and the share of the ride that has a grade. `mtb:scale` is read from 0 to 6, `mtb:scale:uphill` from 0 to 5 and `mtb:scale:imba` from 0 to 4; a "+" or "-" behind the number is dropped. Of a span ("1-2") the harder grade counts. A route's own grade is used when none of its ways has one.
- **Direction:** the share that is one-way for bicycles, from `oneway:bicycle`, `oneway:mtb`, `mtb:oneway`, `oneway` and roundabouts. A `cycleway=opposite*` tag lifts a road's one-way rule.
- **Bridges and tunnels**, and the date of the latest edit of any of its ways.
- **Suitable bikes**, which is not a permission. "Loose" is gravel, natural and unpaved together; "paths" are paths, footways and bridleways:
  - mountain bike: a mountain bike route, a ride with an `mtb*` tag or grade, or more than 50% paths and more than 50% loose
  - road bike: the surface is known for at least 60%, at least 97% of that is paved, less than 20% are paths, and the ride is a cycling route or a road
  - gravel bike: the surface is known for at least 60%, at least 20% is loose, less than 30% are paths, and the grade is 0, 1 or not given
  - touring bike: a cycling route with `network=icn`, `ncn`, `rcn` or `lcn`
- **Areas:** the parks, counties and states that contain any of up to 12 points along the ride.
- **Names:** every name tag with its language.

**May it be ridden?** For bicycles and four classes of e-bikes, each way gets one answer:

1. The most specific tag decides: `bicycle`, then `mtb=designated` or `no`, then `vehicle`, then `access`. A cycleway without any of these tags counts as allowed. `vehicle=yes` or `access=yes` alone gives bicycles no permission.
2. The values are read like this. Where a tag has several values, the strictest one counts.

   | Answer | Values |
   | --- | --- |
   | allowed | `yes`, `designated`, `official`, `permissive`, `optional_sidepath` |
   | not allowed | `no`, `use_sidepath`, `private`, `prohibited`, `forbidden`, `agricultural`, `forestry`, `military` |
   | limited | `dismount`, `permit`, `customers`, `destination`, `delivery`, `residents`, `discouraged`, `seasonal`, `members`, `employees` |
   | says nothing | empty, `n/a`, `unknown`, `none` |
   | a rule that could not be read | everything else |

3. Limits are added from `bicycle:conditional`, `vehicle:conditional`, `access:conditional`, `motorroad`, `seasonal`, `bicycle:forward` and `bicycle:backward`, and from a note with a word about closures, seasons or permission. Of the conditions only ranges of dates are read. Where a tag says "no" and its condition says "yes" for certain dates, the dates decide. `motorroad` does not count where `bicycle` allows riding.
4. The strictest clear word counts. A rule that could not be read turns a "yes" into "limited". No tag means unknown.
5. E-bikes have their own tags (`electric_bicycle*`, `speed_pedelec`). A "yes" for bicycles does not make e-bikes allowed. A ban or limit for bicycles holds for them too. Only a "yes" for e-bikes in the same record lifts it, and only the plain rule for bicycles, not its conditions, seasons and notes.

**From the ways to the ride.** A ride is "not allowed" when at least 50% of its length is, otherwise "unknown" when more than 2% is unknown, otherwise "limited" when there is any limit, and otherwise "allowed". Limits are always listed with their source and, where the order of the ways is known, their position (at most 12 stretches each). Of the reasons that are no limit, at most four are listed. A contradiction between two sources is told from 25 m on, or from half the length of a shorter ride.

Where a ride has facts from official sources ([section 5](#5-facts-from-official-sources-that-are-added-to-rides)), they go into the same calculation.

One rule names a single object: off the public roads inside the Swiss National Park (relation 113633), riding counts as not allowed.

## 5. Facts from official sources that are added to rides

Some values of a ride combine the map with official data. Every added fact, and every reason for an access answer, carries the name of its source and, where the build keeps it, the id of the record it came from. [Section 8](#8-the-added-values-as-files) links the values as files.

**The access answer of a ride uses both:** the tags of OpenStreetMap (ODbL) and, where an official line or area was matched, the official data. In Utah that includes the Utah trail data under CC BY 4.0, in Switzerland the route networks of the Federal Roads Office. The reasons behind an answer name their source, so the two can be told apart.

| Region | Source | What is added |
| --- | --- | --- |
| Utah | [US Forest Service](https://data.fs.usda.gov/geodata/edw/datasets.php) trails and roads (public domain) | access and seasons of trails; the surface of roads, only where the map has none |
| Utah | [Bureau of Land Management](https://www.arcgis.com/home/item.html?id=974363b4f22244d49350753f8fb5af32) trails (public domain) | access and seasons |
| Utah | [Utah trails and pathways](https://www.arcgis.com/home/item.html?id=3080c0a2859a4d23a279e17e17c703c8), Utah Geospatial Resource Center and Wasatch Front Regional Council (CC BY 4.0) | access, difficulty, direction, the names and ids of matched rows. Rows that name OpenStreetMap as their origin, sidewalks and proposed trails are not used |
| Utah | [PAD-US 4.1](https://www.usgs.gov/programs/gap-analysis-project/science/pad-us-data-overview), US Geological Survey, and federal wilderness areas (public domain) | land manager; limits in wilderness, on park service trails, and on military, tribal and other restricted land |
| Switzerland | SwitzerlandMobility networks, Federal Roads Office FEDRO / SwitzerlandMobility Foundation: [Mountainbikeland Schweiz](https://opendata.swiss/en/dataset/langsamverkehr-mountainbikeland-schweiz) and [Veloland Schweiz](https://opendata.swiss/en/dataset/langsamverkehr-veloland-schweiz) (open use, source must be named) | access and difficulty of official routes; their surface, only where the map has none |

**How an official line is matched to a way.** Points every 12 m on the official line are compared with points every 25 m on the ways. They fit when the two run within 18 m across and within 30° of each other, and no other way fits that place better by more than 5 m. Of several official rows, those within 4 m of the closest count. Holes of up to 50 m are closed, longer ones when the line stays within 45 m and no other way fits. Trails are only matched to paths, tracks, bridleways, cycleways, footways, pedestrian streets and steps, and to other ways whose surface is given and is not asphalt, paved or concrete.

How much has to fit:

- **Any match:** at least 100 m in one go, also over the end of a way into the next, with at least 60 m on the way itself or the whole of it; or at least half of the way.
- **A permission:** in addition 60% of the way (Swiss routes 70%), 12 m on average, and no other way that fits better by more than 2 m on average.
- **A limit:** 12 m on average, or at least 60% of the way. An official row shorter than 100 m that has a limit counts from 25 m on, when at least 80% of it fits, 12 m on average, and the way has the same name.
- **Surface:** a forest road gives its surface when at least 60% of the way is covered, at least 50% by one row. A Swiss route does when at least 70% is covered, in pieces of at least 30%. At most three surfaces are listed for a ride.
- **Utah difficulty:** from 10% of the ride on, the hardest grade (Beginner 1 to Expert 4). **Direction:** from 30% of the ride on. At most the 12 longest matched rows are listed.

**When an area counts.** The way goes at least 60 m deep into it (wilderness 30 m), or, for national park land in Utah and in Switzerland, at least half of the way lies inside. A path or track that runs along the border of a wilderness or a military area for at least 100 m without getting that deep is marked as unclear. A land manager is named when more than 2% of the ride is on its land, at most four.

**What an area does to the answer:**

- **Wilderness:** bikes and e-bikes are banned. Where another source allows them, the contradiction is told.
- **National Park Service land:** paths, footways, bridleways, cycleways and steps count as not allowed, because bikes need a trail that the park designates. Where another source has the path open, the answer becomes "unknown: ask the park". Where another source already gives a limit, only that limit is given.
- **Swiss National Park:** paths and tracks count as not allowed.
- **Military land that PAD-US lists as closed:** not allowed. Where another source has the way open, or the map has a public or ordinary road without a ban, it becomes unclear instead. Military land with any other word on access is unclear.
- **Tribal land:** a remark that the tribe's own rules may apply and were not read. The answer itself does not change.
- **Land with restricted or closed access:** a rule that could not be read in full, only for paths and tracks. A "yes" becomes "limited".

**What the official trail data say about bikes.**

- **US Forest Service:** dates on which bikes are managed or accepted make a "yes", restricted dates a "no", and restricted comes first. A part of the year only, or "discouraged" all year, is a limit. "Accepted or discouraged" in one field gives no permission, because it does not say which.
- **Bureau of Land Management:** the allowed uses of the travel plan, read by a list of its wordings. A wording that does not name bikes says nothing about them. A seasonal or permit entry makes a limit.
- **Utah trail data:** only trails listed as existing or active count, and "closed" is a "no". A trail for bikes is a "yes", one for people on foot a "no", and "known private access" a limit. The data say nothing about e-bikes.
- **Everywhere:** a wording that is on no list is a rule that could not be read, never a "yes".

**Official Swiss routes** are a list of their own. One is linked to the route relation with the same number when at least 50% of the relation's points (80% if one is a mountain bike route and the other is not; every fifth point is tested) lie within 0.0004° of the official line. Of several relations the one with the greatest length on the line is taken. For mountain bike routes the official difficulty is added: easy 1, medium 2, difficult 3. A route without such a relation keeps its own official line. The access answer of an official route is read from the mapped ways along it, so it is made from both sources.

## 6. Services, areas and places

- A service mapped as an area becomes a point inside it. Tags with phone numbers, fax numbers, e-mail addresses and messenger accounts are removed, and so are descriptions that contain one.
- Areas are simplified by 0.0004°. An area that the edge of the extract cuts is closed along that edge and marked `partial`, and so is one of which more than 1% lies more than 0.012° outside the region. Cut states and counties are left out, and so is a neighbour's park that reaches less than 0.015° into the region.
- Settlements, landforms, passes, peaks, stations and huts become a point with their names, for the search. Administrative boundary relations are not used as settlements, because they repeat the town's own point.

## 7. Manual alterations

None as of December 28, 2026. `bikekit-osm-alterations.geojson` lists any hand corrections to OpenStreetMap-derived records, keyed by record id. It is empty today. Mistakes in the map are best fixed in OpenStreetMap itself.

## 8. The added values as files

Every value from section 5 that stands in a ride or pass made from OpenStreetMap: [Switzerland](bikekit-additions-switzerland.ndjson.gz) (19,592 values) and [Utah](bikekit-additions-utah.ndjson.gz) (60,975 values). The files are renewed when the data of the kit are renewed.

**What is not in the files:** the final answer (`status`) and its length in metres (`metres`) for bicycles and each e-bike class. They are calculated from the map and the official data together by the rules in sections 4 and 5. The files hold the reasons that come from an official source, so the calculation can be followed.

**Left out:** the names of 85 rows of the Utah trail data. Where a row notes private access, or its name is that of a ranch, farm, estate or property, the name could be that of a private person. It is left out unless the map has the same name, and the value says `nameLeftOut`. The source has the name under `sourceId`.

**Values that use two sources:** a few reasons name a second source in their text, for example a park rule beside a "yes" in the Utah trail data, or a federal record that contradicts it. `source` is the one whose statement decides.

Each file is gzip-compressed text with one JSON object per line. The first line names the region, the date of the map, the sources with their credit and license, and the number of values. Every other line is one value:

| Key | Meaning |
| --- | --- |
| `id` | the record made from OpenStreetMap |
| `field` | the field of the record |
| `value` | the value as it stands in the record |
| `source`, `sourceId` | the source, and its own id for the record the value came from; `null` where the build does not keep the id, for land units, surfaces, some directions and some answers that contradict each other |
| `licence` | the license of the source, which stays the license of the value |

**Credit and licenses**

- Utah trails and pathways: [Utah Geospatial Resource Center (UGRC) and Wasatch Front Regional Council (WFRC)](https://www.arcgis.com/home/item.html?id=3080c0a2859a4d23a279e17e17c703c8), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed by Grassy: matched to the map, shortened, and put into the words of the kit.
- SwitzerlandMobility networks: Federal Roads Office FEDRO / SwitzerlandMobility Foundation, "[Non-motorised transport - Mountainbikeland Schweiz](https://opendata.swiss/en/dataset/langsamverkehr-mountainbikeland-schweiz)" and "[Non-motorised transport - Veloland Schweiz](https://opendata.swiss/en/dataset/langsamverkehr-veloland-schweiz)", [open use, source must be named](https://opendata.swiss/en/terms-of-use). Changed in the same way.
- PAD-US: U.S. Geological Survey (USGS) Gap Analysis Project (GAP), Protected Areas Database of the United States (PAD-US) 4.1, https://doi.org/10.5066/P96WBCHS. US public domain.
- US Forest Service and Bureau of Land Management: US public domain.

The sources give their data as it is, without warranty.

## What is not included

These are kept in records or fields of their own and are marked with their source:

- heights, climbs and slope profiles, measured from government terrain models ([USGS 3DEP](https://www.usgs.gov/3d-elevation-program) and [swissALTI3D](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices)) along the lines of a part of the rides and passes. The line comes from the map, every height from the terrain model
- the official routes, stages and land units themselves
- weather, closures and alerts
