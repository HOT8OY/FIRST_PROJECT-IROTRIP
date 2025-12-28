'use client'
import Link from "next/link"
import style from "./travel.module.css"
import { useState } from "react";
export default function TravelItem({travel}){
    const [isLiked, setIsLiked] = useState(false);
    const [isFavorited, setIsFavorited] = useState(false);

    const handleFavoriteClick = (e) => {
      e.preventDefault(); // 링크 이동을 막습니다.
      e.stopPropagation(); // 이벤트 버블링을 막습니다.
      setIsFavorited(!isFavorited); // '즐겨찾기' 상태를 반전시킵니다.
    };
    const handleLikeClick = (e) => {
      e.preventDefault(); // 링크 이동을 막습니다.
      e.stopPropagation(); // 이벤트 버블링을 막습니다.
      setIsLiked(!isLiked); // '좋아요' 상태를 반전시킵니다.
    };

    return(
        <Link href={`/travel/${travel.id}`} className={style.locationCard}>
            <div className={style.cardImageWrapper}>
                <img src={travel.image[0] ? travel.image[0] : null} alt={travel.name} className={style.cardImage} />
                
                {/* 아이콘 버튼 영역 */}
                <div className={style.cardIcons}>
                <button className={`${style.iconBtn} ${style.starIcon} ${isFavorited ? style.favorited : ''}`} onClick={handleFavoriteClick} aria-label="즐겨찾기">
                    {/* SVG, 폰트 아이콘 또는 이모지 사용 */}
                    ★
                </button>
                <button className={`${style.iconBtn} ${style.heartIcon} ${isLiked ? style.liked : ''}`} onClick={handleLikeClick}aria-label="좋아요">
                    {/* SVG, 폰트 아이콘 또는 이모지 사용 */}
                    ❤
                </button>
                </div>
            </div>
            
            <div className={style.cardInfo}>
                <h3 className={style.cardTitle}>{travel.name}</h3>
                <p className={style.cardSubtitle}>{travel.address}</p>
            </div>
            </Link>
    )
}