import os
from contextlib import contextmanager

import psycopg2
from dotenv import load_dotenv


load_dotenv()


@contextmanager
def database_connection():
    """Provide a PostgreSQL connection and always close it after use."""
    connection_string = os.getenv("PostgresConn")
    if not connection_string:
        raise RuntimeError("PostgresConn environment variable is not configured")

    connection = psycopg2.connect(connection_string)
    try:
        yield connection
    finally:
        connection.close()

