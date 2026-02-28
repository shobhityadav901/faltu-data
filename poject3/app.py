from flask import Flask, render_template, request, redirect, url_for, flash
import sqlite3

app = Flask(__name__)
app.secret_key = "secret123"

# Initialize database
def init_db():
    conn = sqlite3.connect('jobs.db')
    c = conn.cursor()
    # Jobs table
    c.execute('''CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        company TEXT,
        location TEXT,
        description TEXT
    )''')
    # Applications table
    c.execute('''CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id INTEGER,
        name TEXT,
        email TEXT,
        resume TEXT
    )''')
    conn.commit()
    conn.close()

init_db()

# Home page - show jobs
@app.route('/')
def index():
    conn = sqlite3.connect('jobs.db')
    c = conn.cursor()
    c.execute("SELECT * FROM jobs")
    jobs = c.fetchall()
    conn.close()
    return render_template('index.html', jobs=jobs)

# Apply for a job
@app.route('/apply/<int:job_id>', methods=['GET', 'POST'])
def apply(job_id):
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        resume = request.form['resume']
        conn = sqlite3.connect('jobs.db')
        c = conn.cursor()
        c.execute("INSERT INTO applications (job_id, name, email, resume) VALUES (?, ?, ?, ?)",
                  (job_id, name, email, resume))
        conn.commit()
        conn.close()
        flash("Application submitted successfully!")
        return redirect(url_for('index'))
    return render_template('apply.html', job_id=job_id)

# Admin login
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        if username == 'admin' and password == 'admin123':
            return redirect(url_for('add_job'))
        else:
            flash("Invalid credentials!")
    return render_template('login.html')

# Add new job
@app.route('/add', methods=['GET', 'POST'])
def add_job():
    if request.method == 'POST':
        title = request.form['title']
        company = request.form['company']
        location = request.form['location']
        description = request.form['description']
        conn = sqlite3.connect('jobs.db')
        c = conn.cursor()
        c.execute("INSERT INTO jobs (title, company, location, description) VALUES (?, ?, ?, ?)",
                  (title, company, location, description))
        conn.commit()
        conn.close()
        flash("Job added successfully!")
        return redirect(url_for('index'))
    return render_template('add_job.html')

if __name__ == '__main__':
    app.run(debug=True)
