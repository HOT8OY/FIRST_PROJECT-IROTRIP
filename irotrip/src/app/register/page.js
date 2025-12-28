import RegisterForm from '@/components/form/RegisterForm'; 
import styles from './RegisterPage.module.css';

export default function RegisterPage() {
    return (
        <div className={styles.registerContainer}>
            <RegisterForm/>
        </div>
    );
}