BEGIN;

INSERT INTO work_projects (
    slug,
    name,
    subtitle,
    category,
    project_type,
    client,
    domain,
    role,
    description,
    overview,
    challenge,
    solution,
    key_features,
    contributions,
    business_impact,
    technologies,
    accent,
    display_order
)
VALUES

-- =====================================================
-- 1. EMUSA
-- =====================================================
(
    'emusa',
    'EMUSA',
    'Manufacturing Operations & Production Analytics Platform',
    'Manufacturing analytics',
    'professional',
    'Electrolit Manufacturing USA',
    'Manufacturing & Industrial Automation',
    'Frontend Developer',

    'Manufacturing dashboards for shift-wise production, ingredient consumption and operational KPIs.',

    'EMUSA provides visibility into energy drink production processes. Manufacturing teams can monitor bottle and cap production, track ingredient consumption and analyze performance across multiple shifts through centralized dashboards and KPI visualizations.',

    'Manufacturing operations involve multiple production processes, making it challenging to track output, raw material consumption and shift-wise performance efficiently.',

    'Consolidated manufacturing information into interactive dashboards, with time-based views and KPI visualizations for production and ingredient usage.',

    '[
        "Production monitoring for bottle and cap manufacturing quantities.",
        "Analytics across three daily shifts.",
        "Ingredient consumption tracking for sugar, water, coloring and other ingredients.",
        "Blending insights for ingredient usage.",
        "Time-based filtering for current, previous and last 24-hour production data.",
        "Interactive KPI dashboards for manufacturing metrics."
    ]'::jsonb,

    '[
        "Developed interactive manufacturing dashboards using Angular and TypeScript.",
        "Implemented KPI visualizations for production-related information.",
        "Built reusable UI components and user-friendly interfaces for manufacturing data.",
        "Worked on frontend enhancements, API integration and bug fixes.",
        "Maintained UI consistency with Rockwell Automation''s Flourish Design System.",
        "Independently developed a Python-based Azure DevOps dashboard automation solution to streamline repetitive dashboard configuration."
    ]'::jsonb,

    'Improved visibility into manufacturing operations by making production output, shift performance and ingredient consumption easier to monitor and analyze.',

    '[
        "Angular",
        "TypeScript",
        "HTML5",
        "SCSS",
        "REST APIs",
        "Flourish Design System",
        "Python",
        "Azure DevOps"
    ]'::jsonb,

    'blue',
    1
),

-- =====================================================
-- 2. DOOSAN BOBCAT
-- =====================================================
(
    'doosan-bobcat',
    'Doosan Bobcat',
    'Manufacturing Workforce Management & Operator Allocation Platform',
    'Workforce management',
    'professional',
    'Doosan Bobcat',
    'Manufacturing & Workforce Management',
    'Frontend Developer',

    'A workforce management application for supervisors to manage operators, workcenters and manufacturing assignments.',

    'The platform gives production supervisors a centralized dashboard for monitoring operator availability, managing workcenter allocations and reviewing workforce information.',

    'Supervisors need to allocate operators across workcenters while accounting for workforce availability and operator restrictions. Without a centralized interface, planning and allocation become more complicated.',

    'Combined operator and workcenter management in an interactive dashboard, including drag-and-drop allocation and table and graph views.',

    '[
        "A supervisor dashboard for operators and workcenters.",
        "Operator details, availability and assignment status.",
        "Workcenter assignment management.",
        "Drag-and-drop operator allocation.",
        "Indicators for restricted operators.",
        "Supervisor switching with dynamically updated workforce information.",
        "Table and graphical views of workforce information.",
        "Persistent filters when switching between views."
    ]'::jsonb,

    '[
        "Developed interactive workforce management dashboards using Angular.",
        "Implemented drag-and-drop operator allocation using Angular CDK.",
        "Integrated APIs to update operator assignments and reflect changes in the UI.",
        "Developed operator restriction indicators with dynamic status updates.",
        "Implemented supervisor-based dashboard data loading.",
        "Improved dashboard usability through expandable and collapsible sections.",
        "Resolved filter-state issues between table and graph views.",
        "Contributed to troubleshooting API-related dashboard loading issues.",
        "Built reusable components and maintained responsive layouts."
    ]'::jsonb,

    'Simplified operator allocation, improved workforce visibility and helped supervisors manage manufacturing resources through a centralized interface.',

    '[
        "Angular",
        "TypeScript",
        "Angular CDK",
        "HTML5",
        "SCSS",
        "REST APIs"
    ]'::jsonb,

    'emerald',
    2
),

-- =====================================================
-- 3. NBE
-- =====================================================
(
    'nbe-next-best-experience',
    'NBE: Next Best Experience',
    'AI-Powered Sales Intelligence & Recommendation Platform',
    'AI & sales intelligence',
    'professional',
    'Rockwell Automation',
    'Generative AI, Sales Intelligence & Customer Analytics',
    'Frontend Developer',

    'An AI-powered sales intelligence platform that helps representatives identify opportunities and prioritize next actions.',

    'NBE brings together customer account information, installed equipment, product lifecycle details and AI-generated recommendations to help sales representatives understand customer needs and determine relevant next actions.',

    'Sales representatives often manage numerous customer accounts, making it difficult to identify opportunities, understand equipment lifecycle requirements and prioritize customer engagement.',

    'Presented account context, lifecycle insights and AI-generated recommendations in a centralized experience, with estimated revenue and seller feedback.',

    '[
        "Account 360 with consolidated customer information.",
        "Installed base visibility for equipment and products associated with accounts.",
        "Lifecycle insights for equipment approaching replacement or modernization.",
        "AI-powered sales opportunity and next-action recommendations.",
        "Opportunity prioritization for sales representatives.",
        "Estimated revenue associated with recommendations.",
        "Seller feedback to support continuous improvement of recommendation relevance.",
        "Enterprise single sign-on."
    ]'::jsonb,

    '[
        "Developed Angular interfaces for customer account intelligence and recommendations.",
        "Worked on Account 360 and Account Context UI development.",
        "Built reusable components for AI-generated recommendations.",
        "Implemented estimated revenue information in recommendation interfaces.",
        "Developed and enhanced enterprise SSO-related UI screens.",
        "Integrated frontend components with backend APIs.",
        "Focused on responsive layouts, accessibility and consistent enterprise UI design.",
        "Collaborated on UI/UX improvements to make complex customer information easier to understand."
    ]'::jsonb,

    'Helps sales representatives discover relevant opportunities, prioritize customer accounts and make more informed decisions using AI-driven recommendations.',

    '[
        "Angular",
        "TypeScript",
        "HTML5",
        "SCSS",
        "REST APIs",
        "Enterprise SSO"
    ]'::jsonb,

    'cyan',
    3
),

