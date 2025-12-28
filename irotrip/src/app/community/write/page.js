// "이 파일은 브라우저에서 동작하는 코드입니다!" 라고 Next.js에게 알려주는 표시입니다.
// 사용자의 입력에 반응하는 동적인 페이지를 만들 수 있습니다.
"use client";

// 필요한 도구들을 가져오는 곳입니다.
// useState: 컴포넌트의 '기억 상자'입니다. 사용자가 입력하는 값들을 여기에 저장하고, 값이 바뀔 때마다 화면을 업데이트합니다.
import { useState } from 'react';
// useRouter: 페이지를 이동시켜주는 '네비게이션' 기능입니다. 글 작성을 완료하거나 취소할 때 사용합니다.
import { useRouter } from 'next/navigation';
// 이 페이지의 디자인을 담당하는 CSS 파일을 가져옵니다.
import styles from './Write.module.css';

// --- 글쓰기 페이지 컴포넌트 시작 ---
export default function WritePage() {
  // --- 초기 설정: 필요한 도구와 변수들을 준비합니다. ---

  // router라는 이름으로 페이지 이동 기능을 쓸 수 있게 준비합니다.
  const router = useRouter();

  // --- 컴포넌트의 기억 상자(State) 만들기 ---

  // 1. formData: 사용자가 폼에 입력하는 모든 데이터를 담을 기억 상자입니다.
  const [formData, setFormData] = useState({
    type: '여행후기',
    title: '',
    description: '',
    authorId: 'user1', // TODO: 실제 서비스에서는 로그인한 사용자의 ID로 교체해야 합니다.
    image: null
  });
  // 2. imagePreview: 사용자가 업로드한 이미지 파일을 화면에 미리 보여주기 위한 URL을 담을 기억 상자입니다.
  const [imagePreview, setImagePreview] = useState(null);

  // --- 사용자의 입력에 반응하는 함수들 (이벤트 핸들러) ---

  // 카테고리, 제목, 내용 등 텍스트 입력이 변경될 때마다 실행되는 함수입니다.
  const handleChange = (e) => {
    // e.target에서 name(입력 필드의 이름)과 value(사용자가 입력한 값)를 추출합니다.
    const { name, value } = e.target;
    // setFormData를 사용해 formData 기억 상자의 내용을 업데이트합니다.
    // 이전 상태(...prev)를 그대로 복사한 뒤, 변경된 부분([name])만 새 값(value)으로 덮어씁니다.
    setFormData(prev => ({
      ...prev, [name]: value
    }));
  };

  // '이미지 업로드' 버튼을 눌러 파일이 선택되었을 때 실행되는 함수입니다.
  const handleImageChange = (e) => {
    // 사용자가 선택한 파일(files[0])을 가져옵니다.
    const file = e.target.files[0];
    if (file) {
      // FileReader: 선택한 파일을 읽어서 데이터 URL(문자열 형태)로 변환해주는 도구입니다.
      const reader = new FileReader();
      // 파일 읽기가 끝나면(onloadend), 읽은 결과(reader.result)를 imagePreview 기억 상자에 저장합니다.
      reader.onloadend = () => {
        const base64Data = reader.result;
        setImagePreview(base64Data);
        setFormData(prev => ({
          ...prev,
          image: base64Data
        }));
      };
      // 파일을 데이터 URL 형식으로 읽기 시작합니다.
      reader.readAsDataURL(file);
      
      // 실제 서비스에서는 여기서 파일을 서버에 업로드하고, 서버에 저장된 이미지의 주소(URL)를 받아와야 합니다.
      // 지금은 임시로 파일 이름을 사용해 가상의 경로를 만들어 저장합니다.
      setFormData(prev => ({
        ...prev,
        image: `/community_img/${file.name}`
      }));
    }
  };

  // '등록' 버튼을 클릭했을 때 폼 데이터를 서버로 전송하는 함수입니다.
  const handleSubmit = async (e) => {
    // form 태그의 기본 동작(페이지 새로고침)을 막습니다.
    e.preventDefault();
    
    // 제목이나 내용이 비어있는지 확인합니다.
    if (!formData.title || !formData.description) {
      alert('제목과 내용을 입력해주세요.');
      return;
    }

    try {
      // 서버(db.json)에 저장할 새로운 게시글 객체를 생성합니다.
      const newPost = {
        type: formData.type,
        title: formData.title,
        authorId: formData.authorId,
        // 현재 날짜를 'YYYY-MM-DD' 형식의 문자열로 만듭니다.
        date: new Date().toISOString().split('T')[0],
        views: 0,
        detail: {
          description: formData.description,
          image: formData.image
        }
      };

      // fetch 함수를 사용해 서버에 POST 요청을 보냅니다.
      const response = await fetch('http://localhost:4000/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // JavaScript 객체를 JSON 문자열로 변환하여 요청 본문에 담습니다.
        body: JSON.stringify(newPost)
      });

      // 서버 응답이 성공적인지 확인합니다.
      if (response.ok) {
        // 서버로부터 '성공' 응답을 받으면
        alert('게시글이 등록되었습니다.');
        // 글 등록 성공 시, 커뮤니티 메인 페이지로 이동합니다.
        router.push('/community');
      } else {
        // 서버로부터 '실패' 응답을 받으면
        alert('게시글 등록에 실패했습니다.');
      }
    } catch (error) {
      // 네트워크 오류 등 요청 자체가 실패하면
      console.error('게시글 등록 실패:', error);
      alert('게시글 등록 중 오류가 발생했습니다.');
    }
  };

  // '취소' 버튼을 클릭했을 때 실행되는 함수입니다.
  const handleCancel = () => {
    // 사용자에게 정말 취소할 것인지 확인받습니다.
    if (confirm('작성을 취소하시겠습니까?')) {
      // '확인'을 누르면 목록 페이지로 이동합니다.
      router.push('/community');
    }
  };

  // --- 화면에 무엇을 보여줄지 결정하는 부분 (렌더링) ---
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>글쓰기</h1>

        {/* '등록' 버튼을 누르면 handleSubmit 함수가 실행되는 폼입니다. */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* --- 카테고리 선택 --- */}
          <div className={styles.formGroup}>
            <label className={styles.label}>카테고리</label>
            <select 
              name="type"
              // 이 select의 값은 formData.type 기억 상자와 연결됩니다.
              value={formData.type}
              // 값이 변경되면 handleChange 함수를 실행합니다.
              onChange={handleChange}
              className={styles.select}
            >
              <option value="여행후기">여행후기</option>
              <option value="자유게시판">자유게시판</option>
            </select>
          </div>

          {/* --- 제목 입력 --- */}
          <div className={styles.formGroup}>
            <label className={styles.label}>제목</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="제목을 입력하세요"
              className={styles.input}
              required
            />
          </div>

          {/* --- 내용 입력 --- */}
          <div className={styles.formGroup}>
            <label className={styles.label}>내용</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="내용을 입력하세요"
              className={styles.textarea}
              rows="15"
              required
            />
          </div>

          {/* --- 이미지 업로드 --- */}
          <div className={styles.formGroup}>
            <label className={styles.label}>이미지 업로드</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className={styles.fileInput}
            />
            {/* imagePreview 기억 상자에 값이 있을 때만 (&&) 미리보기 이미지를 보여줍니다. */}
            {imagePreview && (
              <div className={styles.imagePreview}>
                <img src={imagePreview} alt="미리보기" />
              </div>
            )}
          </div>

          {/* --- 하단 버튼 그룹 --- */}
          <div className={styles.buttonGroup}>
            <button 
              type="button" 
              // 이 버튼은 폼을 제출하지 않으므로 type="button"으로 지정합니다.
              onClick={handleCancel}
              className={styles.cancelButton}
            >
              취소
            </button>
            <button 
              // 이 버튼은 폼을 제출하는 기본 버튼입니다.
              type="submit"
              className={styles.submitButton}
            >
              등록
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}