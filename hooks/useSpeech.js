import { useCallback } from "react";


export default function useSpeech(enabled) {
return useCallback(
(text) => {
if (!enabled) return;
try {
if (!window.speechSynthesis) return;
window.speechSynthesis.cancel();
const u = new SpeechSynthesisUtterance(text);
u.rate = 0.95;
window.speechSynthesis.speak(u);
} catch {
// ignore
}
},
[enabled]
);
}