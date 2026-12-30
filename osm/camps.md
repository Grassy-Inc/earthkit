# How Grassy derives places to camp from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds CampKit's OpenStreetMap-derived campgrounds, huts, pitches, water points and parks. It sets out the method of the alterations to the OpenStreetMap database, and it comes with a file of the manual alterations ([`campkit-osm-alterations.geojson`](campkit-osm-alterations.geojson)). Both are free to download, and this folder is the copy Grassy keeps up to date.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** the [Geofabrik](https://download.geofabrik.de/) extracts of California and New Zealand with the OpenStreetMap timestamp 2026-12-27T21:21:36Z. Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a record made from the map has an id of `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number, and the date of its last edit. One object gives one record.

## 1. Selection and kinds

| Tags | Kind |
| --- | --- |
| `camp_site=camp_pitch` or `tourism=camp_pitch` | pitch |
| `tourism=caravan_site` | stop for motorhomes |
| `tourism=camp_site` with `backcountry=yes` | backcountry site |
| `tourism=camp_site` with `group_only=yes` | group site |
| other `tourism=camp_site` | campground |
| `tourism=alpine_hut` or `wilderness_hut` | hut |
| `amenity=shelter` with `shelter_type=basic_hut` or `lean_to` | shelter |
| `amenity=sanitary_dump_station` | dump station |
| `amenity=water_point` or `drinking_water` | water point |

The first row that fits counts. Left out are:

- objects with `disused=yes`, `abandoned=yes` or `demolished=yes`
- informal camping spots: `informal=yes`, `camp_type=wildcamp`, `wild_camp` or `informal`, and `impromptu=yes` without a name
- huts whose name is only that of a building of a camp ("kitchen", "office", "showers" and similar)
- in California, objects outside the state's outline plus 0.003°
- places that a land agency's own register marks as not for public maps or as administrative: a place within 600 m with the same name, or with a name that only has more or fewer words, is left out, whoever mapped it. So are the pitches and water points inside its outline, and the pitches within 300 m that are in no other campground. These are 15 records in California and none in New Zealand

**Areas and places for the search:** administrative areas of level 4 and 6, named national parks, protected areas and nature reserves; peaks, volcanoes, saddles, passes, lakes (`water=lake`, `reservoir`, `lagoon` or no `water` tag) and huts; named settlements and landforms.

## 2. Shape and position

An object mapped as an area becomes a point inside it and keeps its outline, simplified by 0.00002° (parks 0.0005°). An area that the edge of the extract cuts is marked `partial`, and nothing is closed by guessing. A pitch belongs to the smallest campground outline that contains it. Each record lists the parks, counties and states that contain it.

## 3. Facts taken from the tags

A fact is given only when a tag states it, together with the tag. A missing tag never becomes a "no".

- **Water:** `drinking_water=yes`, `tap`, `designated` or `treated` is potable; `untreated`, `boil`, `filter`, `treat` or `not_treated` means treat first; `no` is none. `amenity=drinking_water` is potable unless the tap is tagged as broken, closed, gone, contaminated or seasonal.
- **Yes or no:** tents, motorhomes, toilets, showers, power, dump station, dogs, fire ring, open fire, picnic table, food locker, groups only, internet, backcountry, permit.
- **Numbers:** pitches or beds from `capacity*` and `beds`; the longest vehicle, with feet converted to metres (2 to 40 m); elevation (-500 to 9,000 m).
- **Fee, reservation, season, longest stay, access**, as tagged. Season texts are also turned into dates where they can be read. The words are read as these dates, turned round by half a year in New Zealand:

  | Word | Open from | Certain only |
  | --- | --- | --- |
  | summer | May 1 to October 31 | June 15 to August 31 |
  | winter | November 1 to April 30 | December to February |
  | summer and autumn | May 1 to November 30 | |
  | spring to autumn | March 1 to November 30 | |

  Where only months are given, the first and last days are marked as uncertain.
- **Links and contact:** operator, website and phone number of the place, as tagged.
- **Names:** `name`, with every other name tag as a further name.

## 4. Limits

Everything in the tags that can stand in the way of a night is listed as a limit:

- access values other than `yes`, `permissive`, `customers`, `designated` or `public`
- closed, disused, removed or ruined; out of order; planned or under construction
- opening hours, conditions and seasons. Hours of the day alone do not say whether one can stay the night, and the record says so
- states written into a name ("closed", "removed")
- every tag that is not on a list of tags known to say nothing about a stay. It is reported as not understood
- sentences in `description`, `note` and similar tags that speak of a closure, a ban, a permit or a season: at most three for each tag, and only the sentence that does

**Remarks of mappers.** Phone numbers and e-mail addresses in such a sentence are replaced by "[number]" and "[address]", and names of people, where they are recognized, by "[name]". A remark about nesting animals or archaeological remains is replaced by a note that there is one. A short remark whose every word is understood is replaced by the same statement in Grassy's words. Any other remark is quoted. If a place has a text that was not read in full, the record says so.

