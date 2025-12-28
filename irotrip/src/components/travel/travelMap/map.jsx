'use client'
import { useEffect, useState } from "react";
import cls from "./map.module.css"
import { request } from '@/apis/Api';
import SelectMap from "./maps.jsx"
export default function MyMapComponent({setRegion, region, setAreaId, areaId}) {

    const [isLoading, setIsLoading] = useState(false); // 로딩 중인지
    const [error, setError] = useState(null); // 에러 상태
    const [ids, setIds] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // Assuming your json-server has these endpoints
                const areaIds = await request('get', '/areaIds');
                setIds(areaIds);
            } catch (err) {
                setError('데이터를 불러오는 데 실패했습니다.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);
    // const changeRegionClick = (event) => {
    //     setSelectRegions(`${event.target.innerText}`);
    // }

    const handleAreaClear = () =>{
        setAreaId([]);
    }

    const handleAreaClick = (event) => {
        // // 1. 클릭된 path의 부모 <g>를 찾습니다.
        // const parentGroup = event.target.parentElement.closest('g');
        
        // // 2. 부모 <g>에 저장된 지역 정보를 가져옵니다.
        // let sigunguName = parentGroup.getAttribute('data-name');

        // let pathId
        // if (sigunguName){
        //     console.log(event);
        //     pathId = event.target.id || 'path_id_없음';
        // }
        // else{
        //     sigunguName = parentGroup.parentElement.closest('g').getAttribute('data-name');
        //     pathId = event.target.parentElement.id || 'path_id_없음';
        // }
        let pathId = event.target.id || null;
        if (!pathId){
            pathId = event.target.parentElement.id || null
        }


        setAreaId((mapIds) => {
            if (mapIds.includes(pathId)) {
                // ID가 있으면: 배열에서 해당 ID를 제거 (선택 해제)
                return mapIds.filter((selectedId) => selectedId !== pathId);
            } else {
                // ID가 없으면: 배열에 이 ID를 새로 추가 (선택)
                return [...mapIds, pathId];
            }
        });
        // setRegion(sigunguName);
        // 클릭된 지역: ${sigunguName} 
        console.log(`(Path ID: ${pathId})`);
    };

    const handleAllSelectArea = () =>{
        const targetIds = ids[region]?.filter(id => id !== "startIndex");
        if (!targetIds || targetIds.length === 0)
            return;
        setAreaId((mapIds) =>{
            // const selectedCountInRegion = mapIds.filter(id => targetIds.includes(id)).length;
            const mergedIds = new Set([...mapIds, ...targetIds]);
            return [...mergedIds];
        })
    }
    const handleClearSelectArea = () =>{
        const targetIds = ids[region]?.filter(id => id !== "startIndex");
        if (!targetIds || targetIds.length === 0)
            return;
        setAreaId((mapIds) =>{
            // const selectedCountInRegion = mapIds.filter(id => targetIds.includes(id)).length;
            return mapIds.filter(id => !targetIds.includes(id));
        })
    }
    return(
        <div className={cls.mapPageContainer}>
            <RegionSelector setSelectRegions = {setRegion} clearHandler={handleAreaClear} region={region}/>
            {region!=='전국'&&
            <div className={cls.allSelectBtnDiv}>
                <button className={cls.controlBtn} onClick={handleAllSelectArea}>전체 선택</button>
                <button className={cls.controlBtn} onClick={handleClearSelectArea}>전체 해제</button>
            </div>
            }
            <div className={cls.mapWrapper}>
                <SelectMap selectRegion={region} selectMapIds={areaId} clickHandler={handleAreaClick} areaIds={ids}/>
            </div>
        </div>
    )
}

function RegionSelector({setSelectRegions, clearHandler, region}) {
    const allRegions = ['전국', '서울', '경기', '인천', '강원', '부산', '경남', '제주'];
    const visibleCount = 5;
    const [regionIndex, setRegionIndex] = useState(0);

    useEffect(()=>{
        setSelectRegions('전국');
        let idx = 0 - parseInt(visibleCount/2);
        if (idx < 0){
            idx = allRegions.length + idx;
        }
        else if (idx > allRegions.length - 1){
            idx = idx - (allRegions.length - 1);
        }
        clearHandler();
        setRegionIndex(idx);
    },[])

    const changeRegionClick = (event) => {
        const regionStr = event.target.innerText;
        setSelectRegions(regionStr);
        let idx = allRegions.indexOf(regionStr) - parseInt(visibleCount/2);
        if (idx < 0){
            idx = allRegions.length + idx;
        }
        else if (idx > allRegions.length - 1){
            idx = idx - (allRegions.length - 1);
        }
        if (regionStr === '전국'){
            clearHandler();
        }
        setRegionIndex(idx);
    }



    const handleNext = () => {
        if (regionIndex < allRegions.length) {
            setRegionIndex(prevIndex => prevIndex + 1);
        }
        else{
            setRegionIndex(0);
        }
    };

    const handlePrev = () => {
        if (regionIndex > 0) {
            setRegionIndex(prevIndex => prevIndex - 1);
        }
        else {
            setRegionIndex(allRegions.length-1);
        }
    };

    let visibleRegions = [];
    if (regionIndex+visibleCount > allRegions.length){
        const range = regionIndex+visibleCount-allRegions.length;
        visibleRegions = allRegions.slice(
            regionIndex,
            regionIndex + visibleCount - range
        )
        for (let i = 0; i < range; i++){
            if (visibleRegions.length < allRegions.length){
                visibleRegions.push(allRegions[i]);
            }
            else{
                break;
            }
        }
    }
    else{
        visibleRegions = allRegions.slice(
            regionIndex,
            regionIndex + visibleCount
        )
    }

    return (
        <div className={cls.boxContainer}>
            <button onClick={handlePrev} className={cls.arrowBtn} aria-label="이전 지역">
                ‹
            </button>
            <div className={cls.regionContainer}>
                {visibleRegions.map((regionName) => (
                <button key={regionName} className={`${cls.regionBtn} ${region === regionName ? cls.activeRegion : ''}`} onClick={changeRegionClick}>
                    {regionName}
                </button>
                ))}
            </div>
            <button onClick={handleNext} className={cls.arrowBtn} aria-label="다음 지역">
                ›
            </button>
        </div>
    );
}