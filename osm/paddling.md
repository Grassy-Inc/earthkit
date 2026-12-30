# How Grassy derives paddling waters from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds PaddleKit's OpenStreetMap-derived rivers, lakes, obstacles, access points, portages and whitewater runs. It sets out the method of the alterations to the OpenStreetMap database, and it comes with a file of the manual alterations ([`paddlekit-osm-alterations.geojson`](paddlekit-osm-alterations.geojson)). Both are free to download, and this folder is the copy Grassy keeps up to date.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of North Carolina and Rhône-Alpes with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a record made from the map is identified by `n` (node), `w` (way) or `r` (relation) and the number of the object, mostly with `osm-` in front. A water joined from several objects takes the lowest relation id, or the lowest way id when it has no relation, and lists its relations or up to 40 of its ways.

## 1. Selection

From each extract:

- **Flowing water:** ways with `waterway=river`, `stream`, `canal`, `ditch`, `drain` or `tidal_channel`, and `type=waterway` relations. Ways with `waterway=link`, `flowline`, `artificial`, `connector` or `pressurised` only connect other lines, unless they have a name.
- **Standing water:** `natural=water`, `landuse=reservoir`, `waterway=riverbank` and `natural=bay`. Left out are basins without a name, swimming pools, fountains, golf course water, waste water, tanks, fish farms, locks, moats, salt pools and fish passes, and unnamed waters smaller than 400 m². Areas tagged as the surface of a river, stream, canal, ditch or drain are river banks: they are used to measure distances and are not a water of their own.
- **Obstacles:** dams, weirs, waterfalls, rapids, locks and lock gates, sluice and flood gates, check dams, debris screens, floating booms, beaver dams, low bridges, fences and other barriers across the water, fords, overground pipelines, levees, groynes, breakwaters, no-entry signs and areas, and mapped hazards. Structures that are tagged as removed, abandoned, disused, in ruins or under construction are kept with that state. Hazard signs for road traffic are left out. A `waterway` value on a point that is not known to be harmless is kept as a "hazard" with its value.
- **Access and services:** put-ins and take-outs (`canoe`, `kayak` and `whitewater` tags), slipways, canoe passes, other boat access, paddling clubs and sites, marinas, boat rental, toilets, camp sites, car parks (not underground, multi-storey or rooftop) and beaches.
- **Portages:** ways with `portage` (not `no`), `whitewater=portage_way`, or `canoe=portage` or `portage_way`.
- **Water trails:** `type=route` relations with `route=canoe`, `kayak` or `raft`.
- **Parks:** named national parks, protected areas, nature reserves, and `leisure=park` with a name such as "state park" or "regional park".
- **Coastline**, and named **settlements** (city, town, village, hamlet, suburb).

Only tags about the water, boats, access, whitewater, hazards, names and identifiers are read.

## 2. Rivers and streams

Ways are joined into one river when:

- they are members of the same `type=waterway` relation (members with roles such as tributary, spring, source, mouth or riverbank are not used), or
- they have the same name and meet, are connected downstream by unnamed ways of less than 30 km, enter and leave the same lake (their ends lie within about 15 m of it), or leave a gap of at most 100 m.

A tunnel, pipe or culvert of 100 m or more never joins two waters by itself. Inside a named river, a missing piece is closed over unnamed ways of less than 10 km, or by following one way of at most 3 km that is drawn upstream.

Names are compared without accents, upper case and punctuation. Two spellings on ways that meet count as one name when exactly one word differs by one letter (two letters in a word of eight or more), the word has at least six letters, its length differs by at most two, and the difference is neither the first letter nor a digit. Unnamed ways of one kind that continue each other form one unnamed water. Unnamed ditches and drains are left out.

Then:

