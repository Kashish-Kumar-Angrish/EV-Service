import React, { useEffect, useState } from 'react'
import { loginStyles, loginStyles as styles } from '../assets/dummyStyles'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaEye, FaEyeSlash, FaLock } from 'react-icons/fa';
import logo from '../assets/logo.jpeg'
import { FaUser } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import { apiRequest } from '../api';

const Login = () => {

    const navigate = useNavigate();
    const Location = useLocation();

    const [credentials, setCredentials] = useState({ email: "", password: "" });
    const [showPasswords, setShowPasswords] = useState(false);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        setIsActive(true);
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
            localStorage.setItem('authToken', result.token);
            toast.success('Login successful! Welcome back.', { position: 'top-right', theme: 'colored', onClose: () => navigate(Location.state?.from || '/', { replace: true }) });
        } catch (error) {
            toast.error(error.message, { theme: 'colored' });
        }
    }

    const togglePasswordvisibility = () => {
        setShowPasswords(prev => !prev)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setCredentials({
            ...credentials,
            [name]: value
        });
    };

    return (
        <div className={loginStyles.pageContainer}>
            {/* Animated Dark Background */}
            <div className={loginStyles.animatedBackground.base}>
                <div className={`${loginStyles.animatedBackground.orb1} ${isActive ? 'translate-x-20 translate-y-10' : ''}`} />
                <div className={`${loginStyles.animatedBackground.orb2} ${isActive ? '-translate-x-20 -translate-y-10' : ''}`} />
                <div className={`${loginStyles.animatedBackground.orb3} ${isActive ? '-translate-x-10 translate-y-20' : ''}`} />
            </div>

            <a href="/" className={loginStyles.backButton}>
                <FaArrowLeft className='text-sm sm:text-base' />
                <span className="font-medium text-xs sm:text-sm">Backt to Home</span>
            </a>

            {/*Login Card */}
            <div className={`${loginStyles.loginCard.container} ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
                <div className={loginStyles.loginCard.card}>
                    <div className={loginStyles.loginCard.decor1} />
                    <div className={loginStyles.loginCard.decor2} />

                    {/*Header */}
                    <div className={loginStyles.loginCard.headerContainer}>
                        <div className={loginStyles.loginCard.logoContainer}>
                            <div className={loginStyles.loginCard.logoText}>
                                <img src={logo} alt="logo" className='h-[1em] w-auto block'
                                    style={{
                                        display: "block", objectFit: "contain"
                                    }} />
                                <span className='font-bold tracking-wider'>Evservice</span>
                            </div>
                        </div>

                        <h1 className={loginStyles.loginCard.title}>
                            Premium Servives
                        </h1>
                        <p className={loginStyles.loginCard.subtitle}>
                            Luxary Services Experience
                        </p>
                    </div>

                    {/*Form */}
                    <form onSubmit={handleSubmit} className={loginStyles.form.container}>
                        <div className={loginStyles.form.inputContainer}>
                            <div className={loginStyles.form.inputWrapper}>
                                <div className={loginStyles.form.inputIcon}>
                                    <FaUser />
                                </div>
                                <input type="email" name='email' value={credentials.email} onChange={handleChange} placeholder='Enter your email'
                                    required className={loginStyles.form.input} />
                            </div>
                        </div>

                        <div className={loginStyles.form.inputContainer}>
                            <div className={loginStyles.form.inputWrapper}>
                                <div className={loginStyles.form.inputIcon}>
                                    <FaLock />
                                </div>
                                <input type={showPasswords ? "text" : "password"} name='password' value={credentials.password} onChange={handleChange} placeholder='Enter your password'
                                    required className={loginStyles.form.input} />
                                <div onClick={togglePasswordvisibility} className={loginStyles.form.passwordToggle}>
                                    {showPasswords ? <FaEyeSlash /> : <FaEye />}
                                </div>
                            </div>
                        </div>
                        <button type='submit' className={loginStyles.form.submitButton}>
                            <span className={loginStyles.form.buttonText}>Access Premium Inspections</span>
                            <div className={loginStyles.form.buttonHover} />
                        </button>
                    </form>

                    <div className={loginStyles.signupSection}>
                        <p className={loginStyles.signupText}>Don't have and account</p>
                        <a href="/signup" className={loginStyles.signupButton}>Create Account</a>
                    </div>
                </div>
            </div>

            <ToastContainer />
        </div>
    )
}

export default Login
