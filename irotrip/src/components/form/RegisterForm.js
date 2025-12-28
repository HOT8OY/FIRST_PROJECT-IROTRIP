"use client";

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { callRegisterAPI } from '../../apis/UserAPICalls';
import { resetRegisterStatus } from '../../modules/UserModule';
import styles from '../../app/register/RegisterPage.module.css';

const YEAR = new Date().getFullYear();
const GENDERS = ['-- 선택 --', '남성', '여성', '공개 안 함'];
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

function RegisterForm() {
    const router = useRouter();
    const dispatch = useDispatch();
    const registerResult = useSelector(state => state.userReducer?.registerResult);

    const [userInfo, setUserInfo] = useState({
        email: '',
        password: '',
        passwordConfirm: '',
        userName: '',
        gender: GENDERS[0],
        birthYear: '',
        birthMonth: MONTHS[0],
        isRequiredChecked: false,
        isOptionalChecked: false
    });
    
    const [passwordMatch, setPasswordMatch] = useState(true);

    const onChangeHandler = (e) => {
        const { name, value, type, checked } = e.target;
        setUserInfo(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    useEffect(() => {
        if (userInfo.passwordConfirm === '') {
            setPasswordMatch(true);
            return;
        }
        setPasswordMatch(userInfo.password === userInfo.passwordConfirm);
    }, [userInfo.password, userInfo.passwordConfirm]);

    const onClickHandler = () => {
        if (!passwordMatch) {
            alert('비밀번호가 일치하지 않습니다.');
            return;
        }
        if (!userInfo.isRequiredChecked) {
            alert('필수 약관에 동의해야 합니다.');
            return;
        }

        const dataToSend = {
            email: userInfo.email,
            password: userInfo.password,
            userName: userInfo.userName,
            gender: userInfo.gender === '-- 선택 --' ? null : userInfo.gender,
            birthYear: userInfo.birthYear ? parseInt(userInfo.birthYear) : null,
            birthMonth: userInfo.birthMonth,
            role: 'user', 
            image: null
        };
        
        dispatch(callRegisterAPI(dataToSend));
    };

    useEffect(() => {
        if (registerResult) {
            alert('회원가입이 완료되었습니다!');
            dispatch(resetRegisterStatus());
            router.push('/');
        }
    }, [registerResult, dispatch, router]);

    return (
        <div className={styles.registerCard}>
            <div className={styles.last}>
            <img src="loginImage/smallLogo.png" alt="Irotrip" className={styles.smallLogo}/>
            <h2 className={styles.subtitle}>IROTRIP에 오신 것을 환영합니다</h2>
            </div>

            {/* 이메일 */}
            <div className={styles.formGroup}>
                <label className={styles.formLabel}>이메일*</label>
                <input 
                    type="email" 
                    name="email" 
                    value={userInfo.email} 
                    onChange={onChangeHandler}
                    placeholder="name@host.com"
                    className={styles.formInput}
                />
            </div>

            {/* 비밀번호 */}
            <div className={styles.formGroup}>
                <label className={styles.formLabel}>비밀번호*</label>
                <input 
                    type="password" 
                    name="password" 
                    value={userInfo.password} 
                    onChange={onChangeHandler}
                    placeholder="비밀번호를 입력하세요"
                    className={styles.formInput}
                />
            </div>

            {/* 비밀번호 확인 */}
            <div className={styles.formGroup}>
                <label className={styles.formLabel}>비밀번호 확인*</label>
                <input 
                    type="password" 
                    name="passwordConfirm" 
                    value={userInfo.passwordConfirm} 
                    onChange={onChangeHandler}
                    placeholder="비밀번호를 다시 입력하세요"
                    className={styles.formInput}
                />
                {!passwordMatch && <p className={styles.errorText}>비밀번호가 일치하지 않습니다.</p>}
            </div>

            {/* ✨ 변경: 닉네임과 성별을 한 줄에 배치 */}
            <div className={styles.formRow}>
                {/* 닉네임 */}
                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>닉네임*</label>
                    <input 
                        type="text" 
                        name="userName" 
                        value={userInfo.userName} 
                        onChange={onChangeHandler}
                        placeholder="닉네임을 입력하세요"
                        className={styles.formInput}
                    />
                </div>

                {/* 성별 */}
                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>성별*</label>
                    <select 
                        name="gender" 
                        value={userInfo.gender} 
                        onChange={onChangeHandler}
                        className={styles.formSelect}
                    >
                        {GENDERS.map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* ✨ 변경: 생년월일을 한 줄에 배치 */}
            <div className={styles.formGroup}>
                <label className={styles.formLabel}>생년월일</label>
                <div className={styles.formRow} style={{ marginBottom: 0 }}>
                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>년*</label>
                        <input 
                            type="number" 
                            name="birthYear" 
                            value={userInfo.birthYear} 
                            onChange={onChangeHandler} 
                            placeholder="예) 2004"
                            min={1900}
                            max={YEAR}
                            className={styles.formInput}
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>월</label>
                        <select 
                            name="birthMonth" 
                            value={userInfo.birthMonth} 
                            onChange={onChangeHandler}
                            className={styles.formSelect}
                        >
                            {MONTHS.map(m => (
                                <option key={m} value={m}>{m}월</option>
                            ))}
                        </select>
                    </div>
                </div>
                <p className={styles.infoText}>
                    생년월을 선택하시면 해당 월을 기준으로 <u>앞뒤 1개월</u>까지 사용 가능한 AI 플래너 2회 무료 이용권을 지급해드립니다.
                </p>
            </div>

            {/* 약관 동의 */}
            <div className={styles.checkboxSection}>
                <h3 className={styles.sectionTitle}>필수 항목</h3>
                <label className={styles.checkboxLabel}>
                    <input 
                        type="checkbox" 
                        name="isRequiredChecked" 
                        checked={userInfo.isRequiredChecked} 
                        onChange={onChangeHandler} 
                    />
                    <span><u>개인정보 처리방침</u>에 따른 내 개인 정보 수집 및 사용</span>
                </label>

                <h3 className={styles.sectionTitle} style={{ marginTop: '16px' }}>선택 항목</h3>
                <label className={styles.checkboxLabel}>
                    <input 
                        type="checkbox" 
                        name="isOptionalChecked" 
                        checked={userInfo.isOptionalChecked} 
                        onChange={onChangeHandler} 
                    />
                    <span><u>여행 통계 작성 및 맞춤형 추천 목적 </u>으로 하는 내 개인정보 수집 및 이용에 동의합니다.<br/>
                    (동의하지 않을 경우, 추천 여행지 목록은 전 연령을 기준으로 작성됩니다.)</span>
                </label>
            </div>

            <button 
                onClick={onClickHandler}
                disabled={!userInfo.email || !userInfo.password || !userInfo.userName || !passwordMatch || !userInfo.isRequiredChecked}
                className={styles.submitBtn}
            >
                계정 만들기
            </button>
        </div>
    );
}

export default RegisterForm;