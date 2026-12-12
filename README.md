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

## Where to investigate first

| Platform | Attempts | Within 10 seconds | Misses | Miss rate |
| --- | ---: | ---: | ---: | ---: |
| Connected TV | 80 | 60 | 20 | 25.00% |
| Web | 240 | 216 | 24 | 10.00% |
| Mobile | 160 | 148 | 12 | 7.50% |

**Investigate Connected TV first.** One in four attempts missed the target, 2.5 times the Web rate. Connected TV accounted for 16.67% of attempts but 35.71% of misses. Web had the most misses (24), so it also warrants attention.

At Web’s 10% miss rate, 80 Connected TV attempts would yield 8 misses instead of 20. This comparison illustrates the gap. It does not predict the impact of a fix.

## Entry point performance

| Entry point | Attempts | Within 10 seconds | Misses | Miss rate |
| --- | ---: | ---: | ---: | ---: |
| Schedule | 155 | 135 | 20 | 12.90% |
| Home | 159 | 140 | 19 | 11.95% |
| Search | 166 | 149 | 17 | 10.24% |

Schedule had the highest miss rate, but only three more misses than Search. The spread across entry points was 2.66 percentage points, compared with 17.50 points across platforms. Keep all three entry points in the investigation and compare them within each platform, starting with Connected TV. Averages across devices can hide a problem specific to one combination.

## Miss rates by platform and entry point

Each cell shows the percentage of attempts missing the 10-second target, followed by misses divided by attempts.

| Platform | Home | Search | Schedule |
| --- | ---: | ---: | ---: |
| Connected TV | 29.63% (8/27) | 24.14% (7/29) | 20.83% (5/24) |
| Web | 6.58% (5/76) | 8.33% (7/84) | 15.00% (12/80) |
| Mobile | 10.71% (6/56) | 5.66% (3/53) | 5.88% (3/51) |

**Start with Connected TV Home and test all three TV paths.** Even the lowest TV rate (Schedule, 20.83%) exceeded the highest rate on other platforms (Web Schedule, 15.00%). With only 27 attempts on TV Home, changing one outcome moves its rate by 3.70 percentage points. Check for shared playback issues before attributing the problem to Home.

Web Schedule had the most misses (12). Mobile Search had the lowest rate (5.66%), with the same three misses as Mobile Schedule across two more attempts.

## Errors recorded on missed starts

All 56 attempts that missed the 10-second target had a recorded error. The overall split was even, but the most frequent error varied by platform.

| Platform | Timeout | Playback error | Total misses |
| --- | ---: | ---: | ---: |
| Connected TV | 16 | 4 | 20 |
| Web | 8 | 16 | 24 |
| Mobile | 4 | 8 | 12 |
| **Total** | **28** | **28** | **56** |

Connected TV timeouts and Web playback errors each accounted for 16 of 56 misses (28.57%). On Connected TV, 80% of misses were timeouts. On Web, 66.67% were playback errors.

Start by testing timeouts across all three Connected TV entry points, then try to reproduce Web playback errors. The error labels alone cannot establish why playback missed the target or which entry point had the most timeouts.

## What support records miss

Of 56 attempts that missed the target, 22 had a recorded support contact (39.29%). The other 34 (60.71%) would be invisible in a review based only on support contacts.

| Platform | Misses | With contact | Without contact | Share without contact |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 12 | 4 | 8 | 66.67% |
| Connected TV | 20 | 7 | 13 | 65.00% |
| Web | 24 | 11 | 13 | 54.17% |
| **Total** | **56** | **22** | **34** | **60.71%** |

Web had more misses with support contacts than Connected TV (11 versus 7), yet Connected TV had a higher miss rate (25% versus 10%). Review playback data alongside support contacts to decide where to investigate. The contact flag records whether support was contacted for an attempt. It does not count individual tickets or unique fans.

## Connected TV investigation and recommendations

| Entry point | Attempts | Timeouts | Playback errors | Timeout rate |
| --- | ---: | ---: | ---: | ---: |
| Home | 27 | 6 | 2 | 22.22% |
| Search | 29 | 6 | 1 | 20.69% |
| Schedule | 24 | 4 | 1 | 16.67% |
| **Total** | **80** | **16** | **4** | **20.00%** |

**Test Search and Home in the same round.** Search had the most traffic and tied Home for the most timeouts, so start there and repeat the test on Home, which had the highest observed timeout rate. The gap was only 1.53 percentage points. Changing one outcome in either group would move its rate by more than three points.

Repeat the test on Schedule under the same conditions. Timeouts occurred on all three paths, so inspect the playback steps they share. The observations do not establish a common cause.

**Measure the result.** Compare timeouts divided by all Connected TV attempts against the 20% baseline (16/80), both overall and by entry point. Use comparable traffic and device conditions before and after a change. Track the share of attempts starting within 10 seconds (75% baseline) and playback errors (5% baseline) to check whether fans actually see faster starts. No fix has been tested in this simulation.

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
| [05 · Platform performance](02-sql-analysis/05_Platform_Performance.sql) | Compare miss counts and rates within each platform. |
| [06 · Entry point performance](02-sql-analysis/06_Entry_Point_Performance.sql) | Compare Schedule, Home and Search across all platforms. |
| [07 · Platform and entry point](02-sql-analysis/07_Platform_Entry_Point_Analysis.sql) | Compare miss rates and counts across all nine combinations. |
| [08 · Error distribution](02-sql-analysis/08_Error_Distribution.sql) | Calculate each platform and error combination’s share of all 56 misses. |
| [09 · Customer support behavior](02-sql-analysis/09_Customer_Support_Behavior.sql) | Compare contact rates among missed starts by platform. |
| [10 · Connected TV investigation](02-sql-analysis/10_Connected_TV_Investigation.sql) | Compare timeout rates using all attempts on each TV path. |

## Project notes

Jason Rodriguez ran the queries in DB Browser for SQLite. The validation and exploration scripts were reconstructed from the original session and verified against the dataset. The platform traffic script is the original saved query.
