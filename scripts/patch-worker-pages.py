# -*- coding: utf-8 -*-
import os

def patch_records():
    path = os.path.join(os.path.dirname(__file__), "..", "app", "(worker)", "records", "page.tsx")
    with open(path, "r", encoding="utf-8") as f:
        c = f.read()

    if "useLanguage" not in c:
        c = c.replace(
            'import { VoiceInputButton } from "@/components/ui/voice-input-button";',
            'import { VoiceInputButton } from "@/components/ui/voice-input-button";\nimport { useLanguage } from "@/lib/i18n/language-context";'
        )
        c = c.replace(
            'export default function WorkRecordsPage() {\n  const router = useRouter();',
            'export default function WorkRecordsPage() {\n  const router = useRouter();\n  const { translateText } = useLanguage();'
        )

    # Titles & headers
    c = c.replace(
        '<h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">\n              My Work <span className="text-[#C56317] font-semibold">Records</span>\n            </h1>',
        '<h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">{translateText("My Work Records")}</h1>'
    )
    c = c.replace(
        'Manage, search, and track all your work records in one place.',
        '{translateText("Manage, search, and track all your work records in one place.")}'
    )
    c = c.replace(
        '<div className="text-xs text-[#103B24]/70 font-medium">Total Records</div>',
        '<div className="text-xs text-[#103B24]/70 font-medium">{translateText("Total Records")}</div>'
    )
    c = c.replace(
        '<div className="text-xs text-[#103B24]/70 font-medium">Verified</div>',
        '<div className="text-xs text-[#103B24]/70 font-medium">{translateText("Verified")}</div>'
    )
    c = c.replace(
        '<div className="text-xs text-[#103B24]/70 font-medium">Under Review</div>',
        '<div className="text-xs text-[#103B24]/70 font-medium">{translateText("Under Review")}</div>'
    )
    c = c.replace(
        '<div className="text-xs text-[#103B24]/70 font-medium">Draft</div>',
        '<div className="text-xs text-[#103B24]/70 font-medium">{translateText("Draft")}</div>'
    )
    c = c.replace(
        'placeholder="Search work records..."',
        'placeholder={translateText("Search work records...")}'
    )
    c = c.replace(
        '<span>Export</span>',
        '<span>{translateText("Export")}</span>'
    )
    c = c.replace(
        '<span>Add New Record</span>',
        '<span>{translateText("Add New Record")}</span>'
    )

    with open(path, "w", encoding="utf-8") as f:
        f.write(c)
    print("Patched records/page.tsx")

def patch_evidence():
    path = os.path.join(os.path.dirname(__file__), "..", "app", "(worker)", "evidence", "page.tsx")
    with open(path, "r", encoding="utf-8") as f:
        c = f.read()

    if "useLanguage" not in c:
        c = c.replace(
            'import { VoiceInputButton } from "@/components/ui/voice-input-button";',
            'import { VoiceInputButton } from "@/components/ui/voice-input-button";\nimport { useLanguage } from "@/lib/i18n/language-context";'
        )
        c = c.replace(
            'export default function MyEvidencePage() {',
            'export default function MyEvidencePage() {\n  const { translateText } = useLanguage();'
        )

    c = c.replace(
        '<h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">\n            My <span className="text-[#103B24]">Evidence Vault</span>\n          </h1>',
        '<h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">{translateText("My Evidence Vault")}</h1>'
    )
    c = c.replace(
        'Photos, videos, audio notes, and documents that verify your craftsmanship.',
        '{translateText("Photos, videos, audio notes, and documents that verify your craftsmanship.")}'
    )
    c = c.replace(
        '<span>Upload Proof File</span>',
        '<span>{translateText("Upload Proof File")}</span>'
    )
    c = c.replace(
        '<span>Record Work with Photos</span>',
        '<span>{translateText("Record Work with Photos")}</span>'
    )

    with open(path, "w", encoding="utf-8") as f:
        f.write(c)
    print("Patched evidence/page.tsx")

def patch_profile():
    path = os.path.join(os.path.dirname(__file__), "..", "app", "(worker)", "profile", "page.tsx")
    with open(path, "r", encoding="utf-8") as f:
        c = f.read()

    if "useLanguage" not in c:
        c = c.replace(
            'import { VoiceInputButton } from "@/components/ui/voice-input-button";',
            'import { VoiceInputButton } from "@/components/ui/voice-input-button";\nimport { useLanguage } from "@/lib/i18n/language-context";'
        )
        c = c.replace(
            'export default function WorkerProfilePage() {',
            'export default function WorkerProfilePage() {\n  const { translateText } = useLanguage();'
        )

    c = c.replace(
        '<h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">\n            My <span className="text-[#C56317] font-semibold">Profile</span>\n          </h1>',
        '<h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">{translateText("My Profile")}</h1>'
    )
    c = c.replace(
        '<span>Save Changes</span>',
        '<span>{translateText("Save Changes")}</span>'
    )

    with open(path, "w", encoding="utf-8") as f:
        f.write(c)
    print("Patched profile/page.tsx")

if __name__ == "__main__":
    patch_records()
    patch_evidence()
    patch_profile()
