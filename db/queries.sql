SELECT * FROM providers p, licenses l WHERE p.id = l.provider_id AND UPPER(p.state) = UPPER(?) AND l.status = 'ACTIVE' ORDER BY 2
