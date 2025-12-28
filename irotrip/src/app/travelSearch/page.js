'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { request } from '../../apis/Api';
import Link from 'next/link';
import styles from './travelSearch.module.css';
import TravelItem from "@/components/travel/travelItem/travelItem.jsx";

// 2. 가중치 점수 정의 (이름 10점, 주소 3점, 지역 1점)
const WEIGHTS = {
    NAME: 7,
    ADDRESS: 3,
    LOCATION: 1,
    OTHER: 0.1,
    TAG: 2,
    CATEGORY: 5,
    PARKING: 2
};

export default function TravelSearchComponent() {
    // 3. State 정의
    const [allLocations, setAllLocations] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [inputValue, setInputValue] = useState(''); // 사용자 입력을 관리하는 state
    const [searchTerm, setSearchTerm] = useState(''); 


    const isComposing = useRef(false);

    useEffect(() => {
        const fetchAllData = async () => {
            setIsLoading(true);
            try {
                const data = await request('GET', '/travelLocations');
                setAllLocations(data);
            } catch (err) {
                console.error("데이터 로드 실패", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAllData();
    }, []);

    const handleChange = (e) => {
        setInputValue(e.target.value);
    };
    // const handleCompositionStart = () => {
    //     isComposing.current = true;
    // };

    // const handleCompositionEnd = (e) => {
    //     isComposing.current = false;
    //     setInputValue(e.target.value); // 조합 완료 후 최종 값으로 업데이트
    // };

    // inputValue가 변경될 때마다 검색 실행 (디바운싱 효과)
    useEffect(() => {
        if (inputValue.length <= 1){
            setSearchTerm(inputValue);
            return;
        }

        const timer = setTimeout(() => {
            setSearchTerm(inputValue);
        }, 200); // 200ms 디바운스

        return () => clearTimeout(timer);
    }, [inputValue]);

    // 5. (핵심) useMemo를 사용한 가중치 검색 로직
    const filteredResults = useMemo(() => {
        // 검색어를 소문자로 바꾸고 공백 제거
        const lowerSearchTerm = searchTerm.toLowerCase();
        const strings = lowerSearchTerm.split(' ')
        .filter(string => string.length > 0); // 공백이 여러 개일 경우 빈 문자열 제거

        // 6. 검색어가 없으면 빈 배열 반환
        if (!lowerSearchTerm) {
            return [];
        }
        if (lowerSearchTerm.includes("주차")) {
            // "주차 가능"인 항목만 필터링하여 바로 반환
            return allLocations.filter(searchLocation => 
                searchLocation.parking.includes("주차 가능")
            );
        }

        // 7. 점수 계산 (map)
        const scoredLocations = allLocations.map(searchLocation => {
            let score = 0;
            // 검색할 필드들도 소문자로 변경 (데이터가 null일 수 있으므로 ?. 사용)
            const name = searchLocation.name?.toLowerCase() || '';
            const address = searchLocation.address?.toLowerCase() || '';
            const location = searchLocation.location?.toLowerCase() || '';
            const other = searchLocation.other || [];
            const tags = searchLocation.tags || [];
            const category = searchLocation.category?.toLowerCase() || '';
            const parking = searchLocation.parking?.toLowerCase() || '';

            // 8. 가중치에 따라 점수 부여
            for (const string of strings) {
                // 이름에 토큰이 포함되면 점수 추가
                if (name.includes(string)) {
                    score += WEIGHTS.NAME; // 7
                }
                // 주소에 토큰이 포함되면 점수 추가
                if (address.includes(string)) {
                    score += WEIGHTS.ADDRESS; // 3
                }
                if (location.includes(string)) {
                    score += WEIGHTS.LOCATION; // 1
                }

                other.forEach(otherString => {
                    if (otherString.toLowerCase().includes(string)) {
                        score += WEIGHTS.OTHER; // 0.1
                    }
                });
                
                tags.forEach(tag => {
                    if (tag.toLowerCase().includes(string)) {
                        score += WEIGHTS.TAG; // 2
                    }
                });

                if (category.includes(string)){
                    score += WEIGHTS.CATEGORY; // 5
                }
                if (parking.includes(string)){
                    score += WEIGHTS.PARKING; // 2
                }
            }
                    
            return { searchLocation, score }; // { 원본 데이터, 계산된 점수 }
        });

        // 9. 점수가 0보다 큰 항목(검색된 항목)만 필터링 (filter)
        const filtered = scoredLocations.filter(item => item.score > 0);

        // 10. 점수가 높은 순으로 정렬 (sort)
        // (b.score - a.score 는 내림차순 정렬)
        filtered.sort((a, b) => b.score - a.score);
        // filtered.sort((a, b) => b.searchLocation.like - a.searchLocation.like);

        // 11. 정렬된 'searchLocation' 객체만 다시 배열로 반환
        return filtered.map(item => item.searchLocation);

    }, [allLocations, searchTerm]); // allLocations나 searchTerm이 바뀔 때만 재계산

    // 12. 렌더링
    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>여행지 검색</h1>
                <input
                    type="text"
                    placeholder="여행지, 지역, 태그 등으로 검색해 보세요"
                    value={inputValue}
                    onChange={handleChange}
                    // onCompositionStart={handleCompositionStart}
                    // onCompositionEnd={handleCompositionEnd}
                    className={styles.searchInput}
                />
                <Link href="/travelRecommand" className={styles.recommandLink}>
                    추천 페이지
                </Link>
            </header>

            <main>
                {isLoading && <p className={styles.statusText}>데이터 로딩 중...</p>}
                
                {!isLoading && filteredResults.length > 0 && (
                    <div className={styles.resultsContainer}>
                        {filteredResults.map(loc => (
                            <TravelItem key={loc.id} travel={loc} />
                        ))}
                    </div>
                )}
                
                {!isLoading && filteredResults.length === 0 && searchTerm && (
                    <p className={styles.statusText}>검색 결과가 없습니다.</p>
                )}
            </main>
        </div>
    );
}