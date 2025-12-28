"use client";

import { useEffect, useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from 'next/navigation';
import { useDispatch } from "react-redux";
import { resetLoginUser } from "../modules/UserModule";
import styles from "./Header.module.css";

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const dispatch = useDispatch();

    // localStorage는 브라우저에만 존재하므로 useEffect로 클라이언트 마운트 후 확인
    const [loginStatus, setLoginStatus] = useState(false);

    useEffect(() => {
        setLoginStatus(!!localStorage.getItem('isLogin'));
    }, [pathname]); // 페이지 이동 시마다 로그인 상태 재확인

    // 로그아웃 핸들러
    const logoutHandler = () => {
        localStorage.removeItem('isLogin');
        dispatch(resetLoginUser());
        window.location.href = '/';
    };

    return (
        <header className={styles.header}>
            {/* 좌측 로고 */}
            <div className={styles.logoArea}>
                <Link href="/" passHref>
                    <Image
                        src="/Main/Logo.png"
                        alt="IROTRIP 로고"
                        width={224}
                        height={149}
                        priority
                        className={styles.logo}
                    />
                </Link>
            </div>

            {/* 우측 메뉴 */}
            <nav className={styles.nav}>
                <Link href="/travelRecommand" className={styles.link}>
                    여행지
                </Link>
                <Link href="/community" className={styles.link}>
                    커뮤니티
                </Link>
                
                {!loginStatus ? (
                    <Link href="/login" className={styles.link}>
                        로그인
                    </Link>
                ) : (
                    <button onClick={logoutHandler} className={styles.link}>
                        로그아웃
                    </button>
                )}

                <Link href="/myPage" passHref>
                    <Image
                        src="/Main/MyPage.png"
                        alt="마이페이지"
                        width={38}
                        height={38}
                        className={styles.mypageIcon}
                    />
                </Link>
            </nav>
        </header>
    );
}