# How Grassy derives place names and park outlines for hunters from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds HuntKit's OpenStreetMap-derived places and outlines. It sets out the method of the alterations to the OpenStreetMap database.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of Michigan and New Zealand with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a place has the id of its object, `n` (node), `w` (way) or `r` (relation) and the number. An outline has the same id after `osm-`.

The map is used to find a place by its name and to know its outline. Whether hunting is allowed is not read from it: no tag on access or hunting is kept, and an outline of a park or reserve does not say that its land is open.

## 1. Selection

Only objects with a name:

- **Settlements and landforms,** as nodes or ways: `place` = `city`, `town`, `village`, `hamlet`, `suburb`, `locality` or `island`; `natural` = `valley`, `mountain_range`, `ridge`, `arete` (as ridge), `gorge` or `canyon` (as valley).
- **Peaks, passes, lakes, huts:** `natural` = `peak`, `volcano` or `saddle`; `mountain_pass=yes`; `natural=water` with `water` = `lake`, `reservoir` or `lagoon`, or without `water`; `tourism` = `alpine_hut` or `wilderness_hut`. A lake mapped as a relation without `water` counts only if its name has a word for a lake. The others are nodes or ways.
- **Areas:** relations with `boundary=administrative` and `admin_level` 4 or 6; closed ways and relations with `boundary` = `national_park` or `protected_area`, or `leisure=nature_reserve`; islands mapped as a relation, below 10,000 km².

| | Michigan | New Zealand |
| --- | --- | --- |
| Places (every area is one too) | 12,554 | 24,159 |
| Outlines | 1,230 | 5,065 |
| of these parks and reserves | 1,093 | 4,396 |

## 2. Alterations

- **Names:** the value of `name`, else `name:en`, else `int_name`. For the search, all spellings in `name`, `alt_name`, `loc_name`, `official_name`, `old_name`, `short_name`, `reg_name`, `nat_name` and `int_name` are kept with their languages. A value with semicolons is split, and spellings of more than 120 characters are dropped.
- **Names that may be those of private people:** localities whose name ends in "Farm" or "Farms", and parks, reserves and huts whose name looks like that of a family or a person, are left out with the whole object: 624 in Michigan and 120 in New Zealand. The rule works by lists of words. In Michigan a name with two or more words that are on no list is left out too; in New Zealand the rule is looser, because it would hit Māori place names. Names with an official term such as "State Park" or "National Forest" stay. Other names of a park or hut that look like a person's are dropped alone. The rule can miss a name, and it is not used for settlements, landforms, lakes, peaks, passes and islands.
- **Point:** a node as it is. A closed way or a relation gets a point inside it, an open way its middle.
- **Outlines** are joined from the outer ways and simplified by 0.0005° (up to about 55 m). Inner rings are not cut out.
- **Cut outlines:** a park that the edge of the extract cuts, or whose outline has a gap, is marked `partial` and is not closed by guessing (13 in Michigan, 5 in New Zealand). Only its closed pieces are drawn; two in each region have none. Administrative areas and islands that are cut are left out as an outline.
- **Facts:** population of settlements and elevation are read as numbers, and feet are converted to meters. What cannot be read is left out. The Wikidata id and, for an outline, the title of the protected area are kept as tagged. The area in km² is worked out from the outline.
- **Coordinates** of points are rounded to six decimals, bounding boxes to five.

Descriptions, notes, contact details and operators are not in the records.

## 3. Values from other sources and manual alterations

**None.** Every value in a record made from the map comes from the map or is worked out from it alone, so there is no file of added values. No tag, name or position was changed by hand. Mistakes in the map are best fixed in OpenStreetMap itself.

## What is not included

Data of other sources is kept in records of their own, with their source, and changes no name, place or outline from the map. The same park can therefore appear twice:

- [Michigan Department of Natural Resources](https://www.michigan.gov/dnr/managing-resources/laws/regulations): game management units, state parks, the Hunting Access Program and Commercial Forest
- [US Fish and Wildlife Service](https://www.fws.gov/hunting): hunt units of wildlife refuges, and flyways
- US Geological Survey: land managers from [PAD-US 4.1](https://doi.org/10.5066/P96WBCHS), and the [distribution of chronic wasting disease](https://doi.org/10.5066/P9HQKKFO)
- US Census Bureau: counties from [TIGERweb](https://tigerweb.geo.census.gov/)
- New Zealand's Department of Conservation: [recreational hunting areas](https://www.doc.govt.nz/parks-and-recreation/things-to-do/hunting/permits-and-licences/) and [pesticide summaries](https://www.doc.govt.nz/nature/pests-and-threats/pesticide-summaries/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Which of these records lie in a park is worked out from the map's outline when a question comes in. It is not stored.
