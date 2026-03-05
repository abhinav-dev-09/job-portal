import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Briefcase, Mail, Lock, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [role, setRole] = useState('seeker'); // 'seeker' or 'employer'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('Male');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login: setAuthUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.register({ name, email, password, role, gender });
      setAuthUser({ token: response.data.token, ...response.data.user });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register. Please try again.');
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
            <h2>Join NextGen AI</h2>
            <p>Ready to take the next step in your career?</p>
          </div>

          {error && <div className="error-message bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-4 text-sm">{error}</div>}

          <div className="role-selection">
            <div
              className={`role-card ${role === 'seeker' ? 'active' : ''}`}
              onClick={() => setRole('seeker')}
            >
              <div className="role-icon">
                <User size={24} />
              </div>
              <span>Job Seeker</span>
              <div className="role-check">
                <ShieldCheck size={16} />
              </div>
            </div>

            <div
              className={`role-card ${role === 'employer' ? 'active' : ''}`}
              onClick={() => setRole('employer')}
            >
              <div className="role-icon">
                <Briefcase size={24} />
              </div>
              <span>Employer</span>
              <div className="role-check">
                <ShieldCheck size={16} />
              </div>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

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
              <label>Gender</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="auth-select"
                  style={{ width: '100%', background: 'transparent', color: 'var(--text-dark)', border: '1px solid var(--border)', borderRadius: 'var(--border-radius)', padding: '12px 16px 12px 42px' }}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary auth-btn-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" size={18} /> : `Create ${role === 'seeker' ? 'Seeker' : 'Employer'} Account`}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="auth-switch">
            Already have an account? <Link to="/login">Sign In</Link>
          </div>

          <p className="auth-terms">
            By signing up, you agree to our <b>Terms of Service</b> and <b>Privacy Policy</b>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
