# -*- coding: utf-8 -*-
import os

filepath = os.path.join(os.path.dirname(__file__), "..", "components", "auth", "signup-form.tsx")

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Step 3 replacements
content = content.replace(
    '<span>{skill}</span>',
    '<span>{translateText(skill)}</span>'
)
content = content.replace(
    'Select Skills You Practice ({selectedSkills.length} selected):',
    '{translateText("Select Skills You Practice")} ({selectedSkills.length} {translateText("selected")}):'
)
content = content.replace(
    '<span className="text-[11px] text-[#4D6354]">Tap to toggle</span>',
    '<span className="text-[11px] text-[#4D6354]">{translateText("Tap to toggle")}</span>'
)
content = content.replace(
    'placeholder="Add other woodworking skill..."',
    'placeholder={translateText("Add other woodworking skill...")}'
)
content = content.replace(
    '>\n                + Add\n              </button>',
    '>\n                + {translateText("Add")}\n              </button>'
)
content = content.replace(
    '<ArrowLeft className="w-3.5 h-3.5" />\n              <span>Back</span>',
    '<ArrowLeft className="w-3.5 h-3.5" />\n              <span>{translateText("Back")}</span>'
)
content = content.replace(
    '<span>Next: Language & Bio</span>',
    '<span>{translateText("Next")}: {translateText("Language & Bio")}</span>'
)

# Step 4 replacements
content = content.replace(
    '<span>Preferred Working Language</span>',
    '<span>{translateText("Preferred Working Language")}</span>'
)
content = content.replace(
    '<span>Craft Bio / Introduction (Optional)</span>',
    '<span>{translateText("Craft Bio / Introduction (Optional)")}</span>'
)
content = content.replace(
    'placeholder="Tell clients about your craft (e.g. Master carpenter with 8+ years making custom teak tables, modular wardrobes, and traditional joinery)."',
    'placeholder={translateText("Tell clients about your craft (e.g. Master carpenter with 8+ years making custom teak tables, modular wardrobes, and traditional joinery).")}'
)
content = content.replace(
    '<span className="font-bold">Real Admin Verification Pipeline:</span>',
    '<span className="font-bold">{translateText("Real Admin Verification Pipeline")}:</span>'
)
content = content.replace(
    'Your registration will immediately dispatch a real verification request to the Admin Queue. Your brand-new dashboard will initialize at zero data ready for your work records.',
    '{translateText("Your registration will immediately dispatch a real verification request to the Admin Queue. Your brand-new dashboard will initialize at zero data ready for your work records.")}'
)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated signup-form.tsx successfully!")
