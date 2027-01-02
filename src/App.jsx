import React, { useEffect, lazy, Suspense } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes, useLocation, Link, Navigate } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import CheriyanPage from "./pages/Partnerships/cheriyan";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "react-toastify/dist/ReactToastify.css";
import { BASE_URL } from "./utils/urls";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import AdminRoute from "./components/AdminRoute";
import ProtectedRoute from "./components/ProtectedRoute";
import CodeProtectedRoute from "./components/CodeProtectedRoute";
import CookieConsent from "./components/CookieConsent";
import RobotsControl from "./components/RobotsControl";
import RouteSeo from "./components/RouteSeo";
import AdSenseLoader from "./components/AdSenseLoader";
// import AdsContainer from './components/AdsContainer';
import { ToastContainer } from "react-toastify";
import Partner1 from "./pages/Partnerships/johnsamuel";
import { Clickup } from "./pages/Clickup";
import ClientDashboard from "./pages/ClientDashboard";
import AdminBillingDashboard from "./pages/admin/AdminBillingDashboard";
import AdminPaymentsList from "./pages/admin/AdminPaymentsList";
import AdminPaymentDetail from "./pages/admin/AdminPaymentDetail";
import AdminSubscriptionManagement from "./pages/admin/AdminSubscriptionManagement";
import AdminSubscriptionDetail from "./pages/admin/AdminSubscriptionDetail";
import ClientPayments from "./pages/ClientPayments";
import ClientCampaignAnalytics from "./pages/ClientCampaignAnalytics";
import ClientCampaigns from "./pages/ClientCampaigns";
import MySubscription from "./pages/MySubscription";
import ApiMarketingDashboard from "./pages/ApiMarketingDashboard";
import MediaDashboard from "./pages/MediaDashboard";
import PartnershipChatbot from "./components/PartnershipChatbot";
import BureauBuddy from "./components/BureauBuddy/BureauBuddy";
import AjnoraDashboard from "./pages/AjnoraDashboard";
import AjinorahForm from "./components/ClientFormaji";
import CDashboard from "./components/ClickupDash/CDashboard";
import CLogin from "./components/ClickupDash/CLogin";
import AdminClickupClients from "./components/ClickupDash/AdminClickupClients";
import Revanth from "./pages/Revanth";
import IntakeDashboard from "./pages/IntakeDashboard";
import ClientEnquiry from "./pages/ClientEnquiry";
import PublicFormView from "./components/PublicFormViewer";
import WorkflowArchitect from "./pages/WorkflowArchitect";
import WorkflowDashboard from "./pages/Workflowdashboard";

const Home = lazy(() =>
  import("./pages/Home").then((module) => ({ default: module.Home })),
);
const About = lazy(() =>
  import("./pages/About").then((module) => ({ default: module.About })),
);

const JohnSamuelPage = lazy(() => import("./pages/Partnerships/johnsamuel"));
const ShaileshSivan = lazy(() => import("./pages/Partnerships/shaileshsivan"));
const AlenJacob = lazy(() => import("./pages/Partnerships/alenJacob"));
const Blog = lazy(() =>
  import("./pages/Blog").then((module) => ({ default: module.Blog })),
);
const Contact = lazy(() =>
  import("./pages/Contact").then((module) => ({ default: module.Contact })),
);
const Advertise = lazy(() => import("./pages/Advertise"));
const Services = lazy(() => import("./pages/Services"));
const News = lazy(() => import("./pages/News"));
const NewsArticle = lazy(() => import("./pages/NewsArticle"));
const Playbook2027 = lazy(() => import("./pages/Playbook2027"));
const CompanyAchievements = lazy(() => import("./pages/CompanyAchievements"));
const NotFound = lazy(() =>
  import("./pages/NotFound").then((module) => ({ default: module.NotFound })),
);

