# How Earth Kit's data is made from OpenStreetMap

Earth Kit serves trails, places, ski areas, runs, lifts and golf holes that are derived from OpenStreetMap. Under section 4.6(b) of the Open Database License 1.0 (ODbL), Grassy publishes here how each kit changes the OpenStreetMap database, with a file of the changes made by hand. All of it is free to download.

The pages on BikeKit, PaddleKit, CampKit and FishKit describe in the same way how the data of these kits is made. For BikeKit, PaddleKit and CampKit there is also a file for each region with the values that come from another source and stand in a record made from OpenStreetMap. Results that are calculated from both, such as the final answer whether a ride is open to bikes, are not in the files; the pages say how they are calculated. Names that can be those of private people are left out, and the pages say how many. The files are renewed when the data of a kit are renewed.

| Kit | Method | Changes made by hand | Values from other sources |
| --- | --- | --- | --- |
| TrailKit (hiking trails) | [trails.md](trails.md) | [trailkit-osm-alterations.geojson](trailkit-osm-alterations.geojson) (none so far) | see the page |
| SkiKit (ski areas) | [Grassy-Inc/skikit-osm](https://github.com/Grassy-Inc/skikit-osm) | [skikit-osm-alterations.geojson](https://github.com/Grassy-Inc/skikit-osm/blob/main/skikit-osm-alterations.geojson) | see the repository |
| GolfKit (golf courses) | [Grassy-Inc/golfkit/osm](https://github.com/Grassy-Inc/golfkit/tree/main/osm) | [grassy-osm-alterations.geojson](https://github.com/Grassy-Inc/golfkit/blob/main/osm/grassy-osm-alterations.geojson) | see the repository |
| BikeKit (bike rides and passes) | [rides.md](rides.md) | [bikekit-osm-alterations.geojson](bikekit-osm-alterations.geojson) (none so far) | [Switzerland](bikekit-additions-switzerland.ndjson.gz), [Utah](bikekit-additions-utah.ndjson.gz) |
| PaddleKit (paddling waters) | [paddling.md](paddling.md) | [paddlekit-osm-alterations.geojson](paddlekit-osm-alterations.geojson) (none so far) | [North Carolina](paddlekit-additions-north-carolina.ndjson.gz), [Rhône-Alpes](paddlekit-additions-rhone-alpes.ndjson.gz) |
| CampKit (places to camp) | [camps.md](camps.md) | [campkit-osm-alterations.geojson](campkit-osm-alterations.geojson) | [California](campkit-additions-california.ndjson.gz), [New Zealand](campkit-additions-new-zealand.ndjson.gz) |
| FishKit (fishing waters) | [fishing-waters.md](fishing-waters.md) | [fishkit-osm-alterations.geojson](fishkit-osm-alterations.geojson) (none so far) | none in these records, see the page |

- **Source:** OpenStreetMap. © OpenStreetMap contributors, available under the ODbL 1.0: https://www.openstreetmap.org/copyright
- **License of the results:** ODbL 1.0, with the attribution "© OpenStreetMap contributors". Values from other sources keep the license of their source, and some of them need a credit of their own: Creative Commons BY 4.0 for the Utah trail data and for New Zealand's Department of Conservation, open use with the source named for the Swiss route networks, and Licence Ouverte 2.0 for the French register of obstacles. The pages and the first line of each file have the credits.
- **License of the pages in this folder:** ODbL 1.0 (not the MIT license of the rest of this repository). The files with values from other sources are not under one license: every value names its own.

Questions: developers@grassy.golf
