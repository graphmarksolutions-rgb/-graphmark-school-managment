CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255),
  roll_number VARCHAR(50) UNIQUE,
  class_section VARCHAR(50),
  admission_date DATE DEFAULT CURRENT_DATE
);