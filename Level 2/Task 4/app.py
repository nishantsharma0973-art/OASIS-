from flask import Flask, render_template, request, redirect, url_for, session, flash
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'super_secret_key_change_this_in_production'

# In-memory database for demonstration purposes. 
# In a real app, use SQLite, PostgreSQL, or MySQL.
users_db = {}

@app.route('/', methods=['GET', 'POST'])
def auth():
    if request.method == 'POST':
        action = request.form.get('action')
        username = request.form.get('username')
        password = request.form.get('password')

        # REGISTRATION LOGIC
        if action == 'register':
            if username in users_db:
                flash('Username already exists!', 'error')
            else:
                users_db[username] = generate_password_hash(password)
                flash('Registration successful! Please log in.', 'success')
            return redirect(url_for('auth'))

        # LOGIN LOGIC
        elif action == 'login':
            hashed_password = users_db.get(username)
            if hashed_password and check_password_hash(hashed_password, password):
                session['user'] = username
                return redirect(url_for('dashboard'))
            else:
                flash('Invalid username or password.', 'error')
            return redirect(url_for('auth'))

    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    # SECURED PAGE LOGIC
    if 'user' not in session:
        flash('You must be logged in to view this page.', 'error')
        return redirect(url_for('auth'))
    
    return render_template('dashboard.html', username=session['user'])

@app.route('/logout')
def logout():
    session.pop('user', None)
    return redirect(url_for('auth'))

if __name__ == '__main__':
    app.run(debug=True)