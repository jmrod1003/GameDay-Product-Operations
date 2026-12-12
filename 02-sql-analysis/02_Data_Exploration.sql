-- Inspect five attempts and identify the categories used in the data.
SELECT *
FROM stream_starts
LIMIT 5;

SELECT DISTINCT platform
FROM stream_starts;

SELECT DISTINCT entry_point
FROM stream_starts;

SELECT DISTINCT error
FROM stream_starts;
