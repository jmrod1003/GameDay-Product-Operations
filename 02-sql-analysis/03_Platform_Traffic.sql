SELECT platform,
       COUNT(*) AS total_attempts,
       ROUND(COUNT(*) * 100.0 /
       (SELECT COUNT(*) FROM stream_starts), 2)
       AS traffic_percentage
FROM stream_starts
GROUP BY platform
ORDER BY total_attempts DESC;