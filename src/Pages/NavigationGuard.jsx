import React, { useEffect } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { useUser } from "../Context/UserContext";

const NavigationGuard = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const navType = useNavigationType();
  const { user } = useUser();

  useEffect(() => {
    const stored = localStorage.getItem("lastPath");
    const defaultLast = "";
    const lastPath = stored || "/";
    const publicPaths = ["/", "/register", "/login"];

    if (navType === "POP") {
      if (!stored) {
        // first-time load, allow public pages, otherwise force to defaultLast
        if (publicPaths.includes(location.pathname)) {
          localStorage.setItem("lastPath", location.pathname);
          return;
        } else {
          navigate(lastPath, { replace: true });
          return;
        }
      }
    
      if (location.pathname !== lastPath) {
        navigate(lastPath, { replace: true });
      }
    } else {
      // PUSH or REPLACE -> user navigated within the app (link / programmatic), update lastPath
      localStorage.setItem("lastPath", location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, navType, user]);

  return children;
};

export default NavigationGuard;
