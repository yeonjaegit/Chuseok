import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

function Home() {
  const [userLogin, setuserLogin] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await fetch("http://localhost:5000/auth/check", {
          method: "GET",
          credentials: "include"
        })
        const data = await res.json()
        setuserLogin(data.logged_in)
      } catch (err) {
        console.error("로그인 상태 확인 오류:", err)
      }
    }
    checkLogin()
  }, [])

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>환영합니다 센세! 🎉</h1>
      <p style={{ marginBottom: "40px", fontSize: "18px", color: "#555" }}>
        추석 복습용 미니 페이지 ~~~~~~~~
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        {!userLogin && (
          <>
            <Link to="/login">
              <button
                style={{
                  padding: "12px 30px",
                  fontSize: "16px",
                  borderRadius: "5px",
                  border: "none",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                로그인
              </button>
            </Link>

            <Link to="/signup">
              <button
                style={{
                  padding: "12px 30px",
                  fontSize: "16px",
                  borderRadius: "5px",
                  border: "none",
                  backgroundColor: "#2196F3",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                회원가입
              </button>
            </Link>
          </>
        )}

        {userLogin && (
          <button
            onClick={async () => {
              try {
                await fetch("http://localhost:5000/auth/logout", {
                  method: "POST",
                  credentials: "include"
                })
                setuserLogin(false)
                navigate("/")
              } catch (err) {
                console.error("로그아웃 오류:", err)
              }
            }}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#f44336",
              color: "white",
              cursor: "pointer",
            }}
          >
            로그아웃
          </button>
        )}
      </div>
    </div>
  )
}

export default Home
