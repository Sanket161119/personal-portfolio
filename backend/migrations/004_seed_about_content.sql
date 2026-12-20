DELETE FROM about_profile;
DELETE FROM skills;
DELETE FROM highlights;

INSERT INTO about_profile (
    eyebrow,
    headline,
    description,
    location,
    availability,
    focus_areas,
    is_active
)
VALUES (
    'Professional profile',
    'I turn complex enterprise workflows into clear, dependable interfaces.',
    '[
        "I''m a Frontend / UI Developer based in Bengaluru, India, with hands-on experience building data-rich Angular applications for enterprise teams. My work spans dashboards, recommendation workflows, manufacturing views, digital logbooks, and AI-assisted review experiences.",
        "I care about the details that make software useful: thoughtful information hierarchy, accessible interactions, maintainable component patterns, and responsive layouts that remain practical in real business environments."
    ]'::jsonb,
    'Bengaluru, India',
    'Open to frontend opportunities',
    '[
        {
            "title": "Enterprise UI",
            "description": "Building practical interfaces for dashboards, reporting tools and workflow-driven applications."
        },
        {
            "title": "Frontend engineering",
            "description": "Creating reusable Angular and React components with TypeScript and a strong focus on maintainability."
        },
        {
            "title": "Data-rich experiences",
            "description": "Working with grids, charts, filters and REST APIs to make large datasets easier to understand."
        }
    ]'::jsonb,
    TRUE
);

INSERT INTO skills (name, level, display_order, is_active)
VALUES
    ('Angular', 90, 1, TRUE),
    ('TypeScript', 88, 2, TRUE),
    ('React', 70, 3, TRUE),
    ('JavaScript', 88, 4, TRUE),
    ('HTML & CSS', 92, 5, TRUE),
    ('AG Grid & ECharts', 82, 6, TRUE)
ON CONFLICT (display_order) DO UPDATE SET
    name = EXCLUDED.name,
    level = EXCLUDED.level,
    is_active = EXCLUDED.is_active;

INSERT INTO highlights (
    count,
    label,
    description,
    technologies,
    display_order,
    is_active
)
VALUES
    (
        '5+',
        'Enterprise domains',
        'AI workflows, manufacturing, workforce and operations',
        '[]'::jsonb,
        1,
        TRUE
    ),
    (
        '6+',
        'Featured projects',
        'Contributions across enterprise client engagements',
        '[]'::jsonb,
        2,
        TRUE
    ),
    (
        'Angular',
        'Primary stack',
        'Angular frontend toolkit',
        '["TypeScript", "RxJS", "AG Grid", "REST APIs"]'::jsonb,
        3,
        TRUE
    )
ON CONFLICT (display_order) DO UPDATE SET
    count = EXCLUDED.count,
    label = EXCLUDED.label,
    description = EXCLUDED.description,
    technologies = EXCLUDED.technologies,
    is_active = EXCLUDED.is_active;

