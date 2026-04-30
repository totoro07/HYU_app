'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './spotify.css';

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Basic protection
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/login');
      return;
    }
    const user = JSON.parse(userStr);
    setUserName(user.name);
    
    // Add class to body to ensure full screen styling if needed
    document.body.classList.add('spotify-dashboard');
    return () => {
      document.body.classList.remove('spotify-dashboard');
    };
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  return (
    <div className="spotify-layout">
      {/* 상단 네비게이션바 */}
      <header className="spotify-header">
        <div className="logo">
          <svg viewBox="0 0 24 24" fill="white" width="32" height="32"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.54.659.3 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.84.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
        </div>
        <div className="center-nav">
          <button className="nav-btn"><svg viewBox="0 0 24 24" width="24" height="24" fill="white"><path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33z"></path></svg></button>
          <div className="search-bar">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#b3b3b3"><path d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.105l5.053 5.053a1 1 0 0 0 1.414-1.414l-5.053-5.053a9.141 9.141 0 0 0 2.105-5.907c0-5.14-4.226-9.279-9.407-9.279zm0 2c4.093 0 7.407 3.246 7.407 7.279s-3.314 7.279-7.407 7.279S3.126 14.651 3.126 10.558 6.44 3.279 10.533 3.279z"></path></svg>
            <input type="text" placeholder="어떤 콘텐츠를 감상하고 싶으세요?" />
          </div>
        </div>
        <div className="right-nav">
          <span style={{color: 'white', marginRight: '15px'}}>{userName}님</span>
          <a href="#" className="premium-link">Premium 지원</a>
          <a href="#" className="download-link">다운로드하기</a>
          <span>|</span>
          <button className="login-btn" onClick={handleLogout}>로그아웃</button>
        </div>
      </header>
      
      <div className="spotify-body">
        {/* 좌측 사이드바 */}
        <nav className="sidebar">
          <div className="sidebar-header">
            <h3><svg viewBox="0 0 24 24" width="24" height="24" fill="#b3b3b3"><path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"></path></svg> 내 라이브러리</h3>
            <button className="plus-btn"><svg viewBox="0 0 24 24" width="16" height="16" fill="#b3b3b3"><path d="M11.5 2v9.5H2v2h9.5V23h2v-9.5H23v-2h-9.5V2z"></path></svg></button>
          </div>
          
          <div className="library-card">
            <h4>첫 번째 플레이리스트를 만드세요.</h4>
            <p>어렵지 않아요. 저희가 도와드릴게요.</p>
            <button className="pill-btn">플레이리스트 만들기</button>
          </div>
          
          <div className="library-card">
            <h4>팔로우할 팟캐스트를 찾아보세요</h4>
            <p>새로운 에피소드에 대한 소식을 알려드릴께요.</p>
            <button className="pill-btn">팟캐스트 둘러보기</button>
          </div>
          
          <div className="sidebar-footer">
            <div className="footer-links">
              <a href="#">법률 정보</a>
              <a href="#">안전 및 개인정보 보호 센터</a>
              <a href="#">개인정보 처리방침</a>
              <a href="#">접근성</a>
              <a href="#">쿠키</a>
            </div>
          </div>
        </nav>
        
        {/* 메인 콘텐츠 영역 */}
        <main className="main-content">
          <section className="section">
            <div className="section-title">
              <h2>인기 상승 곡</h2>
              <a href="#" className="show-all">모두 표시</a>
            </div>
            <div className="cards-grid">
              <div className="card">
                <img src="https://picsum.photos/id/10/200/200" alt="Cover" />
                <h3>기쁨, 슬픔, 아름다운 마음</h3>
                <p>AKMU</p>
              </div>
              <div className="card">
                <img src="https://picsum.photos/id/11/200/200" alt="Cover" />
                <h3>Stick With You</h3>
                <p>투모로우바이투게더</p>
              </div>
              <div className="card">
                <img src="https://picsum.photos/id/12/200/200" alt="Cover" />
                <h3>STAY (with Justin Bieber)</h3>
                <p>The Kid LAROI, Justin Bieber</p>
              </div>
              <div className="card">
                <img src="https://picsum.photos/id/13/200/200" alt="Cover" />
                <h3>DAISIES</h3>
                <p>Justin Bieber</p>
              </div>
            </div>
          </section>
          
          <section className="section">
            <div className="section-title">
              <h2>추천 차트</h2>
              <a href="#" className="show-all">모두 표시</a>
            </div>
            <div className="cards-grid">
              <div className="card">
                <div className="chart-cover purple">인기곡<br/>글로벌</div>
                <h3>인기곡 글로벌</h3>
                <p>주간 음악 차트</p>
              </div>
              <div className="card">
                <div className="chart-cover orange">인기곡<br/>대한민국</div>
                <h3>인기곡 대한민국</h3>
                <p>주간 음악 차트</p>
              </div>
              <div className="card">
                <div className="chart-cover blue">Top 50<br/><span>GLOBAL</span></div>
                <h3>Top 50 글로벌</h3>
                <p>현재 가장 많이 재생된 트랙...</p>
              </div>
              <div className="card">
                <div className="chart-cover red">Top 50<br/><span>SOUTH KOREA</span></div>
                <h3>Top 50 대한민국</h3>
                <p>현재 가장 많이 재생된 트랙...</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
