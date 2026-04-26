-- Gender
CREATE TYPE gender_enum AS ENUM ('Laki-Laki', 'Perempuan');

-- Education Level
CREATE TYPE education_level_enum AS ENUM (
  'Tk', 'Sd', 'Smp', 'Sma', 'Strata 1', 'Strata 2', 'Doktor', 'Profesor'
);

-- Religion
CREATE TYPE religion_enum AS ENUM (
  'Islam', 'Katolik', 'Buda', 'Protestan', 'Konghucu'
);

-- Relation Status
CREATE TYPE relation_status_enum AS ENUM (
  'Suami', 'Istri', 'Anak', 'Anak Sambung'
);