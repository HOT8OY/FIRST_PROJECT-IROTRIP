import React from 'react';
import styles from './sidebar.module.css';

const SaveIcon = () => <span className={styles.saveIcon}><img src='/PlanComplete/sidebar_save.png' /></span>;

// item과 number를 props로 받습니다.
export default function TripItem({ number, tripItem, onTripSelect }) {
  // item의 속성들을 바로 사용합니다.
  const { name, category, description, detail, image } = tripItem;

  // 💡 클릭 이벤트 핸들러 정의
  const handleItemClick = () => {
    // 부모(PlanComplete)의 상태를 변경하는 함수 호출
    onTripSelect(tripItem);
    console.log(tripItem);
    console.log(`[TripItem] ${tripItem.name} 클릭됨`);
  };
  return (
    <div className={styles.tripItemBox} onClick={handleItemClick}>
      {/* 1. 순번 섹션: props로 받은 number 사용 */}
      <div className={styles.number}>{number}</div>

      {/* 2. 주 내용 섹션 */}
      <div className={styles.tripItemContent}>

        <div className={styles.imageAndText}>

          {/* 사진 영역 */}
          <div className={styles.imageWrapper}>
            <img src={image} alt={name} className={styles.image} />
          </div>

          {/* 텍스트 영역 */}
          <div className={styles.textContainer}>
            {/* 카테고리 */}
            <span className={styles.categoryBadge}>{category}</span>

            {/* 제목 */}
            <div className={styles.title}>{name}</div>

            {/* 설명 */}
            <div className={styles.description}>{description}</div>

            {/* 주소 */}
            <div className={styles.address}>{detail}</div>
          </div>
        </div>

        {/* 2-2. 저장 아이콘 */}
        <div className={styles.iconWrapper}>
          <SaveIcon />
        </div>

      </div>
    </div>
  );
}