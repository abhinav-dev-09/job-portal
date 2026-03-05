import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github, Loader2 } from 'lucide-react';
import { authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login({ email, password });
      login({ token: response.data.token, ...response.data.user });

      const role = response.data.user?.role;
      if (role === 'admin') {
        navigate('/admin');
      } else if (role === 'employer') {
        navigate('/employer-dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card glass-card">
          <Link to="/" className="logo auth-logo-center">
            NextGen<span>AI</span>
          </Link>

          <div className="auth-header">
            <h2>Welcome Back</h2>
            <p>Enter your credentials to access your account.</p>
          </div>

          {error && <div className="error-message bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-4 text-sm">{error}</div>}

          <div className="social-auth">
            <button className="btn btn-secondary social-btn">
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width="20" />
              Sign in with Google
            </button>
            <button className="btn btn-secondary social-btn">
              <Github size={20} />
              Sign in with GitHub
            </button>
          </div>

          <div className="auth-divider">
            <span>or email</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="flex justify-between items-center mb-2">
                <label className="mb-0">Password</label>
                <Link to="/forgot-password" style={{ fontSize: '13px', color: 'var(--primary)' }}>Forgot password?</Link>
              </div>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary auth-btn-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" size={18} /> : 'Sign In to NextGen AI'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-switch">
            New to NextGen AI? <Link to="/register">Create an account</Link>
          </div>

          <p className="auth-terms">
            By signing in, you agree to our <b>Terms of Service</b> and <b>Privacy Policy</b>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
