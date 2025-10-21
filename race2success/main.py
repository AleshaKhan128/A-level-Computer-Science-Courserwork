#importing libraries
from flask import Flask, render_template, request, redirect, url_for, session
import sqlite3

app = Flask(__name__)
app.secret_key = 'mysecretkey'

#creaing database connection
def get_connection():
  conn = sqlite3.connect("database.db")
  conn.row_factory = sqlite3.Row
  return conn

#creating tables
def insert_query(email, username, password):
  conn = get_connection()
  conn.execute(
      "INSERT INTO users (email, username, password) VALUES (?, ?, ?)",
      (email, username, password))
  conn.commit()
  conn.close()

#creating a search query 
def select_query():
  conn = get_connection()
  cur = conn.cursor()
  cur.execute("SELECT * FROM users")
  rows = cur.fetchall()
  conn.close()
  return rows

#creating a route for the home page
@app.route('/')
def index():
  return render_template('index.html')

#creating a route for the registration page and inserting the data into the database
@app.route('/register', methods=['GET', 'POST'])
def register():
  if request.method == 'POST':
    email = request.form['email']
    username = request.form['username']
    password = request.form['password']
    confirm_password = request.form['confirm_password']
    if password != confirm_password:
      return render_template('register.html', error='Passwords do not match')
    else:
      insert_query(email, username, password)
      return redirect('/login')
  return render_template('register.html')

#creating a route for the login page and validating the login credentials
@app.route('/login', methods=['GET', 'POST'])
def login():
  if request.method == 'POST':
    username = request.form['username']
    password = request.form['password']
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM users WHERE username = ? AND password = ?',
                   (username, password))
    user = cursor.fetchone()
    conn.close()
    if user is not None:
      return redirect(url_for('menu'))
    else:
      return render_template('login.html',
                             error='Invalid username or password')
  return render_template('login.html')

#creating a route for the main game page
@app.route('/main')
def menu():
  return render_template('main.html')

#creating a route for the leaderboard page and displaying the the scores in decreasing order
@app.route('/leaderboard')
def leaderboard():

  def bubble_sort(usersScore):
    n = len(usersScore)

    for i in range(n - 1):

      for j in range(0, n - i - 1):

        if usersScore[j] < usersScore[j + 1]:
          usersScore[j], usersScore[j + 1] = usersScore[j + 1], usersScore[j]

  usersScore = [64, 34, 25, 12, 22, 11, 90]
  bubble_sort(usersScore)
  search = 64
  return render_template('leaderboard.html',
                         usersScore=usersScore,
                         search=search)


if __name__ == '__main__':
  app.run(host='0.0.0.0', port=81)