- **Main line:** the longest way downstream through the joined ways and the unnamed ways that connect them. Its length includes those connecting ways. Side arms count 0.6 times their length, and pipes and tunnels 0.05 times, so that the open main channel is preferred. Gaps in the line of at most 3 km are bridged and their length is recorded.
- **Side arms and separate pieces** of at least 300 m that reach more than 300 m away from the main line become a water of their own. A side arm is linked to its river as a branch.
- **Kind:** the kind that covers the greatest length. A stream counts as a river when more than 30% of it is mapped as one, or when it is longer than 15 km and its name ends in "River" (or the German or French word). A tidal channel counts as a stream.
- **Name:** that of the relation, else the name that covers the greatest length. Other names that cover more than 5% are kept as names of a part.
- **Kilometres** run from the source to the mouth, in the direction in which the ways are drawn. The direction is marked as unclear when the main line is less than 75% of all lines of the water, or when they form a loop.

## 3. Lakes, bays and the network

- Areas with the same name within about 30 m of each other are one water. Where their access tags differ, the stricter one is kept.
- A lake that the edge of the extract cuts keeps what its remaining outline still encloses. If that is nothing, the longest piece of the outline is closed with a straight line. Such a lake is marked as incomplete.
- Unnamed water larger than 0.2 km² that touches the coast is an estuary.
- **Links:** which water flows into which lake, river or the sea, and at what kilometre, from shared points; the mouth may be reached over unnamed ways of less than 30 km. When waters would flow in a circle, the largest of them gets no outflow.
- **Distances for links:** a line belongs to a lake when it touches it within 4 m, ends within 12 m of it, or runs through it for more than 25 m. A mouth within 150 m of the coast is a mouth into the sea. An estuary touches the coast within 0.0005°. A river leaves the region when its end lies outside or within 0.004° of the border and it has a name or is longer than 5 km.
- **Wide rivers:** a river bank is given to a river only when that river's line in it is more than twice as long as the next one's.
- **Geometry:** main lines are simplified by about 0.000015°, other shapes by 0.00003°.

## 4. Values along a river

- **Stretches:** access, boat, canoe, permit, one-way, whitewater, gauge, hazard, tunnel, tidal and intermittent tags are given from kilometre to kilometre, for the stretch that has them. They are never carried over to the whole river. Equal values less than 50 m apart are joined.
- **Whitewater runs** (`osm-run-w…`): neighbouring stretches with the same `whitewater:section_grade` and `whitewater:section_name`. The grade is given as mapped.
- **Obstacles** are tied to a river with the kilometre and the distance: "on" the main line within 15 m, "arm" within 15 m of a side arm, "near" up to 250 m. An obstacle that touches another water has to be within 5 m instead of 15 m. "Near" is given only for waters with a name or of at least 5 km, and for lakes with a name or of at least one hectare. Fences, pipes, fords and low bridges count only when they are within 2 m of the line, and not where the river runs in a pipe; without a river they are left out, like levees, groynes and breakwaters. Other obstacles are kept even when no river is near. Heights in feet are converted to metres.
- **Access points and services** are tied to at most three waters within 60 to 800 m, depending on their kind. Toilets, camp sites and car parks are kept only at a named water or a lake of at least one hectare; the others need a water in reach, except access points and paddling sites, which are always kept.
- **Portages:** ways that touch are one portage. It is tied to waters whose line lies within 150 m of one of its ends and that have a name or are at least 5 km long, or are a lake with a name or of at least one hectare. If any of its ways is private or closed, the whole portage is.
- **Rank:** a number from 0 to 100 for the order of search results: 30 for a name, 9 × log10(1 + length in km) or 9 × log10(1 + 100 × area in km²), and for named waters 14 for a Wikidata link, 6 for a Wikipedia link and up to 14 for access points. Taken off are 12 for canals, ditches and drains, 8 for intermittent and 10 for private waters. An unnamed water gets at most 25.

Tags with phone numbers, fax numbers, e-mail addresses and messenger accounts are removed from obstacles, access points and services, and so are descriptions and notes that contain one.

## 5. Official dam registers added to obstacles

Two registers are joined with the mapped obstacles:

