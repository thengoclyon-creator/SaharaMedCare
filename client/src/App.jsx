import React, { useEffect, useState } from 'react';
import AppShell from './components/AppShell';
import AuthModal from './components/AuthModal';
import GuideModal from './components/GuideModal';
import LoginOtpView from './components/LoginOtpView';
import OperationsDashboardView from './components/OperationsDashboardView';
import {
  PortalAppointmentsView,
  PortalProfileView,
} from './components/PortalAppointmentsAndProfileView';
import PortalChatbotView from './components/PortalChatbotView';
import PortalDicomViewerView from './components/PortalDicomViewerView';
import PortalHomeView from './components/PortalHomeView';
import PortalReportExportView from './components/PortalReportExportView';
import PortalResultDetailView from './components/PortalResultDetailView';
import PortalResultsListView from './components/PortalResultsListView';
import PortalSampleTrackingView from './components/PortalSampleTrackingView';
import PriceCatalogModal from './components/PriceCatalogModal';
import { mockPatients } from './data/mockLabData';
import {
  FIGMA_DEFAULT_PATIENT,
  buildPortalDatasetFromPatient,
  resolveInitialPatient,
} from './data/portalData';
import {
  checkBackendStatus,
  getStoredAuth,
  logoutAuth,
  lookupPatientApi,
} from './services/api';

