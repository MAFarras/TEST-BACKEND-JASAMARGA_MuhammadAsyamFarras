CREATE TABLE education (
  id SERIAL PRIMARY KEY,
  employee_id INT NOT NULL,
  name VARCHAR(255),
  level education_level_enum,
  description VARCHAR(255) NOT NULL,
  created_by VARCHAR(255) NOT NULL,
  updated_by VARCHAR(255) NOT NULL,
  created_at DATE NOT NULL,
  updated_at DATE NOT NULL,

  CONSTRAINT fk_education_employee
    FOREIGN KEY (employee_id)
    REFERENCES employee(id)
    ON DELETE CASCADE
);