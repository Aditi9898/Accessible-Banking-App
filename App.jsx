import { useEffect, useRef, useState } from "react";
import Navbar from "./Components/Navbar";
import Toast from "./Components/Toast";
import useSpeech from "./hooks/useSpeech";
import { MOCK_USER } from "./data/mock";

import SignIn from "./Pages/SignIn";
import Home from "./Pages/Home";
import Transfer from "./Pages/Transfer";
import Help from "./Pages/Help";
import Accessibility from "./Pages/Accessibility";

export default function App() {
  // session
  const [signedIn, setSignedIn] = useState(false);
  const [pin, setPin] = useState("");

  // navigation
  const [page, setPage] = useState("home"); // home | transfer | help | access

  // accessibility settings
  const [fontScale, setFontScale] = useState(1.15);
  const [highContrast, setHighContrast] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);

  // NEW (Option 3 + 4)
  const [extraLargeButtons, setExtraLargeButtons] = useState(false);
  const [simplifiedMode, setSimplifiedMode] = useState(false);

  // toast
  const [toast, setToast] = useState("");
  const speak = useSpeech(voiceOn);
  const lastToastRef = useRef("");

  // apply CSS variables + theme toggles
  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--font-scale", String(fontScale));
    root.dataset.contrast = highContrast ? "high" : "normal";

    // Option 3: extra large touch targets
    root.style.setProperty("--touch", extraLargeButtons ? "70px" : "54px");
  }, [fontScale, highContrast, extraLargeButtons]);

  // speak toast messages
  useEffect(() => {
    if (!toast || toast === lastToastRef.current) return;
    lastToastRef.current = toast;
    speak(toast);
  }, [toast, speak]);

  const onSignIn = () => {
    if (pin.trim().length !== 4) {
      setToast("Please enter a 4-digit PIN.");
      return;
    }
    setSignedIn(true);
    setToast(`Welcome back, ${MOCK_USER.name}.`);
    setPage("home");
  };

  const onSignOut = () => {
    setSignedIn(false);
    setPin("");
    setPage("home");
    setToast("Signed out.");
  };

  return (
    <div className={`app ${simplifiedMode ? "simplified" : ""}`}>
      <a className="skip" href="#main">
        Skip to main content
      </a>

      <Navbar page={page} setPage={setPage} signedIn={signedIn} onSignOut={onSignOut} />

      <main id="main" className="main" tabIndex={-1}>
        {!signedIn ? (
          <>
            <SignIn pin={pin} setPin={setPin} onSignIn={onSignIn} />
            <div style={{ height: 12 }} />
            <Accessibility
              fontScale={fontScale}
              setFontScale={setFontScale}
              highContrast={highContrast}
              setHighContrast={setHighContrast}
              voiceOn={voiceOn}
              setVoiceOn={setVoiceOn}
              extraLargeButtons={extraLargeButtons}
              setExtraLargeButtons={setExtraLargeButtons}
              simplifiedMode={simplifiedMode}
              setSimplifiedMode={setSimplifiedMode}
              setToast={setToast}
            />
          </>
        ) : page === "home" ? (
          <Home
            userName={MOCK_USER.name}
            simplifiedMode={simplifiedMode}
            onGoTransfer={() => setPage("transfer")}
            onGoHelp={() => setPage("help")}
          />
        ) : page === "transfer" ? (
          <Transfer onDone={() => setPage("home")} setToast={setToast} />
        ) : page === "help" ? (
          <Help />
        ) : (
          <Accessibility
            fontScale={fontScale}
            setFontScale={setFontScale}
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            voiceOn={voiceOn}
            setVoiceOn={setVoiceOn}
            extraLargeButtons={extraLargeButtons}
            setExtraLargeButtons={setExtraLargeButtons}
            simplifiedMode={simplifiedMode}
            setSimplifiedMode={setSimplifiedMode}
            setToast={setToast}
          />
        )}

        <Toast message={toast} onClose={() => setToast("")} />
      </main>
    </div>
  );
}