const Careers = lazy(() => import("./pages/Careers").then(module => ({ default: module.Careers })));
const OurWork = lazy(() => import("./pages/OurWork").then(module => ({ default: module.OurWork })));
const Team = lazy(() => import("./pages/Team").then(module => ({ default: module.Team })));
const EmployeePage = lazy(() => import("./pages/Team/EmployeePage"));
const ATSChecker = lazy(() => import("./pages/Resume/ATSChecker"));
const ResumeGenerator = lazy(() => import("./pages/Resume/ResumeGenerator"));
const AuthPage = lazy(() => import("./pages/UserRegistration"));
const Verification = lazy(() => import("./pages/UserVerification"));
const AdminCreateJob = lazy(() => import("./pages/CreateJob"));
const EditUser = lazy(() => import("./pages/EditUser"));
const DashboardX = lazy(() => import("./pages/DashboardX"));
const BlogDashboard = lazy(() => import("./pages/Blog/BlogDashboard"));
const UserManagement = lazy(() => import("./pages/UserManagement"));
const TeamDashboard = lazy(() => import("./pages/TeamDashboard"));
const AdminTeamDashboard = lazy(() => import("./pages/AdminTeamDashboard"));
const AllApplications = lazy(() => import("./pages/AllApplications"));
const AdminPostersDashboard = lazy(() => import("./pages/AdminPostersDashboard"));
const AdminReelsDashboard = lazy(() => import("./pages/AdminReelsDashboard"));
const ResumeMarketplacePage = lazy(() => import("./pages/ResumeMarketplace/ResumeMarketplacePage"));
const ResumeDetailPage = lazy(() => import("./pages/ResumeMarketplace/ResumeDetailPage"));
const MyResumePurchasesPage = lazy(() => import("./pages/ResumeMarketplace/MyPurchasesPage"));
const ResumeMarketplaceAdmin = lazy(() => import("./pages/admin/ResumeMarketplaceAdmin"));
const DynamicReportsAdmin = lazy(() => import("./pages/admin/DynamicReportsAdmin"));
const DynamicReportPage = lazy(() => import("./pages/DynamicReportPage"));
const CampaignBooking = lazy(() => import("./pages/CampaignBooking"));
const CampaignAdmin = lazy(() => import("./pages/CampaignAdmin"));
const MyInvoices = lazy(() => import("./pages/MyInvoices"));
const ResetPassword = lazy(() =>

  import("./pages/ForgetPassword").then((module) => ({
    default: module.ResetPassword,
  })),
);
const Sakilan = lazy(() => import("./pages/Partnerships/sakilan"));
const Partner2 = lazy(() => import("./pages/Partnerships/Partner2"));
const Chocochi = lazy(() => import("./pages/Chocochi"));
const Solutions = lazy(() => import("./pages/Solutions/Solutions"));
const DigitalBusinessCard = lazy(() => import("./pages/DigitalBusinessCard"));
const DigitalCardLeadsDashboard = lazy(() => import("./pages/DigitalCardLeadsDashboard"));

