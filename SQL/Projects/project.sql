-- Inner Joins and grouping
SELECT u.name, COUNT(o.id) as total_orders
FROM Users u
INNER JOIN Orders o ON u.id = o.user_id
GROUP BY u.name
HAVING COUNT(o.id) > 2;