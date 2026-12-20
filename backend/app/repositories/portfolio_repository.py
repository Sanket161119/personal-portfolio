from psycopg2.extras import RealDictCursor

from app.core.db.connection import database_connection


class PortfolioRepository:
    @staticmethod
    def get_active_profile() -> dict | None:
        query = """
            SELECT name, headline, highlighted_text, description, role,
                   profile_image_url, resume_url
            FROM portfolio_profile
            WHERE is_active = TRUE
            ORDER BY id
            LIMIT 1
        """
        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query)
                return cursor.fetchone()

    @staticmethod
    def get_active_projects() -> list[dict]:
        query = """
            SELECT display_number AS number, category, name, client, role,
                   description, technologies
            FROM projects
            WHERE is_active = TRUE
            ORDER BY display_order
        """
        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query)
                return cursor.fetchall()

    @staticmethod
    def get_active_about() -> dict | None:
        query = """
            SELECT eyebrow, headline, description, location, availability,
                   focus_areas
            FROM about_profile
            WHERE is_active = TRUE
            LIMIT 1
        """

        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query)
                return cursor.fetchone()

    @staticmethod
    def get_active_skills() -> list[dict]:
        query = """
            SELECT name, level
            FROM skills
            WHERE is_active = TRUE
            ORDER BY display_order
        """
        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query)
                return cursor.fetchall()

    @staticmethod
    def get_active_highlights() -> list[dict]:
        query = """
            SELECT count, label, description, technologies
            FROM highlights
            WHERE is_active = TRUE
            ORDER BY display_order
        """
        with database_connection() as connection:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(query)
                return cursor.fetchall()
