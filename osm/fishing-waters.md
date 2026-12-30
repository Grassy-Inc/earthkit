# How Grassy derives fishing waters from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds FishKit's OpenStreetMap-derived rivers, lakes and access points. It sets out the method of the alterations to the OpenStreetMap database, and it comes with a file of the manual alterations ([`fishkit-osm-alterations.geojson`](fishkit-osm-alterations.geojson)). Both are free to download, and this folder is the copy Grassy keeps up to date.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of Colorado, New Hampshire and Vermont with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a record made from the map is identified by `n` (node), `w` (way) or `r` (relation) and the number of the object, mostly with `osm-` in front. A water joined from several objects takes the lowest relation id, or the lowest way id when it has no relation. Where two waters would get the same id, the second one ends in `-a`.

## 1. Selection

From each extract:

- **Flowing water:** ways with `waterway=river`, `stream`, `canal`, `ditch`, `drain` or `tidal_channel`, and `type=waterway` relations. Ways with `waterway=link`, `flowline`, `artificial`, `connector` or `pressurised` only connect other lines, unless they have a name.
- **Standing water:** `natural=water`, `landuse=reservoir`, `waterway=riverbank` and `natural=bay`. Left out are basins without a name, swimming pools, fountains, golf course water, waste water, tanks, fish farm ponds, locks, moats, salt pools and fish passes, and unnamed waters smaller than 400 m². Areas tagged as the surface of a river, stream, canal, ditch or drain are river banks: they are used to measure distances and are not a water of their own.
- **Places:** slipways, piers, fishing spots, canoe access, dams, weirs, waterfalls, rapids, fish passes, fish hatcheries, tackle shops, marinas, boat rental, beaches, toilets, camp sites, car parks (not underground, multi-storey or rooftop), and other objects with a `fishing` tag.
- **Coastline**, and named **settlements** (city, town, village, hamlet, suburb).

Only tags about the water, fishing, boats, access, names and identifiers are read. The text of notes, descriptions and comments is not kept, except `note:fishing`. What is kept is the id of the object that has such a text, so that a reader can look it up on the map. A few texts that say nothing about a visit ("simplified", "intermittent") are ignored.

## 2. Rivers and streams

Ways are joined into one river when:

- they are members of the same `type=waterway` relation (members with roles such as tributary, spring, source, mouth or riverbank are not used), or
- they have the same name and meet, are connected downstream by unnamed ways of less than 30 km, enter and leave the same lake (their ends lie within about 15 m of it), or leave a gap of at most 100 m.

Names are compared without accents, upper case and punctuation. Unnamed ways of one kind that continue each other form one unnamed water. Unnamed ditches and drains are left out.

Then:

- **Main line:** the longest way downstream through the joined ways and the unnamed ways that connect them, where side arms count 0.6 times their length. Its length includes those connecting ways. Gaps in the line of at most 3 km are bridged.
- **Kind:** the kind that covers the greatest length. A stream counts as a river when more than 30% of it is mapped as one, or when it is longer than 15 km and its name ends in "River" (or the German or French word). A tidal channel counts as a stream.
- **Name:** that of the relation, else the name that covers the greatest length. Other names that cover more than 5% are kept as names of a part.
- **Kilometres** run from the source to the mouth, in the direction in which the ways are drawn. The direction is marked as not certain when the main line is less than 75% of all lines of the water, or when they form a loop or circle.

## 3. Lakes, bays and the network

- Areas with the same name within about 30 m of each other are one water. Where their access or fishing tags differ, the stricter one is kept.
- A lake that the edge of the extract cuts keeps what its remaining outline still encloses. If that is nothing, the longest piece of the outline is closed with a straight line. Such a lake is marked as incomplete.
- Unnamed water larger than 0.2 km² that touches the coast is an estuary. The sea along a region is one water named "Coast of" and the region; that name is Grassy's.
- **Links:** which water flows into which lake, river or the sea, from shared points; the mouth may be reached over unnamed ways of less than 30 km. When waters would flow in a circle, they get no mouth.
- **Distances for links:** a line belongs to a lake when it touches it within 4 m, ends within 12 m of it, or runs through it for more than 25 m. A mouth within 150 m of the coast is a mouth into the sea. An estuary touches the coast within 0.0005°. A river leaves the region when its end lies outside or within 0.004° of the border and it has a name or is longer than 5 km.
- **Wide rivers:** a river bank is given to a river only when that river's line in it is more than twice as long as the next one's.
- **Geometry:** lines and shapes are simplified by 0.00003°. The kilometres are those of the line before it was simplified.

## 4. Values and places

- **Stretches:** access, fishing, boat, canoe, swimming, permit and opening-hours tags on a part of a river are given from kilometre to kilometre and never carried over to the whole river. Equal values less than 50 m apart are joined. A part more than 500 m from the main line is given without kilometres.
- **Places** are tied to at most three waters within a distance that depends on their kind. In the order of these waters, a small water without a name counts as 60 m farther away:

| Kind | Within |
| --- | --- |
| pier, weir, waterfall, rapids | 40 m |
| beach | 50 m |
| dam | 80 m |
| fishing spot, canoe access, other object with a `fishing` tag | 100 m |
| slipway | 120 m |
| fish pass | 150 m |
| marina, boat rental | 200 m |
| car park | 250 m |
| toilets, hatchery | 500 m |
| camp site | 800 m |

  A place without a water in reach is left out, except tackle shops and hatcheries. Toilets, camp sites and car parks are kept only at a named water or a lake of at least one hectare.
- **Rank:** a number from 0 to 100 for the order of search results: 30 for a name, 9 × log10(1 + length in km) or 9 × log10(1 + 100 × area in km²), and for named waters 14 for a Wikidata link, 6 for a Wikipedia link and up to 14 for access points. Taken off are 12 for canals, ditches and drains, 8 for intermittent and 10 for private waters. An unnamed water gets at most 25.
- **Contact details:** fax numbers, e-mail addresses and messenger accounts are removed from places, and so are descriptions and notes that contain one or a phone number. The number in the `phone` tag of a place, such as a tackle shop, is kept.

## 5. Manual alterations

None as of December 28, 2026. `fishkit-osm-alterations.geojson` lists any hand corrections to OpenStreetMap-derived records, keyed by record id. It is empty today. Mistakes in the map are best fixed in OpenStreetMap itself.

## What is not included

Data from other sources is kept in records of their own, with source, id and license. It is linked to the waters above by official water ids, name, shape and distance. It does not change a name, line or tag from the map:

- fish records from the [US Geological Survey's Nonindigenous Aquatic Species database](https://nas.er.usgs.gov/) and from [GBIF](https://www.gbif.org/) (only records under CC0 or CC BY)
- Vermont: access areas, lake depths and links to special fishing rules of the [Agency of Natural Resources](https://anr.vermont.gov/)
- river gauges of the US Geological Survey and their measurements
- weather and alerts
