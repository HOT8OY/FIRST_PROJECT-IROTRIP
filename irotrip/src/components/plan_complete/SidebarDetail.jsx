'use client'
import { useEffect, useState } from 'react';
import styles from './sidebarDetail.module.css';
import { request } from "@/apis/Api"
export default function SidebarDetail({ tripData, onClose }) {

  // 💡 1. 유효성 검사: tripData가 null이거나 undefined일 경우 렌더링하지 않고 즉시 종료
  if (!tripData) {
    console.log("SidebarDetail: tripData가 null입니다. 렌더링 생략.");
    return null;
  }

  const [isLoading, setIsLoading] = useState(false); // 로딩 중인지
  const [error, setError] = useState(null); // 에러 상태
  const [travelPlace, setTravelPlace] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Assuming your json-server has these endpoints
        const d = await request('get', '/travelLocations');
        setTravelPlace(d);
      } catch (err) {
        setError('데이터를 불러오는 데 실패했습니다.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (travelPlace.length === 0) {
    return <div>{isLoading ? '로딩 중...' : '데이터를 찾을 수 없습니다.'}</div>;
  }



  // 💡 이미지에 표시된 데이터 속성 추출
  const {
    name,
    id,
    address,
    image,
    category,
    time,
  } = tripData;

  const foundDetails = travelPlace.find(item => item.id === String(id));
  const { parking, phone, tags, reviews, call } = foundDetails;

  // 1. tripItemData의 ID를 사용하여 travelPlaceData에서 상세 정보를 검색합니다.

  //상태 관리(선택된 장소, )
  return (
    // sidebarDetailOpen 클래스가 적용된 Wrapper div (PlanComplete.jsx) 내부에 위치
    <div className={styles.sidebarDetailContainer}>
      {isLoading &&
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "red", fontSize: "20px" }}>로딩 중...</p>
        </div>
      }
      {error && <p>{error}</p>}



      {/* 1. 고정되는 상단 영역 (이미지, 제목, 정보 아이콘) */}
      <div className={styles.topSection}>

        {/* 배경 이미지 */}
        <div className={styles.imageWrapper}>
          <img
            src={image || '/PlanComplete/default_image.jpg'} // 실제 이미지 경로
            alt={name}
            className={styles.mainImage}
          />
        </div>

        {/* 닫기 버튼 */}
        <button className={styles.closeButton} onClick={onClose}>
          <img src='/PlanComplete/sidebarDetail_close.png' />
        </button>

        {/* 컨텐츠 (이미지 위쪽/아래쪽 분리를 위해 별도 div로 감싸는 것이 좋습니다.) */}
        <div className={styles.contentWrapper}>

          {/* 카테고리 (이미지 상단/왼쪽 위치) */}
          <span className={styles.categoryBadge}>{category || "관광지"}</span>

          {/* 제목 및 주소 */}
          <h2 className={styles.detailTitle}>{name || "여행지 이름"}</h2>
          <p className={styles.address}>{address || "주소 정보"}</p>

          {/* 정보 아이콘 섹션 */}
          <div className={styles.infoIcons}>
            <div className={styles.infoItem}>
              <img src='/PlanComplete/sidebarDetail_parking.png' alt="주차" />
              <span>{parking === true ? "주차 가능" : "주차 불가"}</span>
            </div>
            <div className={styles.infoItem}>
              <img src='/PlanComplete/sidebarDetail_time.png' alt="이용 시간" />
              <span>{time || '10:00 ~ 19:00'}</span>
            </div>
            <div className={styles.infoItem}>
              <img src='/PlanComplete/sidebarDetail_call.png' alt="전화" />
              <span>{call || '064-728-3988'}</span>
            </div>
            <div className={styles.infoItem}>
              <img src='/PlanComplete/sidebarDetail_shere.png' alt="공유" />
              <span>공유하기</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.heartCount}>❤ {273}</span> {/* 좋아요 수 */}
            </div>
          </div>

          {/* 해시태그 */}
          <div className={styles.tagSection}>
            {tags.map((tag, index) => (
              <button key={index} className={styles.tagButton}>{tag}</button>
            ))}
          </div>

          <div className={styles.divider}></div> {/* 구분선 */}

        </div> {/* end contentWrapper */}
      </div> {/* end topSection */}

      {/* 3. 리뷰 섹션에 클래스 적용 */}
      {/* reviews 배열이 존재할 때만 렌더링합니다. */}
      {reviews.length > 0 && (
        <div className={styles.reviewScrollArea}>
          <h3 className={styles.reviewTitle}>💬 여행 talks</h3>

          {/* 💡 수정된 부분: tripData.reviews 배열을 직접 map합니다. */}
          {reviews.map((review) => (
            // 4. 개별 리뷰 항목에 클래스 적용
            <p key={review.id} className={styles.reviewItem}>
              <span className={styles.reviewIcon}>⭐</span>
              <strong className={styles.reviewUser}>**{review.user}**</strong>
              <span className={styles.reviewContent}>: {review.content}</span>
              <span className={styles.reviewDate}> ({review.date})</span>
            </p>
          ))}
          {/* 리뷰가 많을 경우 "더 보기" 또는 무한 스크롤 구현 가능 */}
        </div>
      )}

    </div>
  );
}
