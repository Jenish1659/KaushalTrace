# -*- coding: utf-8 -*-
import os

filepath = os.path.join(os.path.dirname(__file__), "build-phrase-dict.py")
with open(filepath, "r", encoding="utf-8") as f:
    c = f.read()

new_phrases = """
    # Missing Marketing Tile & Sub-phrases
    "How": { "gu": "કેવી રીતે", "hi": "कैसे", "mr": "कसे", "bn": "কিভাবে" },
    "Works": { "gu": "કામ કરે છે", "hi": "काम करता है", "mr": "कार्य करते", "bn": "কাজ করে" },
    "Keep a clear history of the work you have done.": {
        "gu": "તમે કરેલા કામનો સ્પષ્ટ ઇતિહાસ સાચવો.",
        "hi": "अपने द्वारा किए गए काम का एक स्पष्ट इतिहास रखें।",
        "mr": "तुम्ही केलेल्या कामाचा स्पष्ट इतिहास ठेवा.",
        "bn": "আপনার সম্পন্ন কাজের একটি স্পষ্ট ইতিহাস রাখুন।"
    },
    "Connect your work to skills like furniture repair.": {
        "gu": "તમારા કામને ફર્નિચર રિપેરિંગ જેવા કૌશલ્યો સાથે જોડો.",
        "hi": "अपने काम को फर्नीचर मरम्मत जैसे कौशल से जोड़ें।",
        "mr": "तुमचे काम फर्निचर दुरुस्तीसारख्या कौशल्यांशी जोडा.",
        "bn": "আপনার কাজকে আসবাবপত্র মেরামতের মতো দক্ষতার সাথে সংযুক্ত করুন।"
    },
    "Tell what you did in your own words, in your own language.": {
        "gu": "તમે જે કામ કર્યું તે તમારા પોતાના શબ્દોમાં, તમારી પોતાની ભાષામાં જણાવો.",
        "hi": "बताएं कि आपने अपने शब्दों में, अपनी भाषा में क्या किया।",
        "mr": "तुम्ही काय केले ते तुमच्या स्वतःच्या शब्दांत, तुमच्या स्वतःच्या भाषेत सांगा.",
        "bn": "আপনি কি করেছেন তা নিজের কথায়, নিজের ভাষায় বলুন।"
    },
    "Turn work details, tools, and skills into a structured profile.": {
        "gu": "કામની વિગતો, સાધનો અને કૌશલ્યોને વ્યવસ્થિત પ્રોફાઇલમાં ફેરવો.",
        "hi": "काम के विवरण, उपकरण और कौशल को एक व्यवस्थित प्रोफ़ाइल में बदलें।",
        "mr": "कामाचे तपशील, साधने आणि कौशल्ये एका संरचित प्रोफाइलमध्ये रूपांतरित करा.",
        "bn": "কাজের বিবরণ, সরঞ্জাম এবং দক্ষতাকে একটি কাঠামোগত প্রোফাইলে রূপান্তর করুন।"
    },
"""

if '"Keep a clear history of the work you have done."' not in c:
    c = c.replace('PHRASES = {', 'PHRASES = {' + new_phrases, 1)
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(c)
    print("Updated build-phrase-dict.py with missing keys!")
else:
    print("Keys already present.")
