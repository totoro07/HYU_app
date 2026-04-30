'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../style.css';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }
    
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();
      if (res.ok) {
        alert("회원가입 완료! 데이터가 데이터베이스에 저장되었습니다.");
        router.push('/login');
      } else {
        alert(data.error || '회원가입 실패');
      }
    } catch (error) {
      alert('오류가 발생했습니다.');
    }
  };

  return (
    <div className="auth-layout signup-page">
      <div className="container">
        <div className="glass-panel">
          <h1>계정 생성</h1>
          <p className="subtitle">새로운 여정을 함께 시작하세요</p>
          <form onSubmit={handleSignup}>
            <div className="input-row">
              <div className="input-group">
                <label htmlFor="lastName">성</label>
                <input type="text" id="lastName" name="lastName" placeholder="홍" value={formData.lastName} onChange={handleChange} required />
              </div>
              <div className="input-group">
                <label htmlFor="firstName">이름</label>
                <input type="text" id="firstName" name="firstName" placeholder="길동" value={formData.firstName} onChange={handleChange} required />
              </div>
            </div>
            <div className="input-group">
              <label htmlFor="email">이메일</label>
              <input type="email" id="email" name="email" placeholder="example@email.com" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label htmlFor="password">비밀번호</label>
              <input type="password" id="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label htmlFor="confirmPassword">비밀번호 확인</label>
              <input type="password" id="confirmPassword" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} required />
            </div>
            <div className="options">
              <label className="terms-checkbox">
                <input type="checkbox" required /> 
                <span><a href="#">이용약관</a> 및 <a href="#">개인정보처리방침</a>에 동의합니다.</span>
              </label>
            </div>
            <button type="submit" className="primary-btn">가입하기</button>
          </form>
          <p className="footer-text">이미 계정이 있으신가요? <Link href="/login">로그인</Link></p>
        </div>
      </div>
    </div>
  );
}