// Lazy-loaded Components
const AddAchievementForm = lazy(
  () => import("./components/AddAchievementForm"),
);
const AddEvent = lazy(() => import("./components/AddEvent"));
const AddReview = lazy(() => import("./components/AddReview"));
const AdTechIntegration = lazy(() => import("./components/AdTechIntegration"));
const AdminPanel = lazy(() => import("./components/AdminPannel"));
const AnalyticsWidget = lazy(() => import("./components/Analytics"));
const ApiMarketingPage = lazy(() => import("./components/ApiMarketing"));
const BlogDetail = lazy(() => import("./components/BlogDetail"));
const CandidateProfile = lazy(
  () => import("./components/HrForum/CandidateProfile"),
);
const CareerDetail = lazy(() => import("./components/CareerDetail"));
const ContentMarketing = lazy(() => import("./components/ContentMarketing"));
const CookiePolicy = lazy(() => import("./components/CookiePolicy"));
const Disclaimer = lazy(() => import("./components/Disclaimer"));
const Events = lazy(() => import("./components/Events"));
const ForgotPassword = lazy(() =>
  import("./components/ForgetPassword").then((module) => ({
    default: module.ForgotPassword,
  })),
);
const HRForum = lazy(() => import("./components/HrForum/Home"));
const JobDetails = lazy(() => import("./components/HrForum/JobDetails"));
const JobPosting = lazy(() => import("./components/HrForum/JobPosting"));
const HrMessages = lazy(() => import("./components/HrForum/HrMessages"));
const JobsList = lazy(() => import("./components/HrForum/JobListing"));
const JobApplicants = lazy(() => import("./components/HrForum/JobApplicants"));
const JohnSamuel = lazy(() => import("./components/JohnSamuel"));
const Landing = lazy(() => import("./components/ExternalPortfolio"));
const Leaderboard = lazy(() => import("./components/Leaderboard"));
const Logout = lazy(() => import("./components/Logout"));
const Niche = lazy(() => import("./components/Niche"));
const Partnership = lazy(() => import("./components/Partnership"));
const PerformanceMarketing = lazy(  () => import("./components/PerformanceMarketing"),);
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const EditorialStandards = lazy(() => import("./components/EditorialStandards"));
const CodeOfEthics = lazy(() => import("./components/CodeOfEthics"));
const ProfilePage = lazy(() => import("./components/Profile"));
const Sivaprasad = lazy(() => import("./components/Sivaprasad"));
const SubmitBlog = lazy(() => import("./components/SubmitBlog"));
const ViewEvents = lazy(() => import("./components/ViewEvents"));
const WebDevelopment = lazy(() => import("./components/WebDevelopment"));
const PartnershipTemplateSelector = lazy(() => import("./pages/Partnerships/PartnershipTemplate/PartnershipTemplateSelector"));
const PartnershipDataForm = lazy(() => import("./pages/Partnerships/PartnershipTemplate/PartnershipDataForm"));
const InfluencerDataForm = lazy(() => import("./pages/Partnerships/PartnershipTemplate/InfluencerDataForm"));
const DynamicPartnershipPage = lazy(() => import("./pages/Partnerships/PartnershipTemplate/DynamicPartnershipPage"));
const PartnerRegister = lazy(() => import("./pages/Partnerships/PartnershipTemplate/PartnerRegister"));
const PartnerLogin = lazy(() => import("./pages/Partnerships/PartnershipTemplate/PartnerLogin"));
const PartnerDashboard = lazy(() => import("./pages/Partnerships/PartnershipTemplate/PartnerDashboard"));
const PartnerDashboardHub = lazy(() => import("./pages/Partnerships/PartnershipTemplate/PartnerDashboardHub"));
const StudentShowcase = lazy(() => import("./pages/Partnerships/StudentShowcase"));
// TREASURE HUNT DISABLED: const TreasureHunt = lazy(() => import("./pages/TreasureHunt/TreasureHunt"));
const SuntipsClaims = lazy(() => import("./pages/SuntipsClaims"));
const ChocochiForm = lazy(() => import("./pages/ChocochiForm"));
const FifaWorldcup = lazy(() => import("./pages/Fifa World Cup/FifaWorldcup"));
const FifaPredictionsList = lazy(() => import("./pages/Fifa World Cup/FifaPredictionsList"));

// Audit Reports Module
const AuditRevealPage = lazy(() => import("./pages/AuditReports/RevealPage"));
const AuditArchivePage = lazy(() => import("./pages/AuditReports/ArchivePage"));
const AuditClientList = lazy(() => import("./pages/AuditReports/ClientList"));
const AuditClientProfile = lazy(() => import("./pages/AuditReports/ClientProfile"));
const AuditUploadReport = lazy(() => import("./pages/AuditReports/UploadReport"));
const DocumentViewerPage = lazy(() => import("./pages/AuditReports/DocumentViewerPage"));

// TREASURE HUNT DISABLED:
// import FloatingTreasureHuntClue from "./components/FloatingTreasureHuntClue";
// import TreasureHuntTimer from "./components/TreasureHuntTimer";
// import { toast } from "react-toastify";
// import { 
//   updateTreasureHuntActivity, 
//   checkTreasureHuntInactivity, 
//   checkTreasureHuntTimeout,
//   getTreasureHuntStep, 
//   CLUES 
// } from "./utils/treasureHunt";
import TermsOfService from "./components/TermsOfService";
import Pooja from "./pages/Partnerships/Pooja";
import ReporterAssetArchitecture from "./pages/static_pages/ReporterAssetArchitecture";
import Securityoperationalreport from "./pages/AuditReports/Securityoperationalreport";
import AshasharathReport from "./pages/AuditReports/AshasharatReport";

