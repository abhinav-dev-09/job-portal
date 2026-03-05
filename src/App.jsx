import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Login from './pages/Login';
import Register from './pages/Register';
import JobDetail from './pages/JobDetail';

// New Dashboard Pages
import Dashboard from './pages/Dashboard';
import ProfileBuilder from './pages/ProfileBuilder';
import JobInput from './pages/JobInput';
import ResumeEditor from './pages/ResumeEditor';
import ResumeGenerator from './pages/ResumeGenerator';
import OptimizationResult from './pages/OptimizationResult';
import JobBoard from './pages/JobBoard';
import EmployerDashboard from './pages/EmployerDashboard';
import EmployerProfile from './pages/EmployerProfile';
import PostJob from './pages/PostJob';
import EmployerManageJobs from './pages/EmployerManageJobs';
import JobApplicants from './pages/JobApplicants';
import ApplicantDetails from './pages/ApplicantDetails';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminFeedback from './pages/AdminFeedback';
import AdminBlogs from './pages/AdminBlogs';
import Feedback from './pages/Feedback';
import Chat from './pages/Chat';
import ProtectedRoute from './components/ProtectedRoute';
import KeralaAssistant from './components/KeralaAssistant';
import BackgroundRemover from './pages/BackgroundRemover';

import FeedbackIcon from './components/FeedbackIcon';

import './App.css';

function App() {
  return (
    <Router>
      <Toaster position="top-center" />
      <KeralaAssistant />
      <FeedbackIcon />
      <Routes>
        {/* Auth routes without common layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes for All Authenticated Users */}
        <Route element={<ProtectedRoute />}>
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/chat" element={<Chat />} />
        </Route>

        {/* Protected Routes for Seekers */}
        <Route element={<ProtectedRoute allowedRoles={['seeker']} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile-builder" element={<ProfileBuilder />} />
          <Route path="/job-input" element={<JobInput />} />
          <Route path="/resume-editor" element={<ResumeEditor />} />
          <Route path="/resume-generator" element={<ResumeGenerator />} />
          <Route path="/optimization-result" element={<OptimizationResult />} />
          <Route path="/job-board" element={<JobBoard />} />
          <Route path="/remove-bg" element={<BackgroundRemover />} />
        </Route>

        {/* Protected Routes for Employers */}
        <Route element={<ProtectedRoute allowedRoles={['employer']} />}>
          <Route path="/employer-dashboard" element={<EmployerDashboard />} />
          <Route path="/employer-profile" element={<EmployerProfile />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/manage-jobs" element={<EmployerManageJobs />} />
          <Route path="/applicants" element={<JobApplicants />} />
          <Route path="/applicants/:jobId" element={<JobApplicants />} />
          <Route path="/applicant-details/:id" element={<ApplicantDetails />} />
        </Route>

        {/* Protected Routes for Admin */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/companies" element={<AdminUsers />} />
          <Route path="/admin/feedback" element={<AdminFeedback />} />
          <Route path="/admin/blogs" element={<AdminBlogs />} />
        </Route>
        {/* Public Routes with common layout */}
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/job/:id" element={<JobDetail />} />
                {/* Fallback to Home */}
                <Route path="*" element={<Home />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
