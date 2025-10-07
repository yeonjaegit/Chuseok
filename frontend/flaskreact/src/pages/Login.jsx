import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  const onChangeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const navigate = useNavigate()

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "left", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>로그인</h2>
      
      <form
      onSubmit={async (e) => {
        e.preventDefault()
        console.log("보낼 데이터:", formData)
        try {
          const response = await fetch('http://localhost:5000/auth/login',{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
            credentials: 'include'
        })
          const data = await response.json()
          alert(data.message)
          navigate('/')
        } catch(error) {
          console.error("로그인 오류:", error)
          alert("로그인 실패")
        }
      }}>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="username">아이디</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="아이디를 입력하세요"
            onChange={onChangeHandler}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <label htmlFor="password">비밀번호</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="비밀번호를 입력하세요"
            onChange={onChangeHandler}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "105%",
            padding: "12px",
            backgroundColor: "#4CAF50",
            color: "white",
            fontSize: "16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          로그인
        </button>
      </form>
    </div>
  );
}

export default Login