function ConditionalFooter() {
  const location = useLocation();
  const hideFooterRoutes = [
    "/sham-sk",
    "/digital-business-card",
    "/admin/lead-capture",
    "/partnership",
    "/dashboard",
    "/user-management",
    "/analytics",
    "/achievements-form",
    "/add-user",
    "/edit-user",
    "/add-review",
    "/hr-forum",
    "/apply-job",
    "/job-details",
    "/job-listing",
    "/job-applicants",
    "/candidate-profile",
    "/team/admin",
    "/team/dashboard",
    "/client-portal",
    "/client-login",
    "/client-dashboard",
    "/admin",
    "/ajnoradashboard",
    "/chocochi-spin",
    "/admin/suntips-claims",
    "/admin/posters",
    "/admin/resume-marketplace",
    "/admin/dynamic-reports",
    "/reports",
    "/treasure-hunt",
    "/leaderboard",
    "/chocochi",
    "/chocochi-form",
    "/audit-reports/view",
  ];
  const isIndividualTeamPage = location.pathname.toLowerCase().startsWith("/team/") && location.pathname.toLowerCase() !== "/team/";

  const shouldHide = isIndividualTeamPage || hideFooterRoutes.some((route) => {
    const normalizedPath = location.pathname.toLowerCase().replace(/\/$/, "");
    const normalizedRoute = route.toLowerCase().replace(/\/$/, "");
    return normalizedPath === normalizedRoute || normalizedPath.startsWith(normalizedRoute + "/");
  });

  return shouldHide ? null : <Footer />;
}

function ConditionalNavbar() {
  const location = useLocation();
  const hideNavbarRoutes = [
    "/sham-sk",
    "/digital-business-card",
    "/admin/lead-capture",
    "/partnership",
    "/dashboard",
    "/user-management",
    "/analytics",
    "/achievements-form",
    "/add-user",
    "/edit-user",
    "/add-review",
    "/hr-forum",
    "/apply-job",
    "/job-details",
    "/job-listing",
    "/job-applicants",
    "/candidate-profile",
    "/client-portal",
    "/client-login",
    "/client-dashboard",
    "/admin",
    "/ajnoradashboard",
    "/chocochi-spin",
    "/admin/suntips-claims",
    "/admin/posters",
    "/admin/resume-marketplace",
    "/admin/dynamic-reports",
    "/reports",
    "/treasure-hunt",
    "/chocochi",
    "/chocochi-form",
    "/audit-reports/view"
  ];


  const shouldHide = hideNavbarRoutes.some((route) => {
    const normalizedPath = location.pathname.toLowerCase().replace(/\/$/, "");
    const normalizedRoute = route.toLowerCase().replace(/\/$/, "");
    return normalizedPath === normalizedRoute || normalizedPath.startsWith(normalizedRoute + "/");
  });

  return shouldHide ? null : <Navbar />;
}

function ConditionalChatbot() {
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  // Define actual partner slugs that should have the chatbot
  const actualPartnerSlugs = [
    "ranjit",
    "sivaprasad",
    "partner1",
    "partner-1",
    "johnsamuel",
    "shailesh-sivan",
    "alen-jacob",
    "cheriyan",
    "sakilan"
  ];

  const isActualPartnerPage = actualPartnerSlugs.some(slug =>
    path === `/partnership/${slug.toLowerCase()}`
  );

  return isActualPartnerPage ? <PartnershipChatbot key={path} /> : null;
}

