import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* 상단 영역 */}
      <div className={styles.topSection}>
        <div className={styles.logoArea}>
          <Image
            src="/Main/Logo.png"
            alt="IROTRIP 로고"
            width={224}
            height={149}
            priority
            className={styles.logoImg}
          />
        </div>

        <div className={styles.centerTextArea}>
          <p>© 2025 IROTRIP Inc. | 고상진, 박지영, 이찬주, 김정우, 김선준, 여예람</p>
          <p>서울특별시 동대문구 고산자로 32길 78</p>
          <p>irotrip6@gmail.com</p>
        </div>
      </div>

      {/* 하단 영역 */}
      <div className={styles.bottomSection}>
        <div className={styles.leftText}>
          <p>이용약관 | 개인정보처리방침 | 고객지원 | 1:1 문의</p>
        </div>

        <div className={styles.rightText}>
          <p>Copyright © IROTRIP. ALL Right Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