- North Carolina: the [National Inventory of Dams](https://nid.sec.usace.army.mil/), US Army Corps of Engineers (US public domain)
- Rhône-Alpes: the [Référentiel des Obstacles à l'Écoulement](https://www.sandre.eaufrance.fr/) (ROE), Sandre and Office français de la biodiversité (Licence Ouverte 2.0)

Entries inside the region's outline plus 0.01° are used, and those within 1,500 m of a river line that runs on beyond it. ROE entries with the state "gelé" (frozen) are not used. An entry is joined with a mapped dam, weir, sluice gate, check dam, lock gate or other structure of that kind, never with a waterfall. Register entries that are a levee, a groyne or the grid of a fish farm are not joined with a mapped structure. The others are, when they are close enough:

| | same name | same river | neither |
| --- | --- | --- | --- |
| National Inventory of Dams | 500 m | 250 m | 100 m |
| ROE | 120 m | 80 m | 30 m |

Names count as the same also when one contains the other. A crossing in a register has to be within 25 m. A structure with the same name comes before a nearer one. Each entry is joined with at most one structure and each structure with at most one entry, the nearest. The mapped obstacle then:

- lists the register entry as a second source, with its id and license
- takes the register's name and height **only where the map has none**
- is tied to the river that the register names, if it was not yet tied to it. That river is looked for within 1,500 m, and the tie is made only within 300 m

The tags of the map stay unchanged beside it. A register entry without a mapped counterpart is a separate record (`nid-…`, `roe-…`) and is not derived from OpenStreetMap. Of the owner, only the kind is taken over from the National Inventory of Dams (for example federal or private), not the name.

## 6. Manual alterations

None as of December 28, 2026. `paddlekit-osm-alterations.geojson` lists any hand corrections to OpenStreetMap-derived records, keyed by record id. It is empty today. Mistakes in the map are best fixed in OpenStreetMap itself.

## 7. The added values as files

Every value from section 5 that stands in an obstacle made from OpenStreetMap: [North Carolina](paddlekit-additions-north-carolina.ndjson.gz) (3,286 values) and [Rhône-Alpes](paddlekit-additions-rhone-alpes.ndjson.gz) (1,899 values). The files are renewed when the data of the kit are renewed.

Each file is gzip-compressed text with one JSON object per line. The first line names the region, the date of the map, the sources with their credit and license, and the number of values. Every other line is one value:

| Key | Meaning |
| --- | --- |
| `id` | the record made from OpenStreetMap |
| `field` | the field of the record |
| `value` | the value as it stands in the record |
| `source`, `sourceId` | the source, and its own id for the record the value came from |
| `licence` | the license of the source, which stays the license of the value |

**Names that are left out.** A dam in a register can carry the name of a private person. Its record, height and id are in the files, but a name is left out by these rules:

- **North Carolina:** the register's name, where the owner is private or not listed: 1,078 of 1,414 dams (1,010 private, 68 not listed). Names stay for federal, state, local government and public utility owners.
- **Rhône-Alpes:** ROE does not give the kind of owner. The register's name is left out unless every word of it is either a common word for such works ("seuil", "barrage", "moulin") or part of the name of a settlement or water on the map within 3 km: 368 of 807 dams. A family name that is also the name of a place nearby cannot be told apart by this rule.
- **Everywhere:** other and former names.

Such a value says `nameLeftOut`. The registers have the names under `sourceId`.

**Credit and licenses**

- National Inventory of Dams: US Army Corps of Engineers, US public domain.
- Référentiel des Obstacles à l'Écoulement (ROE): [Sandre](https://www.sandre.eaufrance.fr/) and Office français de la biodiversité, read on December 28, 2026, [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/). Changed by Grassy: matched to the map and shortened.

## What is not included

These are records of their own with their own source and id. They are placed on the rivers above by distance and name, and are not merged with a record from the map:

- access areas of the [North Carolina Wildlife Resources Commission](https://www.ncwildlife.org/boating/boating-access-areas), recreation sites of the [US Forest Service](https://data.fs.usda.gov/geodata/edw/), and [Data ES](https://equipements.sports.gouv.fr/) of the French ministry for sports
- [National Wild and Scenic Rivers](https://catalog.data.gov/dataset/national-wild-and-scenic-rivers-feature-layer)
- river gauges of the US Geological Survey and Hub'Eau, and their measurements
- weather, warnings and alerts
