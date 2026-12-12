SELECT entry_point,
       COUNT(*) AS total_attempts,

       SUM(CASE
           WHEN error = 'Timeout'
           THEN 1 ELSE 0
       END) AS timeout_count,

       SUM(CASE
           WHEN error = 'Playback error'
           THEN 1 ELSE 0
       END) AS playback_errors,

       ROUND(AVG(CASE
           WHEN error = 'Timeout'
           THEN 1.0 ELSE 0
       END) * 100, 2) AS timeout_rate

FROM stream_starts

WHERE platform = 'Connected TV'

GROUP BY entry_point

ORDER BY timeout_rate DESC;