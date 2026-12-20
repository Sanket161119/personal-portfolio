def test_application_import():
    from app.main import app

    assert app.title == "Sanket Portfolio API"

