import { type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTitle from '@/components/PageTitle';
import ScrollToTop from '@/components/ScrollToTop';
import { AuthProvider, useAuth } from '@/lib/auth';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import WebsitePackages from '@/pages/WebsitePackages';
import WebsiteQuote from '@/pages/WebsiteQuote';
import AdminAgreements from '@/pages/admin/AdminAgreements';
import { agreementsEnabled } from '@/lib/agreements';
import Studio from '@/pages/Studio';
import Work from '@/pages/Work';
import ProjectDetail from '@/pages/ProjectDetail';
import Contact from '@/pages/Contact';
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminReviews from '@/pages/admin/AdminReviews';
import AdminProjects from '@/pages/admin/AdminProjects';
import AdminServices from '@/pages/admin/AdminServices';
import AdminClients from '@/pages/admin/AdminClients';
import AdminValues from '@/pages/admin/AdminValues';
import AdminMessages from '@/pages/admin/AdminMessages';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  if (loading) return null;
  if (!session) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PageTitle />
        <ScrollToTop />
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/reviews" element={<ProtectedRoute><AdminReviews /></ProtectedRoute>} />
          <Route path="/admin/projects" element={<ProtectedRoute><AdminProjects /></ProtectedRoute>} />
          <Route path="/admin/services" element={<ProtectedRoute><AdminServices /></ProtectedRoute>} />
          <Route path="/admin/clients" element={<ProtectedRoute><AdminClients /></ProtectedRoute>} />
          <Route path="/admin/stats" element={<Navigate to="/admin" replace />} />
          <Route path="/admin/values" element={<ProtectedRoute><AdminValues /></ProtectedRoute>} />
          {agreementsEnabled && <Route path="/admin/agreements" element={<ProtectedRoute><AdminAgreements /></ProtectedRoute>} />}
          <Route path="/admin/messages" element={<ProtectedRoute><AdminMessages /></ProtectedRoute>} />
          <Route path="*" element={
            <PublicLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                {agreementsEnabled && <Route path="/website-quote" element={<WebsiteQuote />} />}
                <Route path="/website-packages" element={<WebsitePackages />} />
                <Route path="/studio" element={<Studio />} />
                <Route path="/work" element={<Work />} />
                <Route path="/work/:slug" element={<ProjectDetail />} />
                <Route path="/about" element={<Navigate to="/studio" replace />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PublicLayout>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
