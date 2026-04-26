CREATE TABLE employee_family (
  id SERIAL PRIMARY KEY,
  employee_id INT NOT NULL,
  name VARCHAR(255),
  identifier VARCHAR(255),
  job VARCHAR(255),
  place_of_birth VARCHAR(255),
  date_of_birth DATE,
  religion religion_enum,
  is_life BOOLEAN,
  is_divorced BOOLEAN,
  relation_status relation_status_enum,
  created_by VARCHAR(255),
  updated_by VARCHAR(255),
  created_at DATE NOT NULL,
  updated_at DATE NOT NULL,

  CONSTRAINT fk_employee_family_employee
    FOREIGN KEY (employee_id)
    REFERENCES employee(id)
    ON DELETE CASCADE
);