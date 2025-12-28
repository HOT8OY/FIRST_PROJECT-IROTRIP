import { request } from '@/apis/Api';
import Link from 'next/link';
import styles from './travelDetail.module.css';

// 2. (중요) 서버 컴포넌트에서 데이터를 가져오는 함수
// json-server는 /locations/101 처럼 ID로 직접 조회가 가능합니다.
async function getLocationData(id) {
    try {
        const location = await request('GET', `/travelLocations/${id}`);
        return location;
    } catch (error) {
        console.error("Failed to fetch location:", error);
        return null; // 에러 발생 시 null 반환
    }
}


// 3. 페이지 컴포넌트
export default async function TravelDetailPage({ params }) {
    // params.id 는 URL의 [id] 부분(예: "101")을 의미합니다.
    const id = params.id;
    const location = await getLocationData(id);
    // 4. location 데이터를 찾지 못한 경우
    if (!location) {
        return (
            <div className={styles.notFoundContainer}>
                <h1 className={styles.notFoundTitle}>요청하신 여행지 정보를 찾을 수 없습니다.</h1>
                <Link href="/travelRecommand" className={styles.backLink}>
                    추천 페이지로 돌아가기
                </Link>
            </div>
        );
    }

    // 5. 데이터를 찾은 경우, 상세 내용 렌더링
    return (
        <div className={styles.pageContainer}>
            <Link href="/travelRecommand" className={styles.backLink}>
                <span>←</span> 추천 페이지로 돌아가기
            </Link>

            <div className={styles.contentWrapper}>
                <div className={styles.imageWrapper}>
                    <img src={location.image?.[0]} alt={location.name} className={styles.mainImage} />
                </div>

                <div className={styles.detailsContainer}>
                    <h1 className={styles.title}>{location.name}</h1>
                    
                    <div className={styles.infoGrid}>
                        <span className={styles.infoLabel}>🏠</span> <span className={styles.infoValue}>{location.address}</span>
                        <span className={styles.infoLabel}>🚘</span> <span className={styles.infoValue}>{location.parking}</span>
                        <span className={styles.infoLabel}>🕓</span> <span className={styles.infoValue}>{location.time}</span>
                        <span className={styles.infoLabel}>📞</span> <span className={styles.infoValue}>{location.phone}</span>
                        <span className={`${styles.infoLabel} ${styles.heartIcon}`}>❤</span> <span className={styles.infoValue}>{location.like}</span>
                    </div>

                    <div className={styles.tagContainer}>
                        {location.tags?.map((tag, index) => (
                            <span key={index} className={styles.tag}>
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* 리뷰 섹션 */}
            {location.reviews && location.reviews.length > 0 && (
                <div className={styles.reviewsContainer}>
                    <h2 className={styles.reviewsTitle}>방문자 리뷰</h2>
                    <div className={styles.reviewList}>
                        {location.reviews.map((review, index) => (
                            <div key={index} className={styles.reviewItem}>
                                <div className={styles.reviewHeader}>
                                    <span className={styles.reviewAuthor}>{review.user} {review.avatar} {review.date}</span>
                                    {review.score && (
                                        <span className={styles.reviewRating}>
                                            {'★'.repeat(review.score)}{'☆'.repeat(5 - review.score)}
                                        </span>
                                    )}
                                </div>
                                <p className={styles.reviewComment}>{review.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {(!location.reviews || location.reviews.length === 0) && (
                <div className={styles.reviewsContainer}>
                    <h2 className={styles.reviewsTitle}>방문자 리뷰</h2>
                    <p className={styles.reviewComment}>방문자 리뷰가 없습니다.</p>
                </div>
            )}
        </div>
    );
}