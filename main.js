function navigateTo(url) {
    window.location.href = url;
}

function handleSignup(event) {
    event.preventDefault(); // 폼의 기본 제출(새로고침) 동작을 막습니다.

    // 1. 폼의 각 입력 필드 값 가져오기
    const lastName = document.getElementById('lastName').value;
    const firstName = document.getElementById('firstName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // 2. 비밀번호 확인
    if (password !== confirmPassword) {
        alert("비밀번호가 일치하지 않습니다.");
        return;
    }

    // 3. 데이터를 객체 형태로 구성
    const userInfo = {
        lastName: lastName,
        firstName: firstName,
        email: email,
        password: password // 실제 보안상 비밀번호 평문 저장은 좋지 않으나 예제로서 저장합니다.
    };

    // 4. 로컬 스토리지에 데이터 저장 (email을 각각 다른 키로 사용)
    localStorage.setItem(email, JSON.stringify(userInfo));

    alert("회원가입 완료! 데이터가 localStorage에 저장되었습니다.");

    // 옵션: 저장 후 로그인 페이지로 이동
    // navigateTo('login.html');
}

function handleLogin(event) {
    event.preventDefault(); // 폼 기본 제출 동작(새로고침) 방지

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // 로컬 스토리지에서 가입된 데이터 조회
    const storedData = localStorage.getItem(email);

    if (!storedData) {
        alert("해당 이메일로 가입된 계정이 없습니다.");
        return;
    }

    // JSON 문자열을 원래의 객체로 변환
    const userInfo = JSON.parse(storedData);

    // 비밀번호 비교
    if (userInfo.password !== password) {
        alert("비밀번호가 일치하지 않습니다.");
        return;
    }

    // 로그인 성공 시 대시보드 화면으로 이동
    alert(userInfo.firstName + "님 환영합니다!");
    navigateTo('dashboard.html');
}
