"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./MainPage.module.css";
import Link from 'next/link';


export default function Home() {
  const router = useRouter();

  const images = [
    "/main/Second_main_image1.png",
    "/main/Second_main_image2.png",
    "/main/Second_main_image3.png",
    "/main/Second_main_image4.png",
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [recentPosts, setRecentPosts] = useState([]);

  // 🔹 이미지 자동 전환
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  // 🔹 여행 후기 데이터 불러오기
  useEffect(() => {
    fetch("http://localhost:4000/posts") // ✅ 실제 JSON 서버 주소로 변경
      .then((res) => res.json())
      .then((data) => {
        const recent = data
          .filter((post) => post.type === "여행후기")
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 4);
        setRecentPosts(recent);
      })
      .catch((err) => console.error("데이터 불러오기 오류:", err));
  }, []);

    // ✅ 후기 클릭 시 상세페이지로 이동하는 함수
  const handlePostClick = (id) => {
    router.push(`/community/${id}`);

  };

    const handlePlanningClick = (id) => {
    router.push(`/planning`);

  };

  return (
    <>
      {/* 🔹 첫 번째 메인 섹션 */}
      <div className={styles.MainContainer}>
        <div className={styles.TextBox}>
          <div className={styles.MainText}>
            <p>클릭 몇 번으로 완성하는</p>
            <p>나만의 여행지</p>
          </div>
          <div className={styles.SubText}>
            <p>저희와 함께라면, 고민을 덜고 이로운 일정만 챙기세요</p>
          </div>
        <Link href="/planning">
        <button className={styles.StartButton}>
          <p>여행을 시작하기</p>
        </button>
        </Link>
         </div>

        <div className={styles.MainImageBox}>
          <img
            src="/main/Main_sample.png"
            alt="메인 배너 이미지"
            className={styles.MainImage}
          />
        </div>
      </div>

      {/* 🔹 두 번째 섹션 */}
      <div className={styles.SecondContainerWrapper}>
        <p>이렇게 이용해 보세요</p>
        <div className={styles.SecondContainer}>
          <img
            key={currentImage}
            src={images[currentImage]}
            alt={`메인 페이지 두번째 이미지 ${currentImage + 1}`}
            className={styles.SecondImage}
          />
        </div>
      </div>

      {/* 🔹 세 번째 섹션 */}
      <div className={styles.ThirdContainerWrapper}>
        <p>이로운 사람들의 이야기를 봐보세요</p>
        <div className={styles.ThirdContainer}>
          {recentPosts.map((post) => (
            <div
              key={post.id}
              className={styles.PostBox}
              onClick={() => handlePostClick(post.id)} // ✅ 클릭 시 이동
              style={{ cursor: "pointer" }} // ✅ 클릭 표시
            >
              <img
                src={post.detail.image || "/main/default_image.png"}
                alt={post.title}
                className={styles.PostImage}
              />
              <div className={styles.PostContent}>
                <p className={styles.PostTag}>{post.tag}</p>
                <p className={styles.PostDescription}>
                  {post.detail.description}
                </p>
                <p className={styles.PostSchedule}>{post.schedule}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
