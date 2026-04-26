SELECT 
    e.id AS employee_id,
    e.nik,
    e.name,
    e.is_active,
    ep.gender,

    -- umur
    CONCAT(EXTRACT(YEAR FROM AGE(ep.date_of_birth)), ' Years Old') AS age,

    -- education
    ed.name AS school_name,
    ed.level,

    -- family summary
    COALESCE(f.family_data, '-') AS family_data

FROM employee e

LEFT JOIN employee_profile ep 
    ON ep.employee_id = e.id

LEFT JOIN education ed 
    ON ed.employee_id = e.id

-- subquery untuk family
LEFT JOIN (
    SELECT 
        employee_id,
        CONCAT(
            COUNT(CASE WHEN relation_status = 'Istri' THEN 1 END), ' Istri & ',
            COUNT(CASE WHEN relation_status = 'Anak' THEN 1 END), ' Anak'
        ) AS family_data
    FROM employee_family
    GROUP BY employee_id
) f ON f.employee_id = e.id;