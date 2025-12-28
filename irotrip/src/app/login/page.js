//   로그인 페이지 자체는 서버 컴포넌트로 둘 수 있습니다.
import LoginForm from '@/components/form/LoginForm'; 
import styles from './LoginPage.module.css';
import Link from 'next/link';

export default function LoginPage() {
    //  기존의 로그인 여부 확인 후 리다이렉트 로직은 미들웨어나 상위 레이아웃에서 처리하는 것이 더 좋습니다.
    //  여기서는 일단 로그인 폼만 렌더링하는 역할에 집중합니다.
    return (
        <div className={styles.forHeaderSpace}>
            <div className={styles.loginContainer}>
              <div className={styles.imageSection}>
                <img 
                    src="/loginImage/backgroundImage.png"
                    alt="Busan cityscape" 
                    className={styles.backgroundImage}
                />
          </div>

          <div className={styles.formSection}>
            <div className={styles.formContent}>
              <img src="loginImage/irotrip.png" alt="Irotrip" className={styles.bigLogo} />

              <h2 className={styles.subtitle}>로그인 / 회원가입</h2>
          
              <div className={styles.socialButtons}>
                <button 
                  className={styles.socialBtn}
              //   onClick={() => handleSocialLogin('Google')}
            >
                    <img src="/loginImage/googleIcon.svg" alt="GoogleIcon" className={styles.socialIcon} />
                        Google 계정으로 계속하기
                  </button>
            
            <button 
              className={styles.socialBtn}
            //   onClick={() => handleSocialLogin('Naver')}
            >
            <img src="/loginImage/naverIcon.svg" alt="NaverIcon" className={styles.socialIcon} />
              Naver 계정으로 계속하기
            </button>
            
            <button 
              className={styles.socialBtn}
            //   onClick={() => handleSocialLogin('Apple')}
            >
            <img src="/loginImage/appleIcon.png" alt="AppleIcon" className={styles.socialIcon} />
              Apple 계정으로 계속하기
            </button>
            <Link href="/register">
            <button 
              className={styles.socialBtn}
            //   onClick={() => handleSocialLogin('Email')}
            >
            <img src="/loginImage/emailIcon.png" alt="emailIcon" className={styles.socialIcon} />
              이메일로 계속하기
            </button>
            </Link>
          </div>
          
          <div className={styles.divider}>
            <span>OR</span>
          </div>
          
          <form className={styles.loginForm}>
            <div className={styles.formGroup}>
              <LoginForm/>
            </div>
            <a href="#" className={styles.forgotPassword}>아이디/비밀번호 찾기</a>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
};