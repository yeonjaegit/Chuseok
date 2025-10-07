from flask import Blueprint, request, jsonify, url_for, redirect
from app import db
from models import User
from werkzeug.security import generate_password_hash, check_password_hash
from flask_login import login_user, logout_user, current_user, login_required

auth = Blueprint('auth', __name__)

@auth.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    username = data.get('username')
    nickname = data.get('nickname')
    email = data.get('email')
    password = data.get('password')

    if not username or not password:
        return jsonify({"message": "아이디와 비밀번호는 필수입니다."}), 400

    hashed_password = generate_password_hash(password)

    new_user = User(username=username, nickname=nickname, email=email, password=hashed_password)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "회원가입 성공!"})

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    username = data.get('username')
    password = data.get('password')

    if not username or not password:
      return jsonify({"message": "아이디와 비밀번호를 입력하세요."}), 400
    
    user = User.query.filter_by(username=username).first()
    if not user:
      return jsonify({"message": "사용자를 찾을 수 없습니다."}), 404
    
    if not check_password_hash(user.password, password):
      return jsonify({"message": "비밀번호가 틀렸습니다."}), 401
    
    login_user(user)
    return jsonify({"message": "로그인 성공!"})

@auth.route('/logout', methods=['POST'])
@login_required
def logout():
   logout_user()
   return jsonify({'message': '로그아웃 완료!'})

@auth.route('/check', methods=['GET'])
def check_login():
   if current_user.is_authenticated:
      return jsonify({'logged_in' : True, 'username' : current_user.username})
   else:
      return jsonify({'logged_in': False})