# GameDay | Streaming product operations

Which platforms account for the most stream attempts, and where should a product team investigate slow starts first?

This independent portfolio project uses **480 simulated stream attempts**. Each row represents one attempt. A fan could make multiple attempts. The data is fictional and has no affiliation with the NFL.

## Traffic by platform

| Platform | Attempts | Share of attempts |
| --- | ---: | ---: |
| Web | 240 | 50.00% |
| Mobile | 160 | 33.33% |
| Connected TV | 80 | 16.67% |
| **Total** | **480** | **100.00%** |

Web accounts for half of all attempts and has three times the volume of Connected TV. At the same miss rate, Web would therefore generate three times as many misses. To decide where to investigate, compare both the number of misses and the percentage of attempts that miss the target on each platform.

## Overall streaming performance

Of 480 simulated attempts, 424 (88.33%) started within 10 seconds. The remaining 56 (11.67%) missed that target. A missed target can include a delayed start. The dataset does not show whether playback eventually began.

## Reproduce the analysis in SQLite

1. Download the [simulated CSV](01-data/Practice_Stream_Starts.csv).
2. In DB Browser for SQLite, create a new database and cancel the prompt to define a table. Use **File → Import → Table from CSV file**.
3. Name the table `stream_starts`, use a comma separator and select the option to read column names from the first row.
4. Open **Execute SQL** and run each statement individually in the order below.

| Script | Check |
| --- | --- |
| [01 · Data validation](02-sql-analysis/01_Data_Validation.sql) | Count 480 attempts. |
| [02 · Data exploration](02-sql-analysis/02_Data_Exploration.sql) | Inspect five rows and list platforms, entry points and error categories. |
| [03 · Platform traffic](02-sql-analysis/03_Platform_Traffic.sql) | Reproduce the traffic table above. |
| [04 · Overall streaming performance](02-sql-analysis/04_Overall_Streaming_Performance.sql) | Count attempts by 10-second outcome and calculate each share. |

## Next question

Which platform accounts for the most misses, and which has the highest miss rate relative to its own traffic? Compare each rate with the 11.67% baseline.

## Project notes

Jason Rodriguez ran the queries in DB Browser for SQLite. The validation and exploration scripts were reconstructed from the original session and verified against the dataset. The platform traffic script is the original saved query.
