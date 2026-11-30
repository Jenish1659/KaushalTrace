"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import { toast } from "sonner";
import { configureDictation } from "@/lib/voice-recognition";

export interface FormFieldStep {
  id: string;
  label: string;
  question: string;
  isPassword?: boolean;
  value?: string;
  onValueRecorded: (val: string) => void;
}

export function useVoiceFormAssistant() {
  const { speechLang, questions, currentMeta } = useLanguage();
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState("");

  const fieldsRef = useRef<FormFieldStep[]>([]);
  const recognitionRef = useRef<any>(null);
  const stopDictationRef = useRef<((notify?: boolean) => void) | null>(null);
  const currentStepRef = useRef(0);
  const isPausedRef = useRef(false);
  const isActiveRef = useRef(false);

  // Sync refs
  useEffect(() => {
    currentStepRef.current = currentStepIndex;
    isPausedRef.current = isPaused;
    isActiveRef.current = isActive;
  }, [currentStepIndex, isPaused, isActive]);

  // Clean up speech synthesis and recognition on unmount
  useEffect(() => {
    return () => {
      stopDictationRef.current?.(false);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  const speakText = useCallback(
    (text: string, onEnd?: () => void) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (onEnd) onEnd();
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = speechLang;
      utterance.rate = 0.95;

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsListening(false);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        if (onEnd) onEnd();
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        if (onEnd) onEnd();
      };

      window.speechSynthesis.speak(utterance);
    },
    [speechLang]
  );

  const startListeningForField = useCallback(
    (stepIdx: number) => {
      if (typeof window === "undefined") return;

      const field = fieldsRef.current[stepIdx];
      if (!field) return;

      // Strictly skip voice capture for password fields
      if (field.isPassword) {
        setIsListening(false);
        return;
      }

      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        toast.error("Speech recognition not supported in this browser.");
        return;
      }

      try {
        stopDictationRef.current?.(false);
        if (recognitionRef.current) {
          try {
            recognitionRef.current.abort();
          } catch {}
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = speechLang;

        recognition.onstart = () => {
          setIsListening(true);
          setCurrentTranscript("");
        };

        recognition.onresult = (event: any) => {
          let interim = "";
          for (let i = 0; i < event.results.length; i++) {
            interim += event.results[i][0].transcript + " ";
          }
          setCurrentTranscript(interim.trim());

          if (event.results?.[0]?.isFinal) {
            const finalTranscript = event.results[0][0].transcript.trim();
            if (finalTranscript) {
              // Write value to field
              field.onValueRecorded(finalTranscript);
              toast.success(`Recorded: "${finalTranscript}"`, { duration: 2500 });
              // Automatically move to next question after short delay
              setTimeout(() => {
                if (isActiveRef.current && !isPausedRef.current) {
                  advanceToNextField(stepIdx + 1);
                }
              }, 800);
            }
          }
        };

        recognition.onerror = (event: any) => {
          console.warn("Recognition error in assistant:", event.error);
          setIsListening(false);
          if (event.error === "no-speech") {
            // If no speech detected, prompt user gently
            toast.info("No speech detected. You can speak again, click Repeat, or Skip.", { duration: 3000 });
          }
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        let dictated = "";
        stopDictationRef.current = configureDictation(recognition, (text) => {
          dictated = text;
          setCurrentTranscript(text);
          field.onValueRecorded(text);
        }, () => {
          setIsListening(false);
          if (dictated && isActiveRef.current && !isPausedRef.current && currentStepRef.current === stepIdx) {
            advanceToNextField(stepIdx + 1);
          }
        });
        const onError = recognition.onerror;
        recognition.onerror = (event: any) => {
          stopDictationRef.current?.(false);
          onError(event);
        };
        recognitionRef.current = recognition;
        recognition.start();
      } catch (err) {
        console.warn("Failed to start assistant speech recognition:", err);
        setIsListening(false);
      }
    },
    [speechLang]
  );

  const askQuestionForStep = useCallback(
    (stepIdx: number) => {
      const field = fieldsRef.current[stepIdx];
      if (!field) {
        // All fields completed!
        setIsActive(false);
        setIsListening(false);
        speakText(questions.allDone);
        toast.success("Voice Assistant completed all form fields!");
        return;
      }

      setCurrentStepIndex(stepIdx);
      setCurrentTranscript("");

      // Focus corresponding element in DOM if exists
      if (typeof document !== "undefined") {
        const el = document.getElementById(field.id) as HTMLElement | null;
        if (el) {
          el.focus();
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }

      // If password field, announce safety notice and DO NOT listen
      if (field.isPassword) {
        speakText(questions.passwordNotice, () => {
          toast.info("Please enter your password manually on your keyboard for security.", { duration: 5000 });
        });
        return;
      }

      // Normal text field: speak question aloud, then activate microphone
      speakText(field.question, () => {
        if (isActiveRef.current && !isPausedRef.current) {
          startListeningForField(stepIdx);
        }
      });
    },
    [questions, speakText, startListeningForField]
  );

  const advanceToNextField = useCallback(
    (nextIdx: number) => {
      if (nextIdx >= fieldsRef.current.length) {
        setIsActive(false);
        setIsListening(false);
        speakText(questions.allDone);
        toast.success("Form completed via Voice Assistant! You can now review and submit.");
      } else {
        askQuestionForStep(nextIdx);
      }
    },
    [askQuestionForStep, questions, speakText]
  );

  const startAssistant = useCallback(
    (formSteps: FormFieldStep[]) => {
      if (!formSteps || formSteps.length === 0) return;
      fieldsRef.current = formSteps;
      setIsActive(true);
      setIsPaused(false);
      currentStepRef.current = 0;
      askQuestionForStep(0);
      toast.info(`Voice Assistant started in ${currentMeta.nativeName}!`, {
        description: "Speak your answers naturally when asked.",
      });
    },
    [askQuestionForStep, currentMeta]
  );

  const stopAssistant = useCallback(() => {
    setIsActive(false);
    setIsPaused(false);
    setIsSpeaking(false);
    setIsListening(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    toast.info("Voice Assistant stopped.");
  }, []);

  const pauseAssistant = useCallback(() => {
    setIsPaused(true);
    setIsListening(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    toast.info("Voice Assistant paused.");
  }, []);

  const resumeAssistant = useCallback(() => {
    setIsPaused(false);
    askQuestionForStep(currentStepRef.current);
    toast.info("Voice Assistant resumed.");
  }, [askQuestionForStep]);

  const skipStep = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    advanceToNextField(currentStepRef.current + 1);
  }, [advanceToNextField]);

  const repeatQuestion = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    askQuestionForStep(currentStepRef.current);
  }, [askQuestionForStep]);

  const activeField = fieldsRef.current[currentStepIndex];

  return {
    isActive,
    isPaused,
    isSpeaking,
    isListening,
    currentStepIndex,
    totalSteps: fieldsRef.current.length,
    activeField,
    currentTranscript,
    startAssistant,
    stopAssistant,
    pauseAssistant,
    resumeAssistant,
    skipStep,
    repeatQuestion,
  };
}
