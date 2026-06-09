import Card from "../Components/Card";
import Button from "../Components/Button";
import Toggle from "../Components/Toggle";

export default function Accessibility({
  fontScale,
  setFontScale,
  highContrast,
  setHighContrast,
  voiceOn,
  setVoiceOn,

  // NEW
  extraLargeButtons,
  setExtraLargeButtons,
  simplifiedMode,
  setSimplifiedMode,

  setToast,
}) {
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  const changeFont = (delta) => {
    const v = clamp(Math.round((fontScale + delta) * 100) / 100, 0.95, 1.6);
    setFontScale(v);
    setToast(`Text size set to ${Math.round(v * 100)}%.`);
  };

  return (
    <Card title="Accessibility settings">
      <p className="p">Adjust text size, contrast, voice feedback, and simplified mode.</p>

      <div className="settings">
        <div className="setting">
          <div>
            <div className="strong">Text size</div>
            <div className="muted">Make reading easier</div>
          </div>
          <div className="setting__controls">
            <Button variant="secondary" onClick={() => changeFont(-0.1)} aria-label="Decrease text size">
              A−
            </Button>
            <div className="pill">{Math.round(fontScale * 100)}%</div>
            <Button variant="secondary" onClick={() => changeFont(0.1)} aria-label="Increase text size">
              A+
            </Button>
          </div>
        </div>

        <div className="setting">
          <div>
            <div className="strong">High contrast</div>
            <div className="muted">Improves readability</div>
          </div>
          <Toggle
            label="High contrast"
            checked={highContrast}
            onChange={(v) => {
              setHighContrast(v);
              setToast(v ? "High contrast on." : "High contrast off.");
            }}
          />
        </div>

        <div className="setting">
          <div>
            <div className="strong">Voice feedback</div>
            <div className="muted">Reads confirmations aloud</div>
          </div>
          <Toggle
            label="Voice feedback"
            checked={voiceOn}
            onChange={(v) => {
              setVoiceOn(v);
              setToast(v ? "Voice feedback on." : "Voice feedback off.");
            }}
          />
        </div>

        {/* ✅ Option 3 */}
        <div className="setting">
          <div>
            <div className="strong">Extra large buttons</div>
            <div className="muted">Bigger tap targets for easier use</div>
          </div>
          <Toggle
            label="Extra large buttons"
            checked={extraLargeButtons}
            onChange={(v) => {
              setExtraLargeButtons(v);
              setToast(v ? "Extra large buttons on." : "Extra large buttons off.");
            }}
          />
        </div>

        {/* ✅ Option 4 */}
        <div className="setting">
          <div>
            <div className="strong">Simplified mode</div>
            <div className="muted">Show fewer items to reduce confusion</div>
          </div>
          <Toggle
            label="Simplified mode"
            checked={simplifiedMode}
            onChange={(v) => {
              setSimplifiedMode(v);
              setToast(v ? "Simplified mode on." : "Simplified mode off.");
            }}
          />
        </div>
      </div>

      <div className="note">
        In a real system, these settings would be saved to the user profile and applied across devices.
      </div>
    </Card>
  );
}
