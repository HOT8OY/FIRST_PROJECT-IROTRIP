'use client'
import { useState } from "react";
import MapPlaceHolder from "../../components/plan_complete/MapPlaceHolder";
import Sidebar from "../../components/plan_complete/Sidebar";
import SidebarDetail from "../../components/plan_complete/SidebarDetail";
import styles from './main.module.css';

export default function PlanComplete() {

    

    // 1. 상태 정의: SidebarDetail의 열림/닫힘 상태 관리 (기본값: 닫힘)
    const [isSidebarDetailOpen, setIsSidebarDetailOpen] = useState(false);

    // 2. 선택된 여행지 정보 상태 (SidebarDetail에 전달될 데이터)
    const [selectedTrip, setSelectedTrip] = useState(null);

    // 여행지 클릭 핸들러 (Sidebar에서 호출됨)
    const handleTripSelect = (tripItemData) => {
        setSelectedTrip(tripItemData); // 선택된 여행지 데이터 저장
        setIsSidebarDetailOpen(true);  // 상세 정보 열기
    };

    // 4. 상세 정보 닫기 핸들러 (SidebarDetail에서 호출됨)
    const handleCloseDetail = () => {
        setIsSidebarDetailOpen(false);
        // setSelectedTrip(null); // 닫을 때 데이터 초기화 (선택 사항)
    };



    return (
        <>
            <div className={styles.main}>
                {/* 1. Sidebar (항목 클릭 시 상세 정보 열기 함수 전달) */}
                <Sidebar onTripSelect={handleTripSelect} />

                {/* 2. SidebarDetail (조건부 렌더링) */}
                {isSidebarDetailOpen && (
                    <div className={styles.sidebarDetailOpen}> 
                        <SidebarDetail
                            onClose={handleCloseDetail}
                            tripData={selectedTrip} // 선택된 여행지 데이터 전달
                        />
                    </div>
                )}

                {/* 3. MapPlaceHolder (나머지 공간 자동 채우기) */}
                <MapPlaceHolder
                    className={styles.mapPlaceHolder}
                    tripData={selectedTrip} />
            </div>
        </>
    )
}