-- =====================================================
-- 4. PRISM
-- =====================================================
(
    'prism',
    'PRISM',
    'Proactive Routing and Intelligent Service Management',
    'AI & intelligent automation',
    'professional',
    'Rockwell Automation',
    'Generative AI, Intelligent Automation & Service Management',
    'Frontend Developer',

    'An AI-powered email classification and routing platform combining automated processing with human review.',

    'PRISM analyzes email content, metadata, language and attachments to identify matching routing policies and determine the appropriate destination. It combines AI-based automation with human review workflows for cases that need additional validation.',

    'Organizations receive large volumes of emails containing customer inquiries, service requests, invoices and supporting documents. Manually reviewing, classifying and routing these emails can require significant effort and lead to delays or incorrect assignments.',

    'Automated email analysis and policy-based routing while allowing users to review uncertain cases before processing.',

    '[
        "AI classification of email subjects, bodies, sender information, language and attachments.",
        "Routing destinations identified using configured policies.",
        "Confidence-based automation for routing decisions above a configured threshold.",
        "Human review for emails that need additional validation.",
        "Interfaces for managing routing policies.",
        "Work item tracking and processing.",
        "Incident management for service workflows.",
        "Attachment preview and download.",
        "Esker integration for enterprise workflows."
    ]'::jsonb,

    '[
        "Developed Angular interfaces for work-item management and service workflows.",
        "Implemented work-item details screens for reviewing email information.",
        "Worked on human-review interfaces for uncertain routing decisions.",
        "Developed policy management UI components.",
        "Implemented attachment preview and download interactions.",
        "Contributed to incident-related UI development.",
        "Integrated frontend features with backend APIs.",
        "Built reusable components and handled API-driven UI states.",
        "Focused on intuitive interfaces for complex AI-assisted workflows."
    ]'::jsonb,

    'Reduces manual email classification effort, supports consistent routing decisions and helps service teams focus on cases requiring human attention.',

    '[
        "Angular",
        "TypeScript",
        "HTML5",
        "SCSS",
        "REST APIs",
        "Esker Integration"
    ]'::jsonb,

    'violet',
    4
),

-- =====================================================
-- 5. PGP GLASS
-- =====================================================
(
    'pgp-glass',
    'PGP Glass',
    NULL,
    'Digital logbooks',
    'professional',
    'PGP Glass',
    NULL,
    'Implementation',

    'A digital logbook system for recording operational data through validated forms, linked fields and automatic calculations.',

    NULL,

    'Digital logbooks needed structured forms that could guide users through required fields and related information.',

    'Used form rules and calculated values to make data entry more consistent and reduce manual steps.',

    '[]'::jsonb,

    '[
        "Configured logbook forms, field validations, dependencies and automated calculations."
    ]'::jsonb,

    NULL,

    '[
        "JavaScript",
        "HTML",
        "CSS"
    ]'::jsonb,

    'amber',
    5
),

-- =====================================================
-- 6. PEPSICO EMS
-- =====================================================
(
    'pepsico-ems',
    'PepsiCo EMS',
    NULL,
    'Operational dashboards',
    'professional',
    'PepsiCo',
    NULL,
    'Frontend Developer',

    'An energy management system for tracking facility consumption, carbon savings and environmental performance.',

    NULL,

    'Operational monitoring called for a clear dashboard that brought visual trends and service data together.',

    'Connected operational data to interactive charts and dashboard views for easier monitoring.',

    '[]'::jsonb,

    '[
        "Developed Angular dashboards, ECharts visualizations and REST API integrations."
    ]'::jsonb,

    NULL,

    '[
        "Angular",
        "TypeScript",
        "ECharts",
        "REST APIs"
    ]'::jsonb,

    'cyan',
    6
),

-- =====================================================
-- 7. PERSONAL PORTFOLIO
-- =====================================================
(
    'personal-portfolio',
    'Personal Portfolio',
    NULL,
    'Web experience',
    'personal',
    'Independent project',
    NULL,
    'Design & development',

    'A responsive portfolio bringing together professional work, a personal profile and ways to get in touch.',

    NULL,

    'Professional experience, selected work and contact details needed a single, easy-to-navigate home.',

    'Used a shared site layout and distinct page sections to make the content easy to explore across screen sizes.',

    '[]'::jsonb,

    '[
        "Designed and built the portfolio experience, including its responsive pages and project presentations."
    ]'::jsonb,

    NULL,

    '[
        "React",
        "JavaScript",
        "Vite",
        "Tailwind CSS"
    ]'::jsonb,

    'violet',
    7
)

ON CONFLICT (slug) DO NOTHING;

COMMIT;