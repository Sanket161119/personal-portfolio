CREATE TABLE IF NOT EXISTS portfolio_profile (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    headline VARCHAR(150) NOT NULL,
    highlighted_text VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    role VARCHAR(150) NOT NULL,
    profile_image_url TEXT,
    resume_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    display_number VARCHAR(2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    name VARCHAR(150) NOT NULL,
    client VARCHAR(150) NOT NULL,
    role VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    technologies TEXT NOT NULL,
    display_order INTEGER NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (display_order)
);