const lenisOptions = {
  duration: 1.05,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  syncTouch: false,
  allowNestedScroll: true,
  infinite: false,
  prevent: (node) => {
    let current = node;
    while (current && current !== document.body) {
      if (current.hasAttribute && (
        current.hasAttribute('data-lenis-prevent') ||
        current.hasAttribute('data-lenis-prevent-wheel') ||
        current.hasAttribute('data-lenis-prevent-touch')
      )) {
        return true;
      }
      current = current.parentNode;
    }
    return false;
  }
};

function ScrollMotionPreference() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      lenis.options.smoothWheel = !preference.matches;
      if (preference.matches && !lenis.isStopped) {
        lenis.scrollTo(lenis.actualScroll, { immediate: true });
      }
    };

    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [lenis]);

  return null;
}

function App() {
  /* TREASURE HUNT DISABLED
  useEffect(() => {
    let activityInterval = null;
    let isTracking = false;
    let lastSavedTime = 0;

    const handleUserActivity = () => {
      const now = Date.now();
      // Throttle localStorage updates to once every 2 seconds
      if (now - lastSavedTime > 2000) {
        updateTreasureHuntActivity();
        lastSavedTime = now;
      }
    };

    const setupInactivityTracking = () => {
      const timeoutHappened = checkTreasureHuntTimeout();
      if (timeoutHappened) {
        toast.warning("Treasure Hunt reset: 30-minute time limit exceeded.", {
          toastId: "treasure_hunt_timeout_reset"
        });
        cleanupTracking();
        return;
      }

      const step = getTreasureHuntStep();
      const isClaimed = localStorage.getItem('treasure_hunt_claimed') === 'true';
      const isGameActive = step > 0 && step <= CLUES.length && !isClaimed;

      if (isGameActive && !isTracking) {
        // Start tracking activity
        isTracking = true;
        window.addEventListener("mousemove", handleUserActivity, { passive: true });
        window.addEventListener("keydown", handleUserActivity, { passive: true });
        window.addEventListener("click", handleUserActivity, { passive: true });
        window.addEventListener("scroll", handleUserActivity, { passive: true });
        window.addEventListener("touchstart", handleUserActivity, { passive: true });

        // Periodically check timeout and inactivity (every 5 seconds)
        activityInterval = setInterval(() => {
          const timeoutHappenedSec = checkTreasureHuntTimeout();
          if (timeoutHappenedSec) {
            toast.warning("Treasure Hunt reset: 30-minute time limit exceeded.", {
              toastId: "treasure_hunt_timeout_reset"
            });
            cleanupTracking();
            return;
          }

          const resetHappened = checkTreasureHuntInactivity();
          if (resetHappened) {
            toast.warning("Treasure Hunt progress reset due to 1 hour of inactivity.", {
              toastId: "treasure_hunt_inactivity_reset" // prevent duplicate toasts
            });
            cleanupTracking();
          }
        }, 5000);
      } else if (!isGameActive && isTracking) {
        // Stop tracking if game is no longer active
        cleanupTracking();
      }
    };

    const cleanupTracking = () => {
      isTracking = false;
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.removeEventListener("click", handleUserActivity);
      window.removeEventListener("scroll", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
      if (activityInterval) {
        clearInterval(activityInterval);
        activityInterval = null;
      }
    };

    // Run setup initially
    setupInactivityTracking();

    // Listen for state changes (e.g. when treasure hunt starts/stops/advances/resets)
    window.addEventListener("treasure_hunt_update", setupInactivityTracking);

    return () => {
      cleanupTracking();
      window.removeEventListener("treasure_hunt_update", setupInactivityTracking);
    };
  }, []);
  */

  return (
    <ReactLenis root options={lenisOptions}>
      <ScrollMotionPreference />
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
        <ConditionalNavbar />
        <RouteSeo />
        <AdSenseLoader />
        <RobotsControl />
        <CookieConsent />
        <ConditionalChatbot />
        <BureauBuddy />
        <ScrollTop />
        {/* TREASURE HUNT DISABLED: <FloatingTreasureHuntClue /> */}
        {/* TREASURE HUNT DISABLED: <TreasureHuntTimer /> */}
        {/* <AdsContainer /> */}
        <Suspense>
          <Routes>
            <Route path="/sham-sk" element={<DigitalBusinessCard />} />
            <Route path="/digital-business-card" element={<DigitalBusinessCard />} />
            <Route path="/admin/lead-capture" element={<AdminRoute><Navbar /><DigitalCardLeadsDashboard /><Footer /></AdminRoute>} />
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/pdf-tools" element={<Solutions />} />
            <Route path="/pdf-tools/:toolUrl" element={<Solutions />} />
            <Route path="/image-tools" element={<Solutions />} />
            <Route path="/image-tools/:toolUrl" element={<Solutions />} />
            <Route path="/content-tools" element={<Solutions />} />
            <Route path="/content-tools/:toolUrl" element={<Solutions />} />
            <Route path="/ai-studio" element={<Solutions />} />
            <Route path="/ai-studio/:toolUrl" element={<Solutions />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blogs" element={<Navigate to="/blog" replace />} />
            <Route path="/clickup" element={<Clickup />} />
            <Route
              path="/blog/submit"
              element={
                <SubmitBlog />
              }
            />
            <Route
              path="/blog/dashboard"
              element={
                <BlogDashboard />
              }
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/advertise" element={<Advertise />} />
            <Route path="/services" element={<Services />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/2027-playbook" element={<Playbook2027 />} />
            <Route path="/news/:slug" element={<NewsArticle />} />
            <Route path="/youtube-campaign" element={<CampaignBooking />} />
            <Route path="/client/campaigns" element={<ProtectedRoute><ClientCampaigns /></ProtectedRoute>} />
            <Route path="/client/campaigns/:campaignId/analytics" element={<ProtectedRoute><ClientCampaignAnalytics /></ProtectedRoute>} />
            <Route path="/my-invoices" element={<ProtectedRoute><MyInvoices /></ProtectedRoute>} />
            <Route path="/events" element={<Events />} />
            <Route
              path="/events/manage"
              element={
                <AdminRoute>
                  <ViewEvents />
                </AdminRoute>
              }
            />
            <Route
              path="/events/add"
              element={
                <AdminRoute>
                  <AddEvent />
                </AdminRoute>
              }
            />
            <Route
              path="/enquiry-form"
              element={
                <AjinorahForm />
              }
            />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/editorial-standards" element={<EditorialStandards />} />
            <Route path="/code-of-ethics" element={<CodeOfEthics />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/our-works" element={<OurWork />} />
            <Route path="/achievements" element={<CompanyAchievements />} />
            <Route path="/ats-checker" element={<ATSChecker />} />
            <Route path="/resume-generator" element={<ResumeGenerator />} />

            <Route path="/blogs/:slug" element={<BlogDetail />} />
            <Route path="/careers/:slug" element={<CareerDetail />} />
            <Route path="/hr-forum" element={<HRForum />} />
            <Route path="/apply-job" element={<JobPosting />} />
            <Route path="/job-details/:id" element={<JobDetails />} />
            <Route path="/job-listing" element={<JobsList />} />
            <Route path="/job-applicants/:jobId" element={<JobApplicants />} />
            <Route path="/candidate-profile/:applicationId" element={<CandidateProfile />} />
            <Route path="/hr-messages" element={<HrMessages />} />
            <Route path="/proof" element={<Verification />} />

            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/logout" element={<Logout />} />

            <Route
              path="/api-marketing-agency-in-kochi"
              element={<ApiMarketingPage />}
            />
            <Route
              path="/performance-marketing-agency-in-kochi"
              element={<PerformanceMarketing />}
            />

            <Route
              path="/niche-marketing-agency-in-kochi"
              element={<Niche />}
            />
            <Route
              path="/content-marketing-agency-in-kochi"
              element={<ContentMarketing />}
            />
            <Route
              path="/adTech-marketing-agency-in-kochi"
              element={<AdTechIntegration />}
            />
            <Route
              path="/web-development-agency-in-kochi"
              element={<WebDevelopment />}
            />
            <Route path="/dashboard" element={<DashboardX />} />

            <Route path="/team" element={<Team />} />
            <Route path="/team/:slug" element={<EmployeePage />} />

            <Route path="/team/dashboard"
              element={
                <ProtectedRoute>
                  <TeamDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/team/admin"
              element={
                <AdminRoute>
                  <AdminTeamDashboard />
                </AdminRoute>
              }
            />

            <Route path="/admin"
              element={
                <AdminRoute>
                  <AdminPanel />
                </AdminRoute>
              }
            />
            <Route path="/admin/youtube-campaigns" element={<AdminRoute><Navbar /><CampaignAdmin /><Footer /></AdminRoute>} />
            <Route
              path="/admin/posters"
              element={
                <AdminRoute>
                  <AdminPostersDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/reels"
              element={
                <AdminRoute>
                  <AdminReelsDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/billing"
              element={
                <AdminRoute>
                  <AdminBillingDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/billing/list"
              element={
                <AdminRoute>
                  <AdminPaymentsList />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/billing/create"
              element={
                <AdminRoute>
                  <AdminPaymentDetail />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/billing/:id"
              element={
                <AdminRoute>
                  <AdminPaymentDetail />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/subscriptions"
              element={
                <AdminRoute>
                  <Navbar />
                  <AdminSubscriptionManagement />
                  <Footer />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/subscriptions/:id"
              element={
                <AdminRoute>
                  <Navbar />
                  <AdminSubscriptionDetail />
                  <Footer />
                </AdminRoute>
              }
            />
            <Route
              path="/jobs/create"
              element={
                <AdminRoute>
                  <AdminCreateJob />
                </AdminRoute>
              }
            />
            <Route path="/edit-user/:id"
              element={
                <AdminRoute>
                  <EditUser />
                </AdminRoute>
              }
            />
            <Route path="/add-user"
              element={
                <AdminRoute>
                  <EditUser />
                </AdminRoute>
              }
            />
            <Route
              path="/user-management"
              element={
                <AdminRoute>
                  <UserManagement />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/applications"
              element={
                <AdminRoute>
                  <AllApplications />
                </AdminRoute>
              }
            />

            <Route path="/client-form" element={<AjinorahForm />} />
            <Route path="/client-dashboard" element={<ClientDashboard />} />
            <Route path="/dashboard/payments" element={
              <ProtectedRoute>
                <ClientPayments />
              </ProtectedRoute>
            } />
            <Route path="/my-subscription" element={
              <ProtectedRoute>
                <MySubscription />
              </ProtectedRoute>
            } />
            <Route path="/youtube-architecture" element={<ReporterAssetArchitecture />} />
            <Route path="/client-portal" element={<CDashboard />} />
            <Route path="/client-login" element={<CLogin />} />
            <Route path="/admin/clickup-clients" element={<AdminRoute><AdminClickupClients /></AdminRoute>} />
            <Route path="/api-marketing-dashboard" element={<AdminRoute><ApiMarketingDashboard /></AdminRoute>} />
            <Route path="/media-dashboard" element={<AdminRoute><MediaDashboard /></AdminRoute>} />
            <Route path="/admin/suntips-claims" element={<AdminRoute><SuntipsClaims /></AdminRoute>} />
            <Route path="/ajnoradashboard" element={<AdminRoute><AjnoraDashboard /></AdminRoute>} />
            <Route path="/ajnoradashboard/:id" element={<AdminRoute><AjnoraDashboard /></AdminRoute>} />
            <Route path="/client-enquiry" element={<AdminRoute><ClientEnquiry /></AdminRoute>} />            
            <Route path="/form/:slug" element={<PublicFormView />} />  {/* ← add this */}
            <Route path="/work-architect" element={<WorkflowArchitect />} />  {/* ← add this */}
            <Route path="/workflow-dashboard" element={<WorkflowDashboard />} />
            <Route
              path="/data-intake"
              element={
                <CodeProtectedRoute>
                  <Revanth />
                </CodeProtectedRoute>
              }
            />
            <Route path="/cm-dashboard" element={<IntakeDashboard />} />
            <Route path="/security-operational-report" element={<Securityoperationalreport />} />
            <Route path="/ashasharath-report" element={<AshasharathReport />} />
            <Route path="/analytics" element={<AnalyticsWidget />} />
            <Route
              path="/achievements-form" element={
                <AdminRoute>
                  <AddAchievementForm />
                </AdminRoute>
              }
            />
            <Route path="/add-review" element={<AddReview />} />
            <Route path="/partners" element={<Partnership />} />
            <Route path="/partnership/Ranjit" element={<Landing />} />
            <Route path="/partnership/Sivaprasad" element={<Sivaprasad />} />
            <Route path="/partnership/Partner1" element={<Partner1 />} />
            <Route path="/partnership/JohnSamuel" element={<JohnSamuelPage />} />
            <Route path="/partnership/shailesh-sivan" element={<ShaileshSivan />} />
            <Route path="/partnership/alen-jacob" element={<AlenJacob />} />
            <Route path="/partnership/cheriyan" element={<CheriyanPage />} />
            <Route path="/partnership/sakilan" element={<Sakilan />} />
            <Route path="/team/pooja" element={<Pooja />} />
            <Route path="/partnership/:slug" element={<DynamicPartnershipPage />} />
            <Route path="/partners/select-template" element={<PartnershipTemplateSelector />} />
            <Route path="/partners/create-portfolio" element={<PartnershipDataForm />} />
            <Route path="/partners/create-influencer" element={<InfluencerDataForm />} />
            <Route path="/partners/register" element={<PartnerRegister />} />
            <Route path="/partners/login" element={<PartnerLogin />} />
            <Route path="/partners/dashboard" element={<PartnerDashboardHub />} />
            <Route path="/partners/manage" element={<PartnerDashboard />} />
            <Route path="/partners/students" element={<StudentShowcase />} />
            <Route path="/partnership/Partner2" element={<Partner2 />} />
            <Route path="/chocochi" element={<Chocochi />} />
            <Route path="/chocochi-form" element={<ChocochiForm />} />
            {/* TREASURE HUNT DISABLED: <Route path="/treasure-hunt" element={<TreasureHunt />} /> */}
            <Route path="/fifa-world-cup" element={<FifaWorldcup />} />
            <Route path="/fifa-predictions" element={<FifaPredictionsList />} />

            {/* ── Audit Reports – User Portal ─────────────────────── */}
            <Route
              path="/audit-reports"
              element={
                <ProtectedRoute>
                  <AuditRevealPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/audit-reports/archive"
              element={
                <ProtectedRoute>
                  <AuditArchivePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/audit-reports/view/:reportId"
              element={
                <ProtectedRoute>
                  <DocumentViewerPage />
                </ProtectedRoute>
              }
            />

            {/* ── Audit Reports – Admin Portal ─────────────────────── */}
            <Route
              path="/admin/audit-reports"
              element={
                <AdminRoute>
                  <AuditClientList />
                </AdminRoute>
              }
            />
            <Route path="/admin/dynamic-reports" element={<AdminRoute><Navbar /><DynamicReportsAdmin /><Footer /></AdminRoute>} />
            <Route path="/reports/:slug" element={<><Navbar /><DynamicReportPage /><Footer /></>} />
            <Route
              path="/admin/audit-reports/client/:clientId"
              element={
                <AdminRoute>
                  <AuditClientProfile />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/audit-reports/upload"
              element={
                <AdminRoute>
                  <AuditUploadReport />
                </AdminRoute>
              }
            />

            {/* ── Resume Marketplace ─────────────────────── */}
            <Route
              path="/resume-marketplace"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <ResumeMarketplacePage />
                  <Footer />
                </ProtectedRoute>
              }
            />
            <Route
              path="/resume-marketplace/my-purchases"
              element={
                <ProtectedRoute>
                  <MyResumePurchasesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/resume-marketplace/:id"
              element={
                <ProtectedRoute>
                  <ResumeDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/resume-marketplace"
              element={
                <AdminRoute>
                  <ResumeMarketplaceAdmin />
                </AdminRoute>
              }
            />

            <Route path="/*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <ConditionalFooter />
      </BrowserRouter>
    </ReactLenis>
  );
}

export default App;
