import React, { useEffect, useState } from 'react'
import { signupStyles, signupStyles as styles } from '../assets/dummyStyles'
import { FaArrowLeft, FaCheck, FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUser } from 'react-icons/fa'
import logo from '../assets/logo.jpeg'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { apiRequest } from '../api'

const Signup = () => {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [exceptedTerms, setExceptedTerms] = useState(false);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        setIsActive(true);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!exceptedTerms) {
            toast.error('please eccept terms and conditions', { theme: "dark" })
            return;
        }
        try {
            const result = await apiRequest('/auth/signup', { method: 'POST', body: JSON.stringify(formData) });
            localStorage.setItem('authToken', result.token);
            toast.success('Account created successfully!', { position: 'top-right', autoClose: 1200, theme: 'dark', onClose: () => navigate('/') });
        } catch (error) {
            toast.error(error.message, { theme: 'dark' });
        }
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    return (
        <div className={signupStyles.pageContainer}>
            {/* Animated Background */}
            <div className={signupStyles.animatedBackground.base}>
                <div
                    className={`${signupStyles.animatedBackground.orb1} ${isActive
                        ? "translate-x-10 sm:translate-x-20 translate-y-5 sm:translate-y-10"
                        : ""
                        }`}
                ></div>
                <div
                    className={`${signupStyles.animatedBackground.orb2} ${isActive
                        ? "-translate-x-10 sm:-translate-x-20 -translate-y-5 sm:-translate-y-10"
                        : ""
                        }`}
                ></div>
                <div
                    className={`${signupStyles.animatedBackground.orb3} ${isActive
                        ? "-translate-x-5 sm:-translate-x-10 translate-y-10 sm:translate-y-20"
                        : ""
                        }`}
                ></div>
            </div>

            <a href="/" className={signupStyles.backButton}>
                <FaArrowLeft className='text-xs sm:text-sm group-hover:-translate-x-1 transition-transform' />
                <span className='font-medium text-xs sm:text-sm'>Back to home</span>
            </a>

            <div className={`${signupStyles.signupCard.container} ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
                <div className={signupStyles.signupCard.card} style={{
                    boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                    borderRadius: "24px"
                }}>
                    <div className={signupStyles.signupCard.decor1} />
                    <div className={signupStyles.signupCard.decor2} />

                    <div className={signupStyles.signupCard.headerContainer}>
                        <div className={signupStyles.signupCard.logoContainer}>
                            <div className={signupStyles.signupCard.logoText}>
                                <img src={logo} alt="logo" className='h-[1.2em] w-auto block object-contain' style={{
                                    display: 'block',
                                }} />
                                <span className='font-bold tracking-wide text-white mt-1'>Evservice</span>
                            </div>
                        </div>

                        <h1 className={signupStyles.signupCard.title}>
                            Join Premium Services
                        </h1>
                        <p className={signupStyles.signupCard.subtitle}>
                            Create your exclusive Account
                        </p>
                    </div>

                    {/*Form */}
                    <form onSubmit={handleSubmit} className={signupStyles.form.container}>
                        <div className={signupStyles.form.inputContainer}>
                            <div className={signupStyles.form.inputWrapper}>
                                <div className={signupStyles.form.inputIcon}>
                                    <FaUser className='text-sm sm:text-base' />
                                </div>
                                <input type="text" name='name' value={formData.name} onChange={handleChange} className={signupStyles.form.input} placeholder='Full Name' required style={{ borderRadius: "16px" }} />
                            </div>
                        </div>

                        <div className={signupStyles.form.inputContainer}>
                            <div className={signupStyles.form.inputWrapper}>
                                <div className={signupStyles.form.inputIcon}>
                                    <FaEnvelope className='text-sm sm:text-base' />
                                </div>
                                <input type="email" name='email' value={formData.email} onChange={handleChange} className={signupStyles.form.input} placeholder='Email Address' required style={{ borderRadius: "16px" }} />
                            </div>
                        </div>

                        <div className={signupStyles.form.inputContainer}>
                            <div className={signupStyles.form.inputWrapper}>
                                <div className={signupStyles.form.inputIcon}>
                                    <FaLock className='text-sm sm:text-base' />
                                </div>
                                <input type={showPassword ? 'text' : 'password'} name='password' value={formData.password} onChange={handleChange} className={signupStyles.form.input} placeholder='Create Password' required style={{ borderRadius: "16px" }} />

                                <div onClick={togglePasswordVisibility} className={signupStyles.form.passwordToggle}>
                                    {showPassword ? <FaEyeSlash className='text-sm sm:text-base' /> : <FaEye className='text-sm sm:text-base' />}
                                </div>
                            </div>
                        </div>

                        {/*Terms And conditions */}
                        <div className='flex items-start mt-2 sm:mt-3 md:mt-4'>
                            <div className='flex items-center h-5 mt-0.5 sm:mt-1'>
                                <input type="checkbox" id='terms' name='terms' checked={exceptedTerms} onChange={(e) => setExceptedTerms(e.target.checked)} className={signupStyles.form.checkbox} style={{ boxShadow: 'none', cursor: "pointer" }} />
                            </div>
                            <div className='ml-2 sm:ml-3 text-xs sm:text-sm'>
                                <label htmlFor="terms" className={signupStyles.form.checkboxLabel}>
                                    i agree to the <span className={signupStyles.form.checkboxLink}>Terms & Conditions</span>
                                </label>
                            </div>
                        </div>

                        <button style={{ borderRadius: "16px", boxShadow: "0, 5px 15px rgba(8, 90, 20, 0.6)" }} type='submit' className={signupStyles.form.submitButton}>
                            <span className={signupStyles.form.buttonText}>
                                <FaCheck className='text-white text-sm sm:text-base md:text-lg' />
                                CREATE ACCOUNT
                            </span>
                            <div className={signupStyles.form.buttonHover} />
                        </button>
                    </form>

                    <div style={{ borderColor: "rgba(255, 255, 255, 0.06)" }} className={signupStyles.signinSection}>
                        <p className={signupStyles.signinText}>
                            Already have an account?
                        </p>
                        <a href="/login" className={signupStyles.signinButton} style={{ borderRadius: "16px", boxShadow: "0 2px 10px rgba(245, 124, 0, 0.08)" }} >
                            LOGIN TO YOUR ACCOUNT
                        </a>
                    </div>
                </div>

            </div>

            <ToastContainer
                position="top-right"
                autoClose={1000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                toastStyle={{
                    backgroundColor: "#fb923c",
                    color: "#ffffff",
                    borderRadius: "16px",
                    boxShadow: "0 4px 20px rgba(245,124,0,0.18)",
                    fontFamily: "'Montserrat', sans-serif",
                }}
            />

            {/* Font Import */}
            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');
          body { font-family: 'Montserrat', sans-serif; }
        `}
            </style>
        </div>
    )
}

export default Signup
