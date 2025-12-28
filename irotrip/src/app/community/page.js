"use client";

// 필요한 도구들을 가져오는 곳입니다. (React와 Next.js의 핵심 기능들)
// useState: 컴포넌트의 '기억 상자'입니다. 데이터를 담아두면, 데이터가 바뀔 때 화면도 자동으로 업데이트됩니다.
// useEffect: "화면이 그려진 후에 이 작업을 실행해주세요!" 라고 약속하는 기능입니다. 서버에서 데이터를 처음 불러올 때 사용해요.
import { useState, useEffect } from 'react';
// useRouter: 페이지를 이동시켜주는 '네비게이션' 기능입니다. 글쓰기 버튼이나 게시글을 클릭했을 때 페이지를 이동시킬 때 사용합니다.
import { useRouter } from 'next/navigation';
import styles from './Community.module.css';

// --- 커뮤니티 메인 페이지 컴포넌트 시작 ---
export default function Community() {
    // --- 초기 설정: 필요한 도구와 변수들을 준비합니다. ---

    // router라는 이름으로 페이지 이동 기능을 쓸 수 있게 준비합니다.
    const router = useRouter();

    // --- 컴포넌트의 기억 상자(State) 만들기 ---
    // useState(초기값)을 사용해서 여러 개의 기억 상자를 만듭니다.
    const [selectedTab, setSelectedTab] = useState('전체'); // 현재 선택된 탭(예: '전체', '자유게시판')을 기억하는 상자
    const [searchQuery, setSearchQuery] = useState(''); // 사용자가 입력한 검색어를 기억하는 상자
    const [posts, setPosts] = useState([]); // 서버에서 받아온 게시글 목록 전체를 담아둘 상자
    const [users, setUsers] = useState([]); // 서버에서 받아온 사용자 정보 전체를 담아둘 상자 (작성자 이름을 찾기 위함)
    const [loading, setLoading] = useState(true); // 데이터 로딩 중인지 상태를 기억하는 상자 (처음엔 로딩 중이므로 true)

    // 화면에 표시할 탭 종류를 미리 배열로 만들어 둡니다.
    const tabs = ['전체', '공지사항', '자유게시판', '여행후기'];

    // --- 데이터 가져오기 (Effect) ---
    // useEffect: "이 컴포넌트가 화면에 처음 나타날 때, 딱 한 번만 fetchData 함수를 실행해줘!" 라는 의미입니다.
    // 뒤에 빈 배열 []이 있으면 "처음 한 번만" 실행하라는 약속입니다.
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const postsRes = await fetch('http://localhost:4000/posts');
            const usersRes = await fetch('http://localhost:4000/users');
            
            // Promise.all을 사용하면 여러 개의 요청을 동시에 보내고 모두 끝날 때까지 기다릴 수 있어 더 효율적입니다.
            // const [postsRes, usersRes] = await Promise.all([
            //     fetch('http://localhost:4000/posts'),
            //     fetch('http://localhost:4000/users')
            // ]);

            const postsData = await postsRes.json();
            const usersData = await usersRes.json();
            
            // 서버에서 받아온 데이터를 각각의 '기억 상자'에 저장합니다.
            setPosts(postsData);
            setUsers(usersData);
            setLoading(false);
        } catch (error) {
            console.error('데이터 로딩 실패:', error);
            setLoading(false);
        }
    };

    // --- 화면에 보여줄 게시글을 선별하고 정렬하는 작업 ---
    // 이 코드는 매번 렌더링될 때마다 실행되어, 항상 최신 상태의 필터링된 목록을 만듭니다.
    const filteredPosts = posts
        // 1. 탭 필터링: 선택된 탭에 맞는 게시글만 골라냅니다.
        .filter(post => {
            if (selectedTab === '전체') return true;
            if (selectedTab === '공지사항') return post.type === '공지';
            if (selectedTab === '자유게시판') return post.type === '자유게시판';
            if (selectedTab === '여행후기') return post.type === '여행후기';
            return true;
        })
        // 2. 검색어 필터링: 사용자가 입력한 검색어가 제목에 포함된 게시글만 골라냅니다.
        .filter(post => {
            if (searchQuery === '') return true;
            // toLowerCase()를 사용해 대소문자 구분 없이 검색하게 만듭니다.
            return post.title.toLowerCase().includes(searchQuery.toLowerCase());
        })
        // 3. 정렬: 게시글을 원하는 순서대로 나열합니다.
        .sort((a, b) => {
            // 조건 1: '공지' 타입의 글은 항상 맨 위로 올립니다.
            if (a.type === '공지' && b.type !== '공지') return -1;
            if (a.type !== '공지' && b.type === '공지') return 1;
            // 조건 2: 나머지 글들은 작성일(date)을 기준으로 최신순으로 정렬합니다.
            return new Date(b.date) - new Date(a.date);
        });

    // --- 작성자 ID로 사용자 이름을 찾아주는 함수 ---
    const getAuthorName = (authorId) => {
        // users 기억 상자에서 authorId와 일치하는 user를 찾습니다.
        const user = users.find(u => u.id === authorId);
        // user를 찾았으면 userName을, 못 찾았으면 '알 수 없음'을 반환합니다.
        return user ? user.userName : '알 수 없음';
    };

    // --- 버튼 클릭 이벤트 처리 함수들 ---

    // '글쓰기' 버튼을 클릭했을 때 실행될 함수
    const handleWriteClick = () => {
        // router를 사용해 글쓰기 페이지('/community/write')로 이동시킵니다.
        router.push('/community/write');
    };

    // 게시글 목록의 한 행을 클릭했을 때 실행될 함수
    const handlePostClick = (postId) => {
        // 클릭된 게시글의 ID를 받아, 해당 상세 페이지로 이동시킵니다.
        // 예: postId가 123이면 '/community/123'으로 이동합니다.
        router.push(`/community/${postId}`);
    };

    // --- 화면에 무엇을 보여줄지 결정하는 부분 (렌더링) ---

    // 만약 아직 데이터를 불러오는 중(loading이 true)이라면...
    if (loading) {
        return <div className={styles.loading}>로딩 중...</div>;
    }

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <h1 className={styles.title}>커뮤니티</h1>

                {/* --- 탭 버튼 영역 --- */}
                <div className={styles.tabContainer}>
                    {/* tabs 배열을 순회하며 각 항목에 대한 버튼을 만듭니다. */}
                    {tabs.map(tab => (
                        <button
                            // key는 React가 각 항목을 구분하기 위해 필요합니다.
                            key={tab}
                            onClick={() => setSelectedTab(tab)}
                            // 현재 선택된 탭이면 'active' 스타일을 추가로 적용합니다.
                            className={`${styles.tabButton} ${selectedTab === tab ? styles.active : ''}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* --- 검색 영역 --- */}
                <div className={styles.searchContainer}>
                    {/* TODO: 현재는 '전체'만 검색되지만, 향후 '제목', '작성자' 선택에 따라 검색 로직을 확장할 수 있습니다. */}
                    <select className={styles.searchSelect}>
                        <option>전체</option>
                        <option>제목</option>
                        <option>작성자</option>
                    </select>
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요..."
                        // 이 input의 값은 searchQuery 기억 상자와 연결됩니다.
                        value={searchQuery}
                        // 글자를 입력할 때마다 searchQuery 기억 상자의 값을 업데이트합니다.
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                    <button className={styles.searchButton}>검색</button>
                </div>

                {/* --- 게시글 목록 테이블 --- */}
                <div className={styles.postsTable}>
                    <div className={styles.tableHeader}>
                        <div className={styles.colNo}>NO</div>
                        <div className={styles.colTitle}>제목</div>
                        <div className={styles.colAuthor}>작성자</div>
                        <div className={styles.colDate}>작성일</div>
                        <div className={styles.colViews}>조회수</div>
                    </div>

                    {/* 위에서 필터링하고 정렬한 filteredPosts 배열을 순회하며 각 게시글을 화면에 그립니다. */}
                    {filteredPosts.map((post, index) => {
                        // 게시글 번호를 계산합니다. (전체 개수 - 현재 인덱스)
                        const postNumber = filteredPosts.length - index;

                        return (
                        <div 
                            key={post.id} 
                            className={styles.tableRow}
                            // 이 행을 클릭하면 handlePostClick 함수가 실행됩니다.
                            onClick={() => handlePostClick(post.id)}
                        >
                            <div className={styles.colNo}>
                                {/* 게시글 타입이 '공지'이면 '공지' 배지를, 아니면 게시글 번호를 보여줍니다. */}
                                {post.type === '공지' ? (
                                    <span className={styles.noticeBadge}>공지</span>
                                ) : (
                                    postNumber
                                )}
                            </div>
                            <div className={styles.colTitle}>
                                {/* 게시글에 이미지가 있는 경우에만 (&&) 썸네일 이미지를 보여줍니다. */}
                                {post.detail.image && (
                                    <div className={styles.postThumbnail}>
                                        <img src={post.detail.image} alt={post.title} />
                                    </div>
                                )}
                                {/* 게시글 제목을 보여줍니다. */}
                                <span className={styles.postTitleText}>{post.title}</span>
                            </div>
                            {/* getAuthorName 함수를 호출하여 작성자 이름을 가져와 보여줍니다. */}
                            <div className={styles.colAuthor}>{getAuthorName(post.authorId)}</div>
                            <div className={styles.colDate}>{post.date}</div>
                            <div className={styles.colViews}>{post.views}</div>
                        </div>
                    );
                })}
                </div>

                {/* --- 페이지네이션 영역 --- */}
                {/* TODO: 현재는 디자인만 있고 실제 페이지 이동 기능은 구현되지 않았습니다. 향후 기능 추가가 필요합니다. */}
                <div className={styles.pagination}>
                    <button className={styles.pageBtn}>«</button>
                    <button className={styles.pageBtn}>‹</button>
                    <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
                    <button className={styles.pageBtn}>›</button>
                    <button className={styles.pageBtn}>»</button>
                </div>

                {/* --- 글쓰기 버튼 영역 --- */}
                <div className={styles.writeButtonContainer}>
                    <button className={styles.writeButton} onClick={handleWriteClick}>
                        글쓰기
                    </button>
                </div>

                {/* 구분선 */}
                <div className={styles.contentDivider}></div>
            </main>
        </div>
    );
}