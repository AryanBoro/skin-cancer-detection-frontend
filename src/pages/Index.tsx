import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import DermaScanLandingPage from "@/components/ui/dermascan-landing-page";

const Index: React.FC = () => {
  const navigate = useNavigate();
  const goToScan = useCallback(() => navigate("/scan"), [navigate]);
  const goToDashboard = useCallback(() => navigate("/dashboard"), [navigate]);
  const goToLogin = useCallback(() => navigate("/login"), [navigate]);
  const goToSignup = useCallback(() => navigate("/signup"), [navigate]);

  return (
    <DermaScanLandingPage
      onScanClick={goToScan}
      onDashboardClick={goToDashboard}
      onLoginClick={goToLogin}
      onSignupClick={goToSignup}
    />
  );
};

export default Index;
