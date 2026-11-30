import { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingState from '../shared/ui/LoadingState';
import EmptyState from '../shared/ui/EmptyState';
const Home = lazy(() => import('../features/home/pages/Home'));
const Login = lazy(() => import('../features/auth/pages/Login'));
const SignUp = lazy(() => import('../features/auth/pages/SignUp'));
const ForgetPassword = lazy(() => import('../features/auth/pages/ForgetPassword'));
const Profile = lazy(() => import('../features/profile/pages/ProfilePage'));
const EditProfile = lazy(() => import('../features/profile/pages/EditProfile'));
const Problems = lazy(() => import('../features/problems/pages/ProblemListPage'));
const Problem = lazy(() => import('../features/problems/pages/ProblemPage'));
const Contests = lazy(() => import('../features/contests/pages/ContestListPage'));
const Contest = lazy(() => import('../features/contests/pages/ContestDetailsPage'));
const ContestWorkspace = lazy(() => import('../features/contests/pages/ContestInterface'));
const Rankings = lazy(() => import('../features/contests/pages/ContestRankingPage'));
const CreatePrivateContest = lazy(() => import('../features/contests/pages/CreatePrivateContest'));
const EditPrivateContest = lazy(() => import('../features/contests/pages/EditPrivateContest'));
const InterviewLobby = lazy(() => import('../features/interviews/pages/InterviewLobby'));
const InterviewRoom = lazy(() => import('../features/interviews/pages/InterviewRoom'));
const Roadmaps = lazy(() => import('../features/roadmaps/pages/RoadmapListPage'));
const Roadmap = lazy(() => import('../features/roadmaps/pages/RoadmapSheet'));
const Community = lazy(() => import('../features/community/pages/Community'));
const Premium = lazy(() => import('../features/premium/pages/PremiumPage'));
const AdminDashboard = lazy(() => import('../features/admin/pages/AdminDashboard'));
const AdminProblems = lazy(() => import('../features/admin/pages/ProblemManagementPage'));
const CreateProblem = lazy(() => import('../features/admin/pages/CreateProblemPage'));
const EditProblem = lazy(() => import('../features/admin/pages/EditProblemPage'));
const AdminContests = lazy(() => import('../features/admin/pages/AdminContestPage'));
const CreateContest = lazy(() => import('../features/admin/pages/CreateContestPage'));
const EditContest = lazy(() => import('../features/admin/pages/EditContestPage'));
const AdminRoadmaps = lazy(() => import('../features/roadmaps/pages/RoadmapAdminPage'));
function AccessGuard({
  roles,
  guest = false
}) {
  const {
    userData,
    loading
  } = useSelector(state => state.user);
  const location = useLocation();
  if (loading) return <LoadingState label="Checking your session…" fullPage />;
  if (guest) return userData ? <Navigate to="/practice" replace /> : <Outlet />;
  if (!userData) return <Navigate to="/login" state={{
    from: location.pathname
  }} replace />;
  if (roles && !roles.includes(userData.role)) return <Navigate to="/practice" replace />;
  return <Outlet />;
}
export default function AppRoutes() {
  return <Suspense fallback={<LoadingState label="Loading page…" fullPage />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/premium" element={<Premium />} />
        <Route element={<AccessGuard guest />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forget" element={<ForgetPassword />} />
        </Route>
        <Route element={<AccessGuard />}>
          <Route path="/practice" element={<Problems />} />
          <Route path="/problem/:slug" element={<Problem />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/editprofile" element={<EditProfile />} />
          <Route path="/contests" element={<Contests />} />
          <Route path="/contest/:slug" element={<Contest />} />
          <Route path="/contest/:slug/problem/:problemSlug" element={<ContestWorkspace />} />
          <Route path="/contest/:slug/ranking" element={<Rankings />} />
          <Route path="/contest/create-private" element={<CreatePrivateContest />} />
          <Route path="/contest/edit-private/:slug" element={<EditPrivateContest />} />
          <Route path="/interview" element={<InterviewLobby />} />
          <Route path="/interview/:roomID" element={<InterviewRoom />} />
          <Route path="/roadmaps" element={<Roadmaps />} />
          <Route path="/roadmap/:roadmapId" element={<Roadmap />} />
          <Route path="/community" element={<Community />} />
        </Route>
        <Route element={<AccessGuard roles={['admin', 'master']} />}>
          <Route path="/admin/problems" element={<AdminProblems />} />
          <Route path="/admin/problems/create" element={<CreateProblem />} />
          <Route path="/admin/problems/edit/:slug" element={<EditProblem />} />
          <Route path="/admin/contests" element={<AdminContests />} />
          <Route path="/admin/contests/create" element={<CreateContest />} />
          <Route path="/admin/contests/edit/:slug" element={<EditContest />} />
          <Route path="/admin/roadmap" element={<AdminRoadmaps />} />
        </Route>
        <Route element={<AccessGuard roles={['master']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>
        <Route path="*" element={<EmptyState title="Page not found" description="This page may have moved, or the address may be incorrect." action={<Link className="text-orange-400 hover:underline" to="/">Back to home</Link>} />} />
      </Routes>
    </Suspense>;
}
