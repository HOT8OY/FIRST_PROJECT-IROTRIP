"use client";
import styles from "./myPage.module.css";
import { useState , useEffect , useRef } from "react";
import MyPosts from "./MyPosts";

export default function MyPage() {

  const [activeMenu, setActiveMenu] = useState("현재 여행 계획서"); // ✅ 선택된 메뉴 상태
  const [selectedPlan, setSelectedPlan] = useState(null); // ✅ 클릭된 여행
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);

  // useState 를 사용해서 사이드바 와 플랜들의 정보를 임시로 넣었습니다.
  const menus = [
    "현재 여행 계획서",
    "지난 여행 계획서",
    "내 게시글",
    "즐겨찾기 한 여행지",
    "내 정보 수정하기",
  ];


  const plans = [
    { id: 1, img: "/myPage/plan1.png", text: "#제주도 #카멜리아힐", date: "2025.10.18 ~ 10.19", lat: 33.2495, lng: 126.4081 },
    { id: 2, img: "/myPage/plan2.png", text: "#서울 #잠실야구장", date: "2025.08.26 ~ 08.28", lat: 37.5131, lng: 127.1025 },
    { id: 3, img: "/myPage/plan3.png", text: "#강원도 #속초", date: "2025.07.06 ~ 07.08", lat: 38.2070, lng: 128.5912 },
    { id: 4, img: "/myPage/plan4.png", text: "#신안 #퍼플섬", date: "2025.06.12 ~ 06.14", lat: 34.7848, lng: 126.1261 },
  ];

  useEffect(() => {
    if (activeMenu !== "지난 여행 계획서") return;

    const script = document.createElement("script");
    script.src =
      "//dapi.kakao.com/v2/maps/sdk.js?appkey=098f89ff4679b4ce6771674b531437d6&autoload=false";
    script.onload = () => {
      window.kakao.maps.load(() => {
        const mapContainer = mapRef.current;
        const mapOption = {
          center: new window.kakao.maps.LatLng(36.3, 127.9),
          level: 12,
        };
        mapInstance.current = new window.kakao.maps.Map(mapContainer, mapOption);
      });
    };
    document.head.appendChild(script);

    return () => {
      // ✅ cleanup: 중복 script 제거 방지
      const existing = document.querySelector('script[src*="dapi.kakao.com"]');
      if (existing) existing.remove();
    };
  }, [activeMenu]); // ✅ 올바른 의존성 배열


  /* ✅ 이미지 클릭 → 지도 이동*/
  const handlePlanClick = (plan) => {
    setSelectedPlan(plan);

    // 카카오 맵에 해당 이미지에 있는 경위도값을 전달.
    if (!mapInstance.current) return;
    const { kakao } = window;
    // 포지션에 경위도값을 해당 이미지의 경위도로 설정.
    const position = new kakao.maps.LatLng(plan.lat, plan.lng);

    // 기존 마커 제거
    if (markerRef.current) markerRef.current.setMap(null);


    // 지도 이동 및 마커 생성
    mapInstance.current.panTo(position);

    const marker = new kakao.maps.Marker({ position });
    marker.setMap(mapInstance.current);
    markerRef.current = marker;
  };


  return (
    <div className={styles.MyPageContainer}>
      {/* 🔹 왼쪽 사이드바 */}
      <div className={styles.TitleContainer}>
        <div className={styles.Title}>
          {menus.map((menu) => (
            <p
              key={menu}
              onClick={() => setActiveMenu(menu)}
              className={activeMenu === menu ? styles.ActiveMenu : ""}
            >
              {menu}
            </p>
          ))}
        </div>
      </div>

      {/* ✅ 오른쪽 콘텐츠 부분 추가 (기존 구조 변경됨) */}
      {/* 🔹 오른쪽 영역 (조건부 렌더링) */}
      <div className={styles.ContentArea}>





        {/* ✅ 지난 여행 계획서만 현재 화면을 표시 */}
        {activeMenu === "지난 여행 계획서" && (
          <>
            <div className={styles.MapBox}>
              <div ref={mapRef} className={styles.Map}></div>
            </div>
            <div className={styles.PastPlanList}>
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  data-plan-id={plan.id}
                  className={`${styles.PlanBox} ${selectedPlan?.id === plan.id ? styles.SelectedBox : ""
                    }`}
                  onClick={() => handlePlanClick(plan)}
                >
                  <div className={styles.Plan}>
                    <img src={plan.img} alt={plan.text} className={styles.MainImage} />
                    <div className={styles.PlanText}>
                      <p>{plan.text}</p>
                    </div>
                    <div className={styles.PlanDay}>
                      <p>{plan.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}





  {/* ✅ 현재 여행 계획서 */}
  {activeMenu === "현재 여행 계획서" && (
    <div className={styles.Placeholder}>
      <h2>✈️ 현재 진행 중인 여행이 없습니다.</h2>
      <p>새로운 여행 계획을 작성해보세요!</p>
    </div>
  )}

  {/* ✅ 내 게시글 */}
  {activeMenu === "내 게시글" && (
    <MyPosts userId="user3" />
  )}

  {/* ✅ 즐겨찾기 한 여행지 */}
  {activeMenu === "즐겨찾기 한 여행지" && (
    <div className={styles.Placeholder}>
      <h2>⭐ 즐겨찾기 여행지</h2>
      <p>저장해둔 여행지가 여기에 표시됩니다.</p>
    </div>
  )}

  {/* ✅ 내 정보 수정 */}
  {activeMenu === "내 정보 수정하기" && (
    <div className={styles.Placeholder}>
      <h2>👤 내 정보 수정</h2>
      <p>회원 정보 수정 폼을 여기에 추가할 수 있습니다.</p>
    </div>
  )}
</div>
      {/* ✅ ContentArea 끝 */}
    </div>
  );
}