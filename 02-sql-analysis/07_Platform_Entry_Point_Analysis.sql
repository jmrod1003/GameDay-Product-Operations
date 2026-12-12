SELECT platform,
       entry_point,
       COUNT(*) AS total_attempts,

       SUM(CASE
           WHEN started_within_10s = 'Yes'
           THEN 1 ELSE 0
       END) AS successful_starts,

       SUM(CASE
           WHEN started_within_10s = 'No'
           THEN 1 ELSE 0
       END) AS missed_starts,

       ROUND(AVG(CASE
           WHEN started_within_10s = 'No'
           THEN 1.0 ELSE 0
       END) * 100, 2) AS miss_rate

FROM stream_starts
GROUP BY platform, entry_point
ORDER BY miss_rate DESC;