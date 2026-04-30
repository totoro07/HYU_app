'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../style.css';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await res.json();
      if (res.ok) {
        alert(data.user.name + "님 환영합니다!");
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/dashboard');
      } else {
        alert(data.error || '로그인 실패');
      }
    } catch (error) {
      alert('오류가 발생했습니다.');
    }
  };

  return (
    <div className="auth-layout login-page">
      <div className="container">
        <div className="glass-panel">
          <h1>환영합니다</h1>
          <p className="subtitle">계정에 로그인하세요</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="email">이메일</label>
              <input type="email" id="email" name="email" placeholder="example@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-group">
              <label htmlFor="password">비밀번호</label>
              <input type="password" id="password" name="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="options">
              <label className="remember-me">
                <input type="checkbox" /> 로그인 유지
              </label>
              <a href="#" className="forgot-password">비밀번호 찾기</a>
            </div>
            <button type="submit" className="primary-btn">로그인</button>
          </form>
          <p className="footer-text">계정이 없으신가요? <Link href="/signup">회원가입</Link></p>
        </div>
      </div>
    </div>
  );
}