## 5. Places that official lists have too

Official records are separate records with their own source and id. They are **linked** to a record from the map and never merged with it. Sources:

- California: [US Forest Service](https://data.fs.usda.gov/geodata/), [National Park Service](https://www.nps.gov/aboutus/disclaimer.htm), [Bureau of Land Management](https://gis.blm.gov/arcgis/rest/services/recreation/BLM_Natl_Recs_pts/MapServer) and [PAD-US 4.1](https://www.usgs.gov/programs/gap-analysis-project/science/pad-us-data-overview) of the US Geological Survey (all US public domain)
- New Zealand: [Department of Conservation](https://www.doc.govt.nz/) campsites and huts ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

**When two records are linked:**

- The names are the same once spelling differences are gone (one wrong letter in a word of at least five letters, a plural "s", and names of more than five letters written as one word or two, such as "Tenmile" and "Ten Mile"), general words ("campground", "hut", "site") are left out and abbreviations are written out. Words that tell neighbours apart (group, horse, upper, north, a number) must be there on both sides or on neither.
- The kinds can be the same: a hut is never linked to a campground.
- They lie within 300 m, measured to the mapped outline if there is one, or within 100 m when one name only has more words than the other. In that case no other record of the source within 600 m may carry the shorter name or the additional word.
- Each is the best match of the other, and no second candidate fits as well. A second one is ignored when the first is within 50 m and the second at least 100 m farther away. Two entries of one source with the same name within 100 m count as one.

**What is not certain is only pointed out:**

- `maybeSameAs`: the same name farther away (up to 1,500 m, huts 1,000 m), or within 150 m where one has no name or the names agree in part.
- `near`: for a place without a link, at most four official records within 300 m, or with the same name within 1,500 m (huts 1,000 m). Clear neighbours are not listed.

**What the link changes in a record from the map:**

- Where an official record gives a season, it replaces the season limit read from the map.
- A mapper's remark that a place is closed is changed to "the sources contradict each other", with both statements and dates, when a newer official record gives a season and does not close the place (one case in California).
- Near an official place, a record from the map that is not linked refers to it, so that a closure there is not missed.
- Seven records in Yosemite National Park carry what the park's lodging page says about them, marked with that source.

**Parks.** Where the edge of the region cuts a park's outline, a second record with the outline of PAD-US is added beside the one from the map. The two are found by the words of their names. A protected area whose mapped name is that of a former private owner is shown under the name of its manager instead, and is left out of the name search.

## 6. Manual alterations

[`campkit-osm-alterations.geojson`](campkit-osm-alterations.geojson) lists 23 decisions made by hand on December 28, 2026, for pairs that the rules above leave open: 22 pairs are the same place and are linked, and one pair is not the same place. Each entry names the OpenStreetMap object, the official record and the reason. No tag, name or position from the map was changed by hand. Mistakes in the map are best fixed in OpenStreetMap itself.

## 7. The added values as files

Every value from section 5 that stands in a record made from OpenStreetMap: [California](campkit-additions-california.ndjson.gz) (3,448 values) and [New Zealand](campkit-additions-new-zealand.ndjson.gz) (2,620 values). They are the links to official records with their distance, the official records nearby, the seasons and statements of an agency, and the park areas and outlines of PAD-US. In New Zealand they are links and distances only. The files are renewed when the data of the kit are renewed.

Each file is gzip-compressed text with one JSON object per line. The first line names the region, the date of the map, the sources with their credit and license, and the number of values. Every other line is one value:

| Key | Meaning |
| --- | --- |
| `id` | the record made from OpenStreetMap |
| `field` | the field of the record |
| `value` | the value as it stands in the record |
| `source`, `sourceId` | the source, and its own id for the record the value came from; `null` where the build does not keep the id, mostly for park areas |
| `licence` | the license of the source, which stays the license of the value |

The files were searched by a rule for names of private people, such as a name behind "contact", "host" or "caretaker". None was found.

**Credit and licenses**

- New Zealand: Department of Conservation Te Papa Atawhai, Crown copyright, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Acquired on December 28, 2026; the data may have changed since. Changed by Grassy: only ids and distances are used, joined to the map. The list of decisions made by hand also has three official names.
- California: US Forest Service, National Park Service and Bureau of Land Management, US public domain.
- PAD-US: U.S. Geological Survey (USGS) Gap Analysis Project (GAP), Protected Areas Database of the United States (PAD-US) 4.1, https://doi.org/10.5066/P96WBCHS. US public domain.

The sources give their data as it is, without warranty.

## What is not included

These have their own source and are not derived from OpenStreetMap:

- the official records themselves, land ownership, military and tribal land, and forest roads
- slope, horizon and view, computed from terrain models
- weather, fire, closures, alerts and booking information
