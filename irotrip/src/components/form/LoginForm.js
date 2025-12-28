"use client";

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from 'next/navigation';
import { callLoginAPI } from '../../apis/UserAPICalls';
import { resetLoginUser } from "../../modules/UserModule";
import styles from '../../app/login/LoginPage.module.css';

function LoginForm() {
    
    const router = useRouter();
    const dispatch = useDispatch();
    const result = useSelector(state => state.userReducer);

    const [loginStatus, setLoginStatus] = useState(false);

    useEffect(() => {
        setLoginStatus(!!localStorage.getItem('isLogin'));
    }, [result]);

    const [loginInfo, setLoginInfo] = useState({
        email: '',
        password: ''
    });

    const onChangeHandler = (e) => {
        setLoginInfo({
            ...loginInfo,
            [e.target.name]: e.target.value
        });
    }

    const onClickHandler = () => {
        dispatch(callLoginAPI(loginInfo));
    }

    useEffect(() => {
        if(result?.error) {
            alert('아이디와 비밀번호를 확인해주세요');
            setLoginInfo({
                email: '',
                password: ''
            });
            dispatch(resetLoginUser());
        } else if(loginStatus) {
            router.push('/');
        }
    }, [result, loginStatus, dispatch, router]);

return (
        <>
            <label style={{ 
                // ... (Email label 스타일) ...
            }}>
                Email
            </label>
            <input 
                type="text" 
                name="email"
                placeholder="name@host.com"
                value={loginInfo.email} 
                onChange={onChangeHandler}
                className={styles.formInput}
                style={{ 
                    borderRadius: '8px 8px 0 0', // 위쪽만 둥글게
                    marginBottom: '0' // 아래 input과 붙이기
                }}
            />

            <input 
                type="password" 
                name="password"
                placeholder="비밀번호를 입력하세요"
                value={loginInfo.password} 
                onChange={onChangeHandler}
                autoComplete="off"
                className={styles.formInput}
                style={{ 
                    borderRadius: '0 0 8px 8px', // 아래쪽만 둥글게
                    borderTop: 'none' // 위쪽 테두리 제거 (겹치지 않게)
                }}
            />

            {/* ✨ 수정: className={styles.loginBtn}을 적용하고 간격(marginTop) 추가 */}
            <button 
                type="submit" // 폼 제출 버튼으로 설정 (page.js의 <form> 태그가 처리)
                onClick={ onClickHandler }
                className={styles.loginBtn} // page.js의 로그인 버튼 스타일 적용
                style={{ marginTop: '16px' }} // 입력란과 버튼 사이 간격 확보
            >
                로그인
            </button>
        </>
    );
}

export default LoginForm;