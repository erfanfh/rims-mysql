ALTER TABLE profiles DROP CONSTRAINT chk_profile_risk_experience;

ALTER TABLE profiles DROP COLUMN risk_experience_years;

ALTER TABLE profiles
    ADD COLUMN education_level VARCHAR(40) NOT NULL DEFAULT 'کارشناسی'
    AFTER experience_years;

ALTER TABLE profiles
    ADD CONSTRAINT chk_profile_education
        CHECK (education_level IN ('کارشناسی', 'کارشناسی ارشد', 'دکتری'));