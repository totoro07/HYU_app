'use client';
import { useRouter } from 'next/navigation';
import './style.css';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="auth-layout landing-page">
      <div className="landing-container">
        <div className="glass-panel landing-panel">
          <h1 className="landing-title">새로운 시작</h1>
          <p className="landing-subtitle">아직 경험하지 못한 특별한 서비스를 만나보세요.<br/>빠르고 편리하게 경험할 수 있습니다.</p>
          
          <div className="action-buttons">
            <button type="button" className="primary-btn" onClick={() => router.push('/login')}>로그인</button>
            <button type="button" className="secondary-btn" onClick={() => router.push('/signup')}>회원가입</button>
          </div>
        </div>
      </div>
    </div>
  );
}
