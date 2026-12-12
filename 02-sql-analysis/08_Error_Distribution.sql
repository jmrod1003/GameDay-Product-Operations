SELECT platform,
       error,
       COUNT(*) AS error_count,

       ROUND(COUNT(*) * 100.0 /
           (SELECT COUNT(*)
            FROM stream_starts
            WHERE started_within_10s = 'No'),
       2) AS percentage_of_all_misses

FROM stream_starts

WHERE started_within_10s = 'No'

GROUP BY platform, error

ORDER BY error_count DESC;