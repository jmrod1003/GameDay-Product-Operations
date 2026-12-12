SELECT platform,
       COUNT(*) AS total_misses,

       SUM(contacted_support)
       AS support_contacts,

       COUNT(*) - SUM(contacted_support)
       AS unreported_misses,

       ROUND(AVG(contacted_support) * 100, 2)
       AS contact_rate,

       ROUND((1 - AVG(contacted_support)) * 100, 2)
       AS unreported_rate

FROM stream_starts

WHERE started_within_10s = 'No'

GROUP BY platform

ORDER BY unreported_rate DESC;