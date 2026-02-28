import speech_recognition as sr
import pyttsx3
import webbrowser
import datetime
import os
import tkinter as tk
from threading import Thread
import time

# ================= VOICE ENGINE =================
engine = pyttsx3.init()

voices = engine.getProperty("voices")
for v in voices:
    if "female" in v.name.lower() or "zira" in v.name.lower():
        engine.setProperty("voice", v.id)
        break

engine.setProperty("rate", 165)

# ================= GUI =================
root = tk.Tk()
root.title("JARVIS ULTRA – Shobhit Yadav")
root.geometry("520x480")
root.configure(bg="black")

title = tk.Label(
    root,
    text="🤖 JARVIS ULTRA",
    font=("Orbitron", 24, "bold"),
    fg="cyan",
    bg="black"
)
title.pack(pady=10)

output_box = tk.Text(
    root,
    height=16,
    width=58,
    bg="black",
    fg="white",
    font=("Consolas", 10)
)
output_box.pack(pady=10)

# ================= SPEAK =================
def speak(text):
    output_box.insert(tk.END, f"Jarvis: {text}\n")
    output_box.see(tk.END)
    engine.say(text)
    engine.runAndWait()

# ================= LISTEN =================
def take_command():
    r = sr.Recognizer()
    r.energy_threshold = 300
    r.pause_threshold = 0.8

    with sr.Microphone() as source:
        speak("सुन रही हूँ")
        r.adjust_for_ambient_noise(source, duration=0.4)
        try:
            audio = r.listen(source, timeout=6, phrase_time_limit=6)
        except:
            return None

    try:
        command = r.recognize_google(audio, language="hi-IN")
        output_box.insert(tk.END, f"You: {command}\n")
        return command.lower()
    except:
        speak("समझ नहीं आया")
        return None

# ================= INTENT DETECTOR =================
def detect_intent(text):
    intents = {
        "hello": ["hello", "hi", "नमस्ते", "हैलो"],
        "youtube": ["youtube", "यूट्यूब", "युटुब", "यूट्यूब खोलो", "ओपन युटुब"],
        "google": ["google", "गूगल", "गूगल खोलो", "open google"],
        "time": ["time", "समय", "टाइम"],
        "exit": ["exit", "stop", "band", "बंद"]
    }

    for intent, words in intents.items():
        for w in words:
            if w in text:
                return intent
    return "unknown"

# ================= COMMAND PROCESS =================
def process_command(cmd):
    intent = detect_intent(cmd)
    output_box.insert(tk.END, f"[Intent: {intent}]\n")

    if intent == "hello":
        speak("नमस्ते Shobhit, मैं तैयार हूँ")

    elif intent == "youtube":
        speak("यूट्यूब खोल रही हूँ")
        webbrowser.open("https://youtube.com")

    elif intent == "google":
        speak("गूगल खोल रही हूँ")
        webbrowser.open("https://google.com")

    elif intent == "time":
        now = datetime.datetime.now().strftime("%I:%M %p")
        speak(f"अभी समय है {now}")

    elif intent == "exit":
        speak("Jarvis बंद हो रही है")
        root.destroy()

    else:
        speak("ये कमांड अभी मेरी ऑफलाइन नॉलेज में नहीं है")

# ================= THREAD =================
def start_jarvis():
    cmd = take_command()
    if cmd:
        process_command(cmd)

# ================= BUTTON =================
btn = tk.Button(
    root,
    text="🎙️ SPEAK",
    font=("Arial", 14, "bold"),
    bg="cyan",
    fg="black",
    command=lambda: Thread(target=start_jarvis).start()
)
btn.pack(pady=15)

# ================= START =================
speak("Jarvis तैयार है Shobhit Yadav")
root.mainloop()
