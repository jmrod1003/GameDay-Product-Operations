SELECT started_within_10s,
       COUNT(*) AS total_attempts,
       ROUND(COUNT(*) * 100.0 /
       (SELECT COUNT(*) FROM stream_starts), 2)
       AS percentage
FROM stream_starts
GROUP BY started_within_10s
ORDER BY total_attempts DESC;
