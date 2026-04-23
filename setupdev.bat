@echo off
echo Setting up backend...
cd backend
python -m venv env
call env\Scripts\activate
pip install -r requirements.txt
echo Initializing database...
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
echo Seeding database...
sqlite3 quiz_platform.db < seed_data.sql
cd ..

echo Setting up frontend...
cd frontend
npm install
cd ..

echo Setup complete.
