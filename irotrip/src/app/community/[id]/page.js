"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import styles from './Detail.module.css';

export default function DetailPage() {
  const router = useRouter();
  const params = useParams();
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPostDetail();
  }, [params.id]);

  const fetchPostDetail = async () => {
    try {
      const postRes = await fetch(`http://localhost:4000/posts/${params.id}`);
      const postData = await postRes.json();
      
      const userRes = await fetch(`http://localhost:4000/users/${postData.authorId}`);
      const userData = await userRes.json();
      
      setPost(postData);
      setAuthor(userData);
      setLoading(false);

      // 조회수 증가
      await fetch(`http://localhost:4000/posts/${params.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          views: postData.views + 1
        })
      });
    } catch (error) {
      // 만약 위 과정(try)에서 문제가 생기면 이곳(catch)이 실행됩니다.
      console.error('게시글 로딩 실패:', error);
      // 에러가 나더라도 로딩은 끝난 것이므로 false로 바꿔줍니다.
      setLoading(false);
    }
  };

  // --- 게시글 삭제 버튼을 눌렀을 때 실행될 함수 ---
  const handleDelete = async () => {
    // confirm: 사용자에게 "정말 삭제하시겠습니까?" 라는 확인 창을 띄웁니다.
    if (confirm('게시글을 삭제하시겠습니까?')) {
      try {
        // 사용자가 '확인'을 누르면 서버에 삭제 요청을 보냅니다.
        // 'DELETE'는 데이터를 삭제할 때 사용하는 약속(메서드)입니다.
        await fetch(`http://localhost:4000/posts/${params.id}`, {
          method: 'DELETE'
        });
        alert('게시글이 삭제되었습니다.');
        // 삭제가 성공하면, router를 사용해 목록 페이지로 이동시킵니다.
        router.push('/community');
      } catch (error) {
        // 삭제 과정에서 에러가 발생하면 알려줍니다.
        console.error('삭제 실패:', error);
        alert('삭제 중 오류가 발생했습니다.');
      }
    }
  };

  // --- '목록' 버튼을 눌렀을 때 실행될 함수 ---
  const handleList = () => {
    // router를 사용해 목록 페이지로 이동시킵니다.
    router.push('/community');
  };

  // --- 화면에 무엇을 보여줄지 결정하는 부분 (렌더링) ---

  // 1. 만약 아직 데이터를 불러오는 중(loading이 true)이라면...
  if (loading) {
    // "로딩 중..." 메시지를 보여줍니다.
    return <div className={styles.loading}>로딩 중...</div>;
  }

  // 2. 로딩이 끝났는데, 게시글 데이터(post)가 없다면... (예: 삭제된 게시글)
  if (!post) {
    // "게시글을 찾을 수 없습니다." 메시지를 보여줍니다.
    return <div className={styles.loading}>게시글을 찾을 수 없습니다.</div>;
  }

  // 3. 데이터 로딩이 성공적으로 끝났다면, 아래의 HTML 구조를 화면에 보여줍니다.
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div className={styles.postContainer}>
          {/* --- 게시글 제목과 정보 부분 --- */}
          <div className={styles.postHeader}>
            <div className={styles.categoryBadge}>
              {/* post 기억 상자에 저장된 type(카테고리)를 보여줍니다. */}
              {post.type}
            </div>
            {/* h1 태그는 페이지에서 가장 중요한 제목을 의미합니다. */}
            <h1 className={styles.postTitle}>{post.title}</h1>
            <div className={styles.postInfo}>
              {/* author 기억 상자에 저장된 userName을 보여줍니다. '?'는 author가 아직 없을 때 에러가 나지 않게 해주는 안전장치입니다. */}
              <span className={styles.author}>작성자: {author?.userName}</span>
              <span className={styles.date}>작성일: {post.date}</span>
              <span className={styles.views}>조회수: {post.views}</span>
            </div>
          </div>

          <div className={styles.divider}></div>

          {/* --- 게시글 본문 내용 부분 --- */}
          <div className={styles.postContent}>
            {/* post.detail.image에 값이 있을 때만 (&&) 이미지 영역을 보여줍니다. */}
            {post.detail.image && (
              <div className={styles.postImage}>
                <img src={post.detail.image} alt={post.title} />
              </div>
            )}
            <div className={styles.postDescription}>
              {/* post 기억 상자에 저장된 상세 설명을 보여줍니다. */}
              {post.detail.description}
            </div>
          </div>

          {/* --- 하단 버튼 부분 --- */}
          <div className={styles.buttonGroup}>
            <button 
              // 이 버튼을 클릭하면 handleList 함수가 실행됩니다.
              onClick={handleList}
              className={styles.listButton}
            >
              목록
            </button>
            <div className={styles.rightButtons}>
              <button 
                // 이 버튼을 클릭하면 handleDelete 함수가 실행됩니다.
                onClick={handleDelete}
                className={styles.deleteButton}
              >
                삭제
              </button>
            </div>
          </div>
        </div>

        <div className={styles.contentDivider}></div>
      </main>
    </div>
  );
}
// --- 📄 게시글 상세 페이지 컴포넌트 끝 ---