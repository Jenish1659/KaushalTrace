// Keep browser recognition sessions alive during dictation and stop after silence.
export function configureDictation(recognition: any, onText: (text: string) => void, onStop: () => void, initialText = "") {
  let active = true;
  let completed = initialText;
  let current = "";
  let silence: ReturnType<typeof setTimeout>;
  const abort = recognition.abort.bind(recognition);
  recognition.abort = () => {
    active = false;
    clearTimeout(silence);
    recognition.onend = null;
    abort();
  };
  const finish = (notify = true) => {
    if (!active) return;
    active = false;
    clearTimeout(silence);
    recognition.onend = null;
    try { recognition.stop(); } catch {}
    if (notify) onStop();
  };
  const resetSilence = () => {
    clearTimeout(silence);
    silence = setTimeout(finish, 6000);
  };
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onspeechstart = resetSilence;
  recognition.onresult = (event: any) => {
    current = Array.from(event.results as ArrayLike<any>)
      .map((result: any) => result[0].transcript).join(" ").trim();
    onText([completed, current].filter(Boolean).join(" "));
    resetSilence();
  };
  recognition.onend = () => {
    completed = [completed, current].filter(Boolean).join(" ");
    current = "";
    if (active) {
      try { recognition.start(); } catch { finish(); }
    }
  };
  resetSilence();
  return finish;
}
