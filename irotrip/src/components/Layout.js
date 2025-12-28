import Header from "./Header";
import Footer from "./Footer";
import styles from './layout.module.css'; // 메인 CSS 파일을 가져온다고 가정

export default function Layout({children}) {
    return (
        <div className={styles.container}> {/* .container는 100vh를 가집니다. */}
            
            {/* 1. Header는 fixed로 고정되어 DOM 흐름에서 분리됩니다. */}
            <Header/> 
            
            {/* 2. Main Content는 고정된 Header 아래에서 시작하도록 padding-top을 받습니다. */}
            {/* PlanComplete 컴포넌트 자체가 .main 클래스를 가진다고 가정합니다. */}
            <div className={styles.mainContentWrapper}> 
                {children} 
            </div>
            
            <Footer/>
        </div>
    )
}