"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './MyPosts.module.css';

export default function MyPosts({ userId = 'user3' }) {
  const router = useRouter();
  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5; // 한 페이지당 게시글 수

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const response = await fetch('http://localhost:4000/posts');
      const data = await response.json();
      
      // 특정 사용자(김선준)의 게시글만 필터링
      const userPosts = data.filter(post => post.authorId === userId);
      setMyPosts(userPosts);
      setLoading(false);
    } catch (error) {
      console.error('게시글 로딩 실패:', error);
      setLoading(false);
    }
  };

  // 페이지네이션 계산
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = myPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(myPosts.length / postsPerPage);

  // 페이지 변경
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // 게시글 클릭
  const handlePostClick = (postId) => {
    router.push(`/community/${postId}`);
  };

  if (loading) {
    return (
      <div className={styles.myPostsContainer}>
        <div className={styles.loadingText}>로딩 중...</div>
      </div>
    );
  }

  return (
    <div className={styles.myPostsContainer}>
      <h2 className={styles.myPostsTitle}>내 게시글</h2>
      
      {myPosts.length === 0 ? (
        <div className={styles.emptyMessage}>
          <p>작성한 게시글이 없습니다.</p>
        </div>
      ) : (
        <>
          {/* 게시글 목록 */}
          <div className={styles.postsListTable}>
            <div className={styles.postsTableHeader}>
              <div className={styles.headerNo}>NO</div>
              <div className={styles.headerTitle}>제목</div>
              <div className={styles.headerType}>카테고리</div>
              <div className={styles.headerDate}>작성일</div>
              <div className={styles.headerViews}>조회수</div>
            </div>

            {currentPosts.map((post, index) => (
              <div 
                key={post.id} 
                className={styles.postsTableRow}
                onClick={() => handlePostClick(post.id)}
              >
                <div className={styles.colNo}>
                  {indexOfFirstPost + index + 1}
                </div>
                <div className={styles.colTitle}>
                  {post.detail.image && (
                    <div className={styles.thumbnail}>
                      <img src={post.detail.image} alt={post.title} />
                    </div>
                  )}
                  <span className={styles.titleText}>{post.title}</span>
                </div>
                <div className={styles.colType}>
                  <span className={styles.typeBadge}>{post.type}</span>
                </div>
                <div className={styles.colDate}>{post.date}</div>
                <div className={styles.colViews}>{post.views}</div>
              </div>
            ))}
          </div>

          {/* 페이지네이션 */}
          {totalPages > 1 && (
            <div className={styles.paginationContainer}>
              <button 
                className={styles.paginationBtn}
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
              >
                «
              </button>
              <button 
                className={styles.paginationBtn}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  className={`${styles.paginationBtn} ${
                    currentPage === i + 1 ? styles.activePage : ''
                  }`}
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              
              <button 
                className={styles.paginationBtn}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                ›
              </button>
              <button 
                className={styles.paginationBtn}
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
              >
                »
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}