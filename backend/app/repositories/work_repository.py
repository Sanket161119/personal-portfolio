from psycopg2.extras import RealDictCursor

from app.core.db.connection import database_connection


class WorkRepository:
    @staticmethod
    def get_active_projects(project_type: str | None = None) -> list[dict]:
        query = """
            SELECT slug, name, category, project_type, role, client,
                     description, technologies, accent
            FROM work_projects
            WHERE is_active = TRUE
              AND (%s IS NULL OR project_type = %s)
            ORDER BY display_order
        """
        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query, (project_type, project_type))
                return cursor.fetchall()

    @staticmethod
    def get_project_by_slug(slug: str) -> dict | None:
        query = """
            SELECT slug, name, subtitle, category, project_type, client,
                   domain, role, description, overview, challenge, solution,
                   key_features, contributions, business_impact,
                   technologies, accent
            FROM work_projects
            WHERE is_active = TRUE AND slug = %s
        """
        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query, (slug,))
                return cursor.fetchone()