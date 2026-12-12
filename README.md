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

## Next question

What share of attempts start within 10 seconds? This is a practice target. A value of `No` means the attempt missed that window. The data does not tell us whether playback eventually began.

## Project notes

Jason Rodriguez ran the queries in DB Browser for SQLite with AI-assisted guidance. The validation and exploration scripts were reconstructed from the guided session and checked against the data. The traffic script comes from the saved SQL file.
