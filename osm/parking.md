# How Grassy derives car parks and city borders from OpenStreetMap

Under section 4.6(b) of the Open Database License 1.0 (ODbL), this document describes how Grassy builds ParkingKit's OpenStreetMap-derived car parks, city borders and place names. It sets out the method of the alterations to the OpenStreetMap database.

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **Snapshot:** read through the Overpass server of [private.coffee](https://overpass.private.coffee/), with map data of December 29, 2026. The oldest parts are of 05:09:36Z (New York), 05:30:49Z (Washington DC), 05:32:49Z (San Francisco) and 05:42:08Z (the Dutch cities). Older states of the map can be rebuilt from the full-history planet at https://planet.openstreetmap.org/.
- **License of the result:** ODbL 1.0.
- **Provenance:** a car park has an id of `osm-` plus `n` (node), `w` (way) or `r` (relation) and the number, and the date of the map. Borders come from the relations in the table below. The place names carry no id.

## 1. Selection

These boxes are read (west, south, east, north), in tiles of 0.1°:

| City | Box | Border |
| --- | --- | --- |
| New York | -74.26, 40.49, -73.69, 40.92 | [relation 175905](https://www.openstreetmap.org/relation/175905) |
| Washington DC | -77.12, 38.79, -76.90, 39.00 | [relation 162069](https://www.openstreetmap.org/relation/162069) |
| San Francisco | -122.52, 37.70, -122.35, 37.84 | [relation 111968](https://www.openstreetmap.org/relation/111968) |
| Rotterdam | 4.38, 51.86, 4.60, 51.99 | [relation 324431](https://www.openstreetmap.org/relation/324431) |
| The Hague | 4.18, 52.01, 4.43, 52.14 | [relation 192736](https://www.openstreetmap.org/relation/192736) |
| Utrecht | 4.97, 52.02, 5.20, 52.15 | [relation 1433619](https://www.openstreetmap.org/relation/1433619) |

- **Car parks:** `amenity=parking`. A way or relation becomes a point, the center of its bounding box. Left out are:
  - parking along a street: `parking` = `street_side`, `lane`, `on_kerb`, `half_on_kerb` or `shoulder` (26,668 objects)
  - those with `access` or `motor_vehicle` = `private`, `no`, `residents`, `employees`, `staff`, `permit`, `delivery`, `military`, `agricultural`, `forestry`, `emergency` or `official` (6,568 objects)
- **Entrances:** nodes with `amenity=parking_entrance`.
- **Names for the search:** named nodes with `place` = `suburb`, `quarter`, `neighbourhood`, `borough`, `city`, `town`, `village` or `square`; named objects with `railway=station`; and named objects with a Wikidata link and `tourism` = `museum`, `attraction` or `zoo`. Only those inside a city's border are kept, with name, kind, city and position.
- **Borders:** the outer and inner ways of the relations above, not simplified.

| | New York | Washington DC | San Francisco | Dutch cities |
| --- | --- | --- | --- | --- |
| Car parks | 10,985 | 5,712 | 1,074 | 4,702 |
| of these outside the border | 6,773 | 2,367 | 67 | 2,282 |
| Names | 1,054 | 256 | 223 | 493 |

Descriptions, notes, contact details, operators and owners are not read.

## 2. Car parks

A value is given only when a tag states it. A missing tag never becomes a "no".

- **City:** the border decides. A car park in the box but outside the border has no city; its record names the city that the box belongs to as near (`near`).
- **Kind, access, hours and longest stay** are the words of the tags. Hours are not interpreted.
- **Fee:** `yes` or `no` from `fee`. The text of `charge`, or else any other text in `fee`, is given word for word.
- **Capacity:** whole numbers from 1 to 20,000. 999 and 9999 count as not known.
- **Places for disabled drivers and for charging:** `no` and `0` mean that there are none, any other value that there are some. For disabled drivers the number is given too.
- **Height:** `maxheight` and `maxheight:physical` in meters. Feet and inches are converted, all is rounded down to the centimeter, and the lower of the two counts. Only 1.4 to 6 m is believed. When a value cannot be read, the text of `maxheight` is given word for word.
- **Covered:** from `covered`, or from the kind (multi-storey, underground, garage, carport, shed: yes; surface: no).
- **Park and ride:** from `park_ride`.
- **Entrances:** an entrance within 60 m of the point of exactly one car park belongs to it. When several are that near, its place is given to none, but its height counts for all of them. The lowest height of the entrances is a value of its own (`entranceHeightM`).

These are statements of mappers. They do not say that anybody may park there, and signs on the spot were not read. Few car parks have a height: 63 of 22,473, and 85 have one from an entrance.

## 3. Values from other sources and manual alterations

**None.** Every value in a record made from the map comes from the map, so there is no file of added values. No tag, name or position was changed by hand. Mistakes in the map are best fixed in OpenStreetMap itself.

## What is not included

Data of other sources is kept in records of their own, with source and id, and changes no name, place or value from the map. The same car park can therefore appear twice:

- parking rules, prices and streets from the open data of [New York](https://opendata.cityofnewyork.us/), [Washington DC](https://opendata.dc.gov/) and [San Francisco](https://datasf.org/opendata/)
- parking areas, rules, fares and car parks of the Dutch national parking register, [RDW open data](https://opendata.rdw.nl/)
- car parks from [MobiData BW](https://mobidata-bw.de/), the mobility data platform of Baden-Württemberg, with live numbers of free spaces where a source gives them

Whether a point lies in a city is worked out from the map's border when a question comes in.
