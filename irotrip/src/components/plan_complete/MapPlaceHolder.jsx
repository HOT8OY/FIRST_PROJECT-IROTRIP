import React, { useEffect, useRef } from 'react';
import styles from './mapPlaceHolder.module.css';

export default function MapPlaceHolder({ tripData }) {

  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);

  
  // 1. 지도 초기화 및 스크립트 로드 (딱 한 번 실행)
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "//dapi.kakao.com/v2/maps/sdk.js?appkey=098f89ff4679b4ce6771674b531437d6&autoload=false";
    
    script.onload = () => {
      window.kakao.maps.load(() => {
        const mapContainer = mapRef.current;
        const mapOption = {
          // 초기 지도 중심 (예시)
          center: new window.kakao.maps.LatLng(36.3, 127.9), 
          level: 12,
        };
        // 지도 인스턴스를 useRef에 저장
        mapInstance.current = new window.kakao.maps.Map(mapContainer, mapOption);
      });
    };
    
    document.head.appendChild(script);

    return () => {
      // ✅ cleanup: 스크립트 제거
      const existing = document.querySelector('script[src*="dapi.kakao.com"]');
      if (existing) existing.remove();
    };
  }, []); // ⚠️ 의존성 배열을 빈 배열([])로 설정하여 마운트 시에만 실행되도록 수정

  // 2. tripData 변경 시 마커 업데이트 (핵심!)
  useEffect(() => {
    // ⚠️ mapInstance.current와 tripData의 필수 속성(lat, lng)이 모두 준비되었는지 확인
    if (!mapInstance.current || !tripData.lat || !tripData.lng || !window.kakao) {
      return;
    }

    const { kakao } = window;
    
    // 1. 기존 마커 제거
    if (markerRef.current) {
      markerRef.current.setMap(null);
    }

    // 2. 새 포지션 설정
    const position = new kakao.maps.LatLng(tripData.lat, tripData.lng);

    // 3. 지도 이동 (부드럽게 이동)
    mapInstance.current.panTo(position);

    // 4. 새 마커 생성 및 지도에 표시
    const marker = new kakao.maps.Marker({ position });
    marker.setMap(mapInstance.current);
    
    // 5. markerRef 업데이트
    markerRef.current = marker;

  }, [tripData]); // ⚠️ tripData가 변경될 때마다 이 Effect가 다시 실행됩니다.


  return (
    <>
      <div className={styles.MapBox}>
        <div ref={mapRef} className={styles.Map}></div>
      </div>
    </>
  );
}
