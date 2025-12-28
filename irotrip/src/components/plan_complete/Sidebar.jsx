'use client'
import React, { useEffect, useMemo, useState } from 'react';
import styles from './sidebar.module.css';
import TripItem from './TripItem';
import { request } from "@/apis/Api"

// request 함수는 외부에서 정의되었다고 가정합니다.

export default function Sidebar({ onTripSelect }) { // 💡 request를 props로 받거나 import 했다고 가정

    // **********************************
    // 1. 상태 정의: planComplete의 초기값은 데이터가 로드될 때까지 null로 설정하는 것이 안전합니다.
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [planComplete, setplanComplete] = useState(null); // 초기값을 null로 변경
    const [activeDayKey, setActiveDayKey] = useState(null); // 활성화된 DAY 키 상태

    // **********************************
    // 2. 데이터 패칭 로직
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // 1. /planComplete 엔드포인트에서 데이터 d를 가져옵니다. 
                //    (d = { "userId": { tripSummary: {...}, ... } })
                const d = await request('get', '/planComplete');
                
                // 2. 💡 중요 수정: "userId" 키를 통해 실제 사용자 데이터에 접근합니다.
                //    만약 실제 사용자 ID 변수(예: loggedInUserId)가 있다면 그 값을 사용해야 합니다.
                //    여기서는 JSON에 있는 "userId" 키를 사용합니다.
                const userData = d.userId; 

                if (userData) {
                    setplanComplete(userData); 

                    // 3. activeDayKey 초기화: 데이터를 가져온 후 바로 실행합니다.
                    const keys = Object.keys(userData.travelData || {}).sort();
                    if (keys.length > 0) {
                        setActiveDayKey(keys[0]);
                    }
                } else {
                    // 데이터는 가져왔으나 사용자 ID에 해당하는 데이터가 없는 경우
                    setplanComplete(null);
                }

            } catch (err) {
                setError('데이터를 불러오는 데 실패했습니다.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [request]);

    
    // **********************************
    // 3. DAY 키 목록 생성 (useMemo로 메모이제이션)
    const daykeys = useMemo(() => {
        // 💡 planComplete가 null이 아닐 때만 Object.keys를 호출
        if (!planComplete) return [];
        
        // 💡 옵셔널 체이닝과 기본값 설정으로 안전하게 접근
        return Object.keys(planComplete.travelData || {}).sort(); 
    }, [planComplete]);


    // **********************************
    // 4. 로딩 및 데이터 없음 처리
    // planComplete가 null이거나, 로딩 중이거나, 로딩이 끝났는데도 데이터가 비어있을 때
    if (!planComplete) {
        return <div>{isLoading ? '로딩 중...' : '데이터를 찾을 수 없습니다.'}</div>;
    }

    // 💡 이제 planComplete는 객체임을 보장받습니다.
    const dayTripSummary = planComplete.tripSummary || {};
    const dayTripList = planComplete.travelData || {};

    // **********************************
    // 5. DAY 탭 클릭 핸들러 (변경 없음)
    const handleDayClick = (daykey) => {
        setActiveDayKey(daykey);
    }


    return (
        <div className={styles.sidebarContainer}>
            {/* 1. Trip Summary 영역 */}
            <div className={styles.infoWrapper}>
                <div className={styles.header}>
                    <h1 className={styles.title}>두번째고향님을 위한 여행코스</h1>
                    <button className={styles.privateButton}>비공개</button>
                </div>

                <div className={styles.summary}>
                    {/* 💡 dayTripSummary가 빈 객체여도 안전하게 접근 */}
                    <p className={styles.recommendText}>총 {dayTripSummary['recommendCount'] || 0}개의 여행지/음식점/카페 추천했어요!</p>
                    <div className={styles.likeShareBox}>
                        <div className={styles.likeInfo}>
                            <span className={styles.heartIcon}><img src='/PlanComplete/sidebar_like.png' alt='Like' /></span> {dayTripSummary['likeCount'] || 0} | {dayTripSummary['joinCount'] || 0}명 참여
                        </div>
                        <span className={styles.shareIcon}><img src='/PlanComplete/sidebarDetail_shere.png' alt='Share' /></span>
                    </div>
                </div>

                <div className={styles.mainCard}>
                    {/* 날짜 정보 섹션 */}
                    <div className={styles.dateSection}>
                        <div className={styles.dateBox}>
                            <span className={styles.dateLabel}>시작일</span>
                            <span className={styles.dateValue}>{dayTripSummary['startDate'] || 'N/A'}</span>
                        </div>
                        <div className={styles.dateSeparator}></div>
                        <div className={styles.dateBox}>
                            <span className={styles.dateLabel}>종료일</span>
                            <span className={styles.dateValue}>{dayTripSummary['endDate'] || 'N/A'}</span>
                        </div>
                    </div>

                    {/* 추가 정보 섹션 */}
                    <div className={styles.detailsSection}>
                        <div className={styles.detailItem}>
                            <span className={styles.detailLabel}>여행지</span>
                            <span className={styles.detailValue}>{dayTripSummary['location'] || 'N/A'}</span>
                        </div>
                        <div className={styles.detailItem}>
                            <span className={styles.detailLabel}>게스트</span>
                            <span className={styles.detailValue}>{dayTripSummary['guestCount'] || 0}명</span>
                        </div>
                        <div className={styles.detailItem}>
                            <span className={styles.detailLabel}>총거리</span>
                            <span className={styles.detailValue}>{dayTripSummary['totalDistance'] || 'N/A'}</span>
                        </div>
                    </div>

                    {/* 해시태그 섹션 (데이터 기반 렌더링으로 변경 필요) */}
                    <div className={styles.tagSection}>
                        {/* 💡 실제 데이터의 태그를 사용하려면 여기에 매핑 로직 추가 필요 */}
                        <button className={styles.tag}># 우정여행</button>
                        <button className={styles.tag}># 먹거리</button>
                        <button className={styles.tag}># 바다</button>
                    </div>
                </div>
            </div>

            {/* 2. DAY 탭 및 목록 영역 */}
            <div className={styles.container}>
                <div className={styles.header}>
                    <div className={styles.dayTabs}>
                        {daykeys.map((daykey, index) => (
                            <React.Fragment key={daykey} >
                                <span onClick={() => handleDayClick(daykey)} className={daykey === activeDayKey ? styles.dayActive : ''}>
                                    {daykey.replace('DAY', 'DAY ')}
                                </span>
                                {index < daykeys.length - 1 && <span className={styles.separator}> | </span>}
                            </React.Fragment>
                        ))}
                    </div>
                    <button className={styles.editButton}>일정 수정</button>
                </div>

                {/* 목록 렌더링 */}
                {/* 💡 styles.reviewScrollArea 대신 styles.listWrapper 사용 권장 (CSS 파일 확인) */}
                <div className={styles.listWrapper}> 
                    {dayTripList[activeDayKey]?.map((tripItem, index) => (
                        <TripItem
                            key={index}
                            number={index + 1}
                            tripItem={tripItem}
                            onTripSelect={onTripSelect}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}