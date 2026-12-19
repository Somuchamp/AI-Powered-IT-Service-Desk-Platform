from database import SessionLocal
from sqlalchemy import text

db = SessionLocal()

result = db.execute(text("SELECT current_database()"))

print(result.scalar())

db.close()