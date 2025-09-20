
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import './login.css';
import { Gem, Key, User, Mail, Smartphone, Lock, UserCheck, Shield, MessageSquare, Hash } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SplashScreen from '@/components/splash-screen';

const OTP_RESET_LIMIT = 5;

export default function LoginPage() {
  const [activeForm, setActiveForm] = useState('login');
  
  // Login states
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRole, setLoginRole] = useState('Customer');
  const [loginResponse, setLoginResponse] = useState({ message: '', isSuccess: false, show: false });
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  // Signup states
  const [signupFullName, setSignupFullName] = useState('');
  const [signupMobile, setSignupMobile] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState('Customer');
  const [signupAdminCode, setSignupAdminCode] = useState('');
  const [signupHint1, setSignupHint1] = useState('');
  const [signupHint2, setSignupHint2] = useState('');
  const [signupHint3, setSignupHint3] = useState('');
  const [appTitle, setAppTitle] = useState('Aman Jewellers');
  const [showSplash, setShowSplash] = useState(true);

  // Reset Password states
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetRole, setResetRole] = useState('Customer');
  const [resetHint1, setResetHint1] = useState('');
  const [resetHint2, setResetHint2] = useState('');
  const [resetHint3, setResetHint3] = useState('');
  const [resetAdminAuthCode, setResetAdminAuthCode] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [resetStep, setResetStep] = useState(1);
  const [resetResponse, setResetResponse] = useState({ message: '', isError: false, show: false });
  
  const router = useRouter();

  useEffect(() => {
    const storedTitle = localStorage.getItem('appTitle');
    if (storedTitle) {
      setAppTitle(storedTitle);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoginLoading(true);
    setLoginResponse({ message: '', isSuccess: false, show: false });

    // Dummy validation
    if (loginRole === 'Admin') {
        if (loginIdentifier !== '8858874858' || loginPassword !== '123456') {
            setLoginResponse({ message: 'Invalid admin credentials', isSuccess: false, show: true });
            setIsLoginLoading(false);
            return;
        }
    } else {
        if (!loginIdentifier || !loginPassword || !loginRole) {
            setLoginResponse({ message: 'All fields are required', isSuccess: false, show: true });
            setIsLoginLoading(false);
            return;
        }
    }
    
    // Simulate API call
    setTimeout(() => {
        setLoginResponse({ message: 'Login successful!', isSuccess: true, show: true });
        setIsLoginLoading(false);
        // Store user role in localStorage
        localStorage.setItem('userRole', loginRole);
        setTimeout(() => {
            router.push('/');
        }, 1000);
    }, 1500);
  };
  
    const checkPasswordStrength = (password: string) => {
        let score = 0;
        if (password.length >= 16) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;
        return score;
    };

    const passwordStrength = checkPasswordStrength(signupPassword);
    const strengthLabel = ['Very Weak', 'Weak', 'Weak', 'Medium', 'Strong', 'Very Strong'][passwordStrength];
    const strengthColor = ['#dc3545', '#dc3545', '#ffc107', '#ffc107', '#28a745', '#28a745'][passwordStrength];

  const handleResetIdentifierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetResponse({ message: '', isError: false, show: false });

    if (resetRole === 'Customer') {
        const today = new Date().toISOString().split('T')[0];
        const attemptsData = JSON.parse(localStorage.getItem('otpAttempts') || '{}');
        if (attemptsData.date === today && attemptsData.count >= OTP_RESET_LIMIT) {
            setResetResponse({ message: 'You have reached the daily limit for password resets.', isError: true, show: true });
            return;
        }
        // In a real app, send OTP here.
        console.log(`Sending OTP to ${resetIdentifier}`);
    }
    
    setResetStep(2);
  };

  const handleResetVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetResponse({ message: '', isError: false, show: false });
    
    // In a real app, you would verify the hints/code/OTP against the backend.
    if (resetRole === 'Customer') {
      if (resetOtp !== '123456') { // Dummy OTP
        setResetResponse({ message: 'Invalid OTP.', isError: true, show: true });
        const today = new Date().toISOString().split('T')[0];
        const attemptsData = JSON.parse(localStorage.getItem('otpAttempts') || '{"count":0}');
        const newCount = attemptsData.date === today ? attemptsData.count + 1 : 1;
        localStorage.setItem('otpAttempts', JSON.stringify({ date: today, count: newCount }));
        return;
      }
    }
    
    console.log('Verification successful for', resetRole);
    setResetStep(3); // Move to new password step
  };

  const handleNewPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetResponse({ message: 'Password has been reset successfully!', isError: false, show: true });
    // In a real app, update the password in the backend.
    setTimeout(() => {
        setActiveForm('login');
        setResetStep(1);
        setResetResponse({ message: '', isError: false, show: false });
    }, 2000);
  };

  const renderForm = (formType: string) => {
    switch (formType) {
      case 'signup':
        return (
          <div className="auth-form">
            <h2>Create New Account</h2>
             <div className="form-group">
                <div className="input-with-icon">
                    <span className="input-icon"><UserCheck /></span>
                    <Select value={signupRole} onValueChange={setSignupRole}>
                        <SelectTrigger className="pl-11">
                            <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Admin">Admin</SelectItem>
                            <SelectItem value="Manager">Manager</SelectItem>
                            <SelectItem value="Employee">Employee</SelectItem>
                            <SelectItem value="Customer">Customer</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            {(signupRole === 'Customer' || signupRole === 'Employee' || signupRole === 'Manager') && (
              <>
                <div className="form-group">
                    <InputWithIcon icon={<User />} type="text" placeholder="Full Name" value={signupFullName} onChange={e => setSignupFullName(e.target.value)} />
                </div>
                <div className="form-group">
                    <InputWithIcon icon={<Smartphone />} type="tel" placeholder="Mobile Number" value={signupMobile} onChange={e => setSignupMobile(e.target.value)} />
                </div>
                 <div className="form-group">
                    <InputWithIcon icon={<Mail />} type="email" placeholder="Email Address" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
                </div>
                <div className="form-group">
                    <InputWithIcon icon={<Lock />} type="password" placeholder="Create Password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
                </div>
              </>
            )}

            {signupRole === 'Manager' && (
                <div className="form-group admin-code-group">
                     <InputWithIcon icon={<Shield />} type="password" placeholder="Admin Authentication Code" value={signupAdminCode} onChange={e => setSignupAdminCode(e.target.value)} />
                </div>
            )}
            
            {signupRole === 'Admin' && (
                 <>
                    <div className="form-group">
                        <InputWithIcon icon={<User />} type="text" placeholder="Full Name" value={signupFullName} onChange={(e) => setSignupFullName(e.target.value)} />
                    </div>
                     <div className="form-group">
                        <InputWithIcon icon={<Smartphone />} type="tel" placeholder="Mobile Number" value={signupMobile} onChange={(e) => setSignupMobile(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <InputWithIcon icon={<Mail />} type="email" placeholder="Email Address" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <InputWithIcon icon={<Lock />} type="password" placeholder="Create Password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
                        <div className="password-strength-meter">
                            <div className="strength-bar" style={{ width: `${(passwordStrength / 5) * 100}%`, backgroundColor: strengthColor }}></div>
                        </div>
                        <div className="strength-label" style={{ color: strengthColor }}>
                            Strength: {strengthLabel}
                        </div>
                        <p className="password-hint">Min 16 chars, with uppercase, lowercase, numbers, and symbols.</p>
                    </div>
                    <div className="security-hints-group">
                        <p className="hints-label">Create 3 Security Hints</p>
                        <div className="form-group">
                            <InputWithIcon icon={<Key />} type="password" placeholder="Security Hint 1" value={signupHint1} onChange={(e) => setSignupHint1(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <InputWithIcon icon={<Key />} type="password" placeholder="Security Hint 2" value={signupHint2} onChange={(e) => setSignupHint2(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <InputWithIcon icon={<Key />} type="password" placeholder="Security Hint 3" value={signupHint3} onChange={(e) => setSignupHint3(e.target.value)} required />
                        </div>
                    </div>
                 </>
            )}

            <button>Create Account</button>
            <div className="form-toggle">
              Already have an account? <a onClick={() => setActiveForm('login')}>Sign In</a>
            </div>
          </div>
        );
      case 'reset':
        return (
          <div className="auth-form">
            <h2>Reset Your Password</h2>
             {resetResponse.show && (
                <div className={`response mb-4 ${resetResponse.isError ? 'error' : 'success'}`}>
                    {resetResponse.message}
                </div>
            )}
            {resetStep === 1 && (
              <form onSubmit={handleResetIdentifierSubmit}>
                <div className="form-group">
                  <div className="input-with-icon">
                    <span className="input-icon"><UserCheck /></span>
                    <Select value={resetRole} onValueChange={setResetRole}>
                      <SelectTrigger className="pl-11">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Employee">Employee</SelectItem>
                        <SelectItem value="Customer">Customer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="form-group">
                  <InputWithIcon icon={<User />} type="text" placeholder="Email or Mobile" value={resetIdentifier} onChange={(e) => setResetIdentifier(e.target.value)} required />
                </div>
                <div className="form-toggle">
                  <a onClick={() => setActiveForm('login')}>Back to Login</a>
                </div>
                <button type="submit">Continue</button>
              </form>
            )}
            {resetStep === 2 && (
              <form onSubmit={handleResetVerificationSubmit}>
                {resetRole === 'Admin' && (
                  <>
                    <h3>Admin Security Verification</h3>
                    <p className="password-hint mb-4">Enter the three security hints you created during registration.</p>
                    <div className="form-group">
                        <InputWithIcon icon={<Key />} type="password" placeholder="Security Hint 1" value={resetHint1} onChange={(e) => setResetHint1(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <InputWithIcon icon={<Key />} type="password" placeholder="Security Hint 2" value={resetHint2} onChange={(e) => setResetHint2(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <InputWithIcon icon={<Key />} type="password" placeholder="Security Hint 3" value={resetHint3} onChange={(e) => setResetHint3(e.target.value)} required />
                    </div>
                  </>
                )}
                {(resetRole === 'Manager' || resetRole === 'Employee') && (
                    <>
                        <h3>Authentication Required</h3>
                        <p className="password-hint mb-4">Please enter the authentication code provided by the administrator.</p>
                         <div className="form-group">
                            <InputWithIcon icon={<Shield />} type="password" placeholder="Admin Authentication Code" value={resetAdminAuthCode} onChange={e => setResetAdminAuthCode(e.target.value)} required />
                        </div>
                    </>
                )}
                {resetRole === 'Customer' && (
                    <>
                        <h3>OTP Verification</h3>
                        <p className="password-hint mb-4">An OTP has been sent to {resetIdentifier}.</p>
                        <div className="form-group">
                            <InputWithIcon icon={<MessageSquare />} type="text" placeholder="Enter 6-digit OTP" value={resetOtp} onChange={e => setResetOtp(e.target.value)} required />
                        </div>
                    </>
                )}
                 <div className="form-toggle">
                  <a onClick={() => setResetStep(1)}>Back</a>
                </div>
                <button type="submit">Verify</button>
              </form>
            )}
             {resetStep === 3 && (
              <form onSubmit={handleNewPasswordSubmit}>
                <h3>Create New Password</h3>
                 <div className="form-group">
                    <InputWithIcon icon={<Lock />} type="password" placeholder="Enter New Password" required />
                </div>
                 <div className="form-group">
                    <InputWithIcon icon={<Lock />} type="password" placeholder="Confirm New Password" required />
                </div>
                <button type="submit">Reset Password</button>
              </form>
            )}
          </div>
        );
      case 'login':
      default:
        return (
          <div className="auth-form">
            <h2>Login to Your Account</h2>
            <form onSubmit={handleLogin}>
                 <div className="form-group">
                    <div className="input-with-icon">
                        <span className="input-icon"><UserCheck /></span>
                        <Select value={loginRole} onValueChange={setLoginRole}>
                            <SelectTrigger className="pl-11">
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Admin">Admin</SelectItem>
                                <SelectItem value="Manager">Manager</SelectItem>
                                <SelectItem value="Employee">Employee</SelectItem>
                                <SelectItem value="Customer">Customer</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="form-group">
                    <InputWithIcon icon={<User />} type="text" placeholder="Email or Mobile" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} required />
                </div>
                
                <div className="form-group">
                    <InputWithIcon icon={<Lock />} type="password" placeholder="Password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required />
                </div>
                
                <div className="form-toggle">
                <a onClick={() => { setActiveForm('reset'); setResetStep(1); }}>Forgot Password?</a>
                </div>
                <button type="submit" disabled={isLoginLoading}>
                    {isLoginLoading && <div className="spinner"></div>}
                    Sign In
                </button>
            </form>
            <div className="form-toggle">
              Don't have an account? <a onClick={() => setActiveForm('signup')}>Sign Up</a>
            </div>
             {loginResponse.show && (
                <div className={`response ${loginResponse.isSuccess ? 'success' : 'error'}`}>
                    {loginResponse.message}
                </div>
            )}
          </div>
        );
    }
  };

  const getSlideIndex = () => {
    if (activeForm === 'login') return 0;
    if (activeForm === 'signup') return 1;
    if (activeForm === 'reset') return 2;
    return 0;
  }

  if (showSplash) {
    return <SplashScreen storeName={appTitle} onFinished={() => setShowSplash(false)} />;
  }

  return (
    <div className="auth-body">
      <div className="auth-container">
        <div className="brand-header">
            <h1 className="brand-name"><Gem className="inline-block" /> {appTitle}</h1>
            <p className="brand-subtitle">PRAYAGRAJ</p>
        </div>
        <div className="form-slider-wrapper" style={{ transform: `translateX(-${getSlideIndex() * (100/3)}%)` }}>
          <div className="form-slide">{renderForm('login')}</div>
          <div className="form-slide">{renderForm('signup')}</div>
          <div className="form-slide">{renderForm('reset')}</div>
        </div>
      </div>
    </div>
  );
}

const InputWithIcon = ({ icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ReactNode }) => (
    <div className="input-with-icon">
        <span className="input-icon">{icon}</span>
        <input {...props} />
    </div>
);

    
