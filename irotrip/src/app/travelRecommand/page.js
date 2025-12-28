'use client'
import recommandStyle from "./travelRecommand.module.css"
import Link from "next/link";
import TravelItem from "@/components/travel/travelItem/travelItem.jsx";
import MyMapComponent from "@/components/travel/travelMap/map.jsx";
import { request } from '../../apis/Api';
import { useEffect, useState, useMemo, useCallback } from "react";

export default function TravelRecommand(){

    const [travelRegions, setTravelRegions] = useState([]);
    const [travelLocations, setTravelLocations] = useState([]);
    const [selectAreaIds, setSelectAreaId] = useState([]);
    const [selectRegion, setSelectRegions] = useState('전국');
    const [isLoading, setIsLoading] = useState(true); // 로딩 중인지
    const [error, setError] = useState(null); // 에러 상태

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // Assuming your json-server has these endpoints
                const [regions, locations] = await Promise.all([
                    request('get', '/travelRegions'),
                    request('get', '/travelLocations')
                ]);
                setTravelRegions(regions);
                setTravelLocations(locations);
            } catch (err) {
                setError('데이터를 불러오는 데 실패했습니다.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className={recommandStyle.pageContainer}>
            <header className={recommandStyle.header}>
                <h1 className={recommandStyle.title}>여행지 추천</h1>
                <Link href="/travelSearch" className={recommandStyle.searchLink}>
                    검색 페이지
                </Link>
            </header>

            {isLoading && (
                <div className={recommandStyle.loadingContainer}>
                    <p>데이터를 불러오는 중입니다...</p>
                </div>
            )}
            {error && <div className={recommandStyle.errorContainer}><p>{error}</p></div>}

            {!isLoading && !error && (
            <div className={recommandStyle.contentWrapper}>
                <div className={recommandStyle.fixedContainer}>
                    <MyMapComponent setRegion={setSelectRegions} region={selectRegion} setAreaId={setSelectAreaId} areaId={selectAreaIds}/>
                </div>
                <div className={recommandStyle.flexContainer}>
                    <ShowTravels 
                        selectAreaIds={selectAreaIds} 
                        travelRegions={travelRegions} 
                        travelLocations={travelLocations} 
                    />
                    <div className={recommandStyle.pagination}>
                        <button className={recommandStyle.pageBtn}>«</button>
                        <button className={recommandStyle.pageBtn}>‹</button>
                        <button className={`${recommandStyle.pageBtn} ${recommandStyle.active}`}>1</button>
                        <button className={recommandStyle.pageBtn}>›</button>
                        <button className={recommandStyle.pageBtn}>»</button>
                    </div>
                </div>
            </div>
            )}
        </div>
    )
}
function ShowTravels({selectAreaIds, travelRegions, travelLocations}){
    
    const getRegexParts = useCallback((strings) => {
        const regex = /^([a-zA-Z]+)(\d+)$/; 
        if (!strings || strings.length === 0) {
            return [];
        }
        return strings.map(string => string.match(regex)).filter(Boolean);
    }, []);

    const parts = useMemo(() => getRegexParts(selectAreaIds), [selectAreaIds, getRegexParts]);

    const filteredLocations = useMemo(() => {
        if (!parts || parts.length === 0) {
            return travelLocations;
        }

        const locationIds = new Set();
        parts.forEach(part => {
            const areaId = part[0]; // e.g., 'seoul1'
            const regionData = travelRegions.find(r => r.area.some(a => a.id === areaId));
            const areaData = regionData?.area.find(a => a.id === areaId);
            areaData?.locationIds.forEach(id => locationIds.add(id));
        });

        return travelLocations.filter(loc => locationIds.has(Number(loc.id)));

    }, [parts, travelRegions, travelLocations]);

    return(
        <div className={recommandStyle.gridContainer}>
            {filteredLocations.map((travel, idx)=>{
                if (idx >= 20){
                    return;
                }
                return <TravelItem key={travel.id} travel={travel} />
            })}
        </div>
    )
}