export default function App() {
  const storedUser = getStoredAuth()?.user || null;

  const [authUser, setAuthUser] = useState(storedUser);
  const [authenticated, setAuthenticated] = useState(Boolean(storedUser));
  const [portalMode, setPortalMode] = useState(
    storedUser?.role === 'DOCTOR' ? 'operations' : 'patient'
  );
  const [activeRoute, setActiveRoute] = useState(
    storedUser?.role === 'DOCTOR' ? 'ops-overview' : 'home'
  );

  const [patient, setPatient] = useState(() => resolveInitialPatient(storedUser));
  const [selectedResultId, setSelectedResultId] = useState(
    () => resolveInitialPatient(storedUser).results?.[0]?.id || 'XN-250608-042'
  );
  const [chatbotPrompt, setChatbotPrompt] = useState('');

  const [globalSearch, setGlobalSearch] = useState('');
  const [backendOnline, setBackendOnline] = useState(false);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [priceCatalogOpen, setPriceCatalogOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    checkBackendStatus().then((status) => {
      setBackendOnline(status.online);
      if (status.online && storedUser?.role === 'PATIENT' && storedUser?.patientId) {
        lookupPatientApi(storedUser.patientId, storedUser.phoneNumber || '')
          .then((res) => {
            if (res?.data) {
              const mapped = buildPortalDatasetFromPatient(res.data);
              setPatient(mapped);
              setSelectedResultId(mapped.results[0]?.id || 'XN-250608-042');
            }
          })
          .catch(() => {
            // Keep local portal dataset when offline or patient not yet in MySQL
          });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedResult =
    patient.results.find((r) => r.id === selectedResultId) || patient.results[0];

  const applyPatientDataset = (dataset) => {
    setPatient(dataset);
    setSelectedResultId(dataset.results?.[0]?.id || 'XN-250608-042');
  };

  const handleLookupPatient = async (code, phone = '') => {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode) return;

    if (
      authUser?.role === 'PATIENT' &&
      authUser?.patientId &&
      cleanCode !== authUser.patientId.toUpperCase()
    ) {
      setLookupError(
        `Vì bảo mật thông tin y tế, tài khoản Bệnh nhân chỉ được xem hồ sơ của chính mình (${authUser.patientId}).`
      );
      return;
    }

    setLookupLoading(true);
    setLookupError('');

    try {
      if (cleanCode === 'PID-0084-2519') {
        applyPatientDataset(FIGMA_DEFAULT_PATIENT);
        return;
      }

      if (mockPatients[cleanCode] && !backendOnline) {
        applyPatientDataset(buildPortalDatasetFromPatient(mockPatients[cleanCode]));
        return;
      }

      const res = await lookupPatientApi(cleanCode, phone);
      if (res?.data) {
        applyPatientDataset(buildPortalDatasetFromPatient(res.data));
      } else {
        setLookupError(`Không tìm thấy hồ sơ với mã "${cleanCode}".`);
      }
    } catch (err) {
      if (mockPatients[cleanCode]) {
        applyPatientDataset(buildPortalDatasetFromPatient(mockPatients[cleanCode]));
      } else {
        setLookupError(
          err.message || `Không tìm thấy hồ sơ "${cleanCode}". Thử PID-0084-2519 hoặc BN2026-089.`
        );
      }
    } finally {
      setLookupLoading(false);
    }
  };

  const handleOtpLogin = async (identifier) => {
    const clean = identifier.trim().toUpperCase();

    if (clean === 'PID-0084-2519' || clean === '0912345678' || clean === '079195008419') {
      applyPatientDataset(FIGMA_DEFAULT_PATIENT);
      setAuthenticated(true);
      setPortalMode('patient');
      setActiveRoute('home');
      return;
    }

    if (mockPatients[clean]) {
      applyPatientDataset(buildPortalDatasetFromPatient(mockPatients[clean]));
      setAuthenticated(true);
      setPortalMode('patient');
      setActiveRoute('home');
      return;
    }

    if (backendOnline) {
      const res = await lookupPatientApi(clean, '');
      if (res?.data) {
        applyPatientDataset(buildPortalDatasetFromPatient(res.data));
        setAuthenticated(true);
        setPortalMode('patient');
        setActiveRoute('home');
        return;
      }
    }

    // Fallback: mở hồ sơ mặc định của cổng bệnh nhân
    applyPatientDataset(FIGMA_DEFAULT_PATIENT);
    setAuthenticated(true);
    setPortalMode('patient');
    setActiveRoute('home');
  };

  const handlePasswordAuthSuccess = (user) => {
    setAuthUser(user);
    setAuthenticated(true);
    setLookupError('');

    if (user?.role === 'DOCTOR') {
      setPortalMode('operations');
      setActiveRoute('ops-overview');
      return;
    }

    setPortalMode('patient');
    setActiveRoute('home');
    if (user?.patientId) {
      handleLookupPatient(user.patientId, user.phoneNumber || '');
    } else {
      applyPatientDataset(FIGMA_DEFAULT_PATIENT);
    }
  };

  const handleLogout = () => {
    logoutAuth();
    setAuthUser(null);
    setAuthenticated(false);
    setPortalMode('patient');
    setActiveRoute('home');
    setLookupError('');
  };

  const handleSwitchMode = (nextMode) => {
    setPortalMode(nextMode);
    setActiveRoute(nextMode === 'operations' ? 'ops-overview' : 'home');
  };

  const handleGlobalSearchSubmit = (query) => {
    const q = (query || '').trim();
    if (!q) return;
    const upper = q.toUpperCase();
    if (upper.startsWith('BN') || upper.startsWith('PID')) {
      handleLookupPatient(upper);
      setActiveRoute('results');
      return;
    }
    setActiveRoute('results');
  };

  const handleSelectResultFromList = (item) => {
    setSelectedResultId(item.id);
    if (item.categoryType === 'DICOM' && item.studyInfo) {
      setActiveRoute('dicom');
    } else {
      setActiveRoute('result-detail');
    }
  };

  const handleOpenDicomFromDetail = (result) => {
    if (result?.studyInfo) {
      setSelectedResultId(result.id);
      setActiveRoute('dicom');
      return;
    }
    const related =
      patient.results.find((r) => r.id === result?.relatedStudyId) ||
      patient.results.find((r) => r.categoryType === 'DICOM');
    if (related) {
      setSelectedResultId(related.id);
    }
    setActiveRoute('dicom');
  };

  if (!authenticated) {
    return (
      <>
        <LoginOtpView
          onLoginSuccess={handleOtpLogin}
          onEnterOperations={() => {
            setAuthenticated(true);
            setPortalMode('operations');
            setActiveRoute('ops-overview');
          }}
          onOpenPasswordAuth={(mode) => {
            setAuthModalMode(mode);
            setAuthModalOpen(true);
          }}
        />
        {authModalOpen && (
          <AuthModal
            isOpen={authModalOpen}
            initialMode={authModalMode}
            onClose={() => setAuthModalOpen(false)}
            onAuthSuccess={handlePasswordAuthSuccess}
          />
        )}
      </>
    );
  }

  return (
    <>
      <AppShell
        mode={portalMode}
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        patient={patient}
        globalSearch={globalSearch}
        onGlobalSearchChange={(val) => {
          setGlobalSearch(val);
          if (portalMode === 'patient' && val.trim().length > 0 && activeRoute === 'home') {
            setActiveRoute('results');
          }
        }}
        onGlobalSearchSubmit={handleGlobalSearchSubmit}
        onSwitchMode={handleSwitchMode}
        onOpenPriceCatalog={() => setPriceCatalogOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
        onLogout={handleLogout}
        backendOnline={backendOnline}
      >
        {portalMode === 'operations' ? (
          <OperationsDashboardView
            activeSubRoute={activeRoute}
            onNavigate={setActiveRoute}
            backendOnline={backendOnline}
          />
        ) : (
          <>
            {activeRoute === 'home' && (
              <PortalHomeView
                patient={patient}
                onOpenLatestResult={(targetId) => {
                  if (targetId) setSelectedResultId(targetId);
                  setActiveRoute('result-detail');
                }}
                onNavigate={setActiveRoute}
                onOpenGuide={() => setGuideOpen(true)}
              />
            )}

            {activeRoute === 'results' && (
              <PortalResultsListView
                results={patient.results}
                searchQuery={globalSearch}
                onSearchChange={setGlobalSearch}
                onSelectResult={handleSelectResultFromList}
              />
            )}

            {activeRoute === 'result-detail' && (
              <PortalResultDetailView
                patient={patient}
                result={selectedResult}
                onOpenDicom={handleOpenDicomFromDetail}
                onOpenReport={(res) => {
                  setSelectedResultId(res.id);
                  setActiveRoute('report');
                }}
                onOpenChatbot={(res) => {
                  setSelectedResultId(res.id);
                  setActiveRoute('chatbot');
                }}
                onBackToList={() => setActiveRoute('results')}
              />
            )}

            {activeRoute === 'tracking' && <PortalSampleTrackingView patient={patient} />}

            {activeRoute === 'chatbot' && (
              <PortalChatbotView
                patient={patient}
                results={patient.results}
                selectedResult={selectedResult}
                onSelectResult={(res) => setSelectedResultId(res.id)}
                initialPrompt={chatbotPrompt}
                onConsumeInitialPrompt={() => setChatbotPrompt('')}
              />
            )}

            {activeRoute === 'dicom' && (
              <PortalDicomViewerView
                result={selectedResult}
                onBack={() => setActiveRoute('result-detail')}
              />
            )}

            {activeRoute === 'report' && (
              <PortalReportExportView
                patient={patient}
                result={selectedResult}
                onBack={() => setActiveRoute('result-detail')}
              />
            )}

            {activeRoute === 'appointments' && (
              <PortalAppointmentsView
                patient={patient}
                onOpenGuide={() => setGuideOpen(true)}
              />
            )}

            {activeRoute === 'profile' && (
              <PortalProfileView
                patient={patient}
                onLookupPatient={handleLookupPatient}
                lookupLoading={lookupLoading}
                lookupError={lookupError}
                onOpenPriceCatalog={() => setPriceCatalogOpen(true)}
              />
            )}
          </>
        )}
      </AppShell>

      {priceCatalogOpen && (
        <PriceCatalogModal
          isOpen={priceCatalogOpen}
          onClose={() => setPriceCatalogOpen(false)}
        />
      )}

      {guideOpen && <GuideModal isOpen={guideOpen} onClose={() => setGuideOpen(false)} />}

      {authModalOpen && (
        <AuthModal
          isOpen={authModalOpen}
          initialMode={authModalMode}
          onClose={() => setAuthModalOpen(false)}
          onAuthSuccess={handlePasswordAuthSuccess}
        />
      )}
    </>
  );
}
