"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  BatteryMedium,
  BellRing,
  Bot,
  Check,
  CheckCheck,
  CheckCircle2,
  Fingerprint,
  Landmark,
  Loader2,
  MapPin,
  MessageCircle,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  QrCode,
  ShieldCheck,
  Signal,
  Smile,
  Sparkles,
  Tractor,
  User,
  Video,
  Wifi,
  X,
  FileText,
  IndianRupee,
} from "lucide-react";

type Step = 1 | 2 | 3 | 4;

const STEPS: { n: Step; label: string }[] = [
  { n: 1, label: "1 Voice" },
  { n: 2, label: "2 Match" },
  { n: 3, label: "3 DigiLocker" },
  { n: 4, label: "4 Receipt" },
];

const WAVE_BARS = [
  10, 18, 26, 14, 22, 30, 12, 20, 28, 16, 24, 18, 12, 22, 30, 14, 20, 26,
  12, 18, 24, 16, 10, 20,
];

const ELIGIBILITY = [
  "Small/Marginal Farmer (< 2 hectares)",
  "Valid Indian Citizenship",
  "Bank Account Linked (Aadhaar-seeded)",
];

const DOCUMENTS = [
  {
    icon: Fingerprint,
    name: "Aadhaar Card",
    detail: "UIDAI Verified • XXXX-XXXX-4829",
    tint: "bg-blue-50 text-blue-600",
  },
  {
    icon: Tractor,
    name: "7/12 Land Record (Satbara)",
    detail: "Maharashtra Land Records • 1.4 Ha • Khasra 145/2",
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: IndianRupee,
    name: "Income Certificate",
    detail: "Tahsildar Issued • Below ₹1.5 Lakh • Valid till Mar 2027",
    tint: "bg-amber-50 text-amber-600",
  },
];

const FIELDS = [
  { icon: User, label: "Full Name", value: "Ramesh Patil" },
  { icon: MapPin, label: "State / District", value: "Maharashtra • Pune" },
  { icon: Tractor, label: "Land Area", value: "1.4 Hectares" },
  { icon: Landmark, label: "Bank Account", value: "SBI ••••4829" },
  { icon: FileText, label: "Scheme", value: "PM-KISAN Samman Nidhi" },
];

function TypingDots() {
  return (
    <span className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-[#8696a0]"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}

function BubbleMeta({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mt-0.5 flex items-center justify-end gap-1 pr-1">
      <span className="text-[10px] text-gray-500">9:41</span>
      <CheckCheck size={12} className="text-[#53BDEB]" />
      {children}
    </div>
  );
}

function VoiceBubble() {
  return (
    <div className="flex justify-end animate-msg-in">
      <div className="max-w-[80%]">
        <div className="rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3 py-2 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 items-end gap-[3px]">
              {WAVE_BARS.map((h, i) => (
                <span
                  key={i}
                  className="animate-wave-bar w-[3px] rounded-full bg-[#00A884]"
                  style={{
                    height: `${h}px`,
                    animationDelay: `${i * 0.07}s`,
                    animationDuration: `${0.9 + (i % 4) * 0.12}s`,
                  }}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-gray-600">0:04</span>
          </div>
          <p className="mt-1.5 text-[13px] leading-snug text-gray-800">
            &ldquo;Mere khet ke liye koi sarkari yojana hai kya?&rdquo;
          </p>
          <p className="mt-0.5 text-[10px] text-gray-500">
            Voice note • Hindi • Bhashini AI
          </p>
        </div>
        <BubbleMeta />
      </div>
    </div>
  );
}

function AnalyzingBubble() {
  return (
    <div className="flex justify-start animate-msg-in">
      <div className="w-[86%] rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm">
        <div className="mb-1 flex items-center gap-1.5">
          <TypingDots />
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#128C7E]">
            YojanaSetu AI
          </span>
        </div>
        <p className="text-[12.5px] leading-snug text-gray-700">
          Translating Hindi via <b className="font-semibold">Bhashini AI</b> &
          scanning <b className="font-semibold">450+ Central/State</b> scheme
          rulebooks…
        </p>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-[#25D366]" />
        </div>
      </div>
    </div>
  );
}

function MatchCard({ onVerify }: { onVerify: () => void }) {
  return (
    <div className="flex justify-start animate-msg-in">
      <div className="w-[88%] overflow-hidden rounded-2xl rounded-tl-sm bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#075E54] to-[#0e8a6d] px-3.5 py-3 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <Sparkles size={17} />
            </div>
            <div>
              <p className="text-[13px] font-semibold leading-tight">
                PM-KISAN Samman Nidhi
              </p>
              <p className="text-[10.5px] text-white/75">
                Central Scheme • Direct Benefit Transfer
              </p>
            </div>
          </div>
        </div>

        <div className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              <BadgeCheck size={13} className="text-emerald-600" />
              98% Eligible
            </span>
            <span className="text-[11px] font-medium text-gray-500">
              ₹6,000 / year
            </span>
          </div>

          <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
            You qualify for
          </p>
          <ul className="mt-1.5 space-y-1.5">
            {ELIGIBILITY.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[12.5px] text-gray-700">
                <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-100">
                  <Check size={11} className="text-emerald-700" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex gap-1.5">
            {["₹2,000 × 3 installments", "e-KYC verified", "DBT to Aadhaar bank"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600"
                >
                  {chip}
                </span>
              ),
            )}
          </div>

          <button
            onClick={onVerify}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#128C7E] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0e6f62] active:scale-[0.98]"
          >
            <ShieldCheck size={16} />
            Verify &amp; Auto-Fill via DigiLocker
          </button>
          <p className="mt-2 text-center text-[10px] text-gray-400">
            Matched across 450+ schemes in 1.2s • Aadhaar OTP verified
          </p>
        </div>
      </div>
    </div>
  );
}

function DigiLockerSheet({
  open,
  processing,
  onAllow,
  onClose,
}: {
  open: boolean;
  processing: boolean;
  onAllow: () => void;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-30">
      <div
        className="animate-fade-in absolute inset-0 bg-black/55"
        onClick={onClose}
      />
      <div className="animate-sheet-up absolute inset-x-0 bottom-0 flex max-h-[84%] flex-col overflow-hidden rounded-t-[28px] bg-[#F6F7F9] shadow-2xl">
        <div className="flex justify-center pt-2.5">
          <div className="h-1.5 w-10 rounded-full bg-gray-300" />
        </div>

        <div className="bg-gradient-to-r from-[#0d3b8f] to-[#2f6fd0] px-4 pb-3.5 pt-3 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <Landmark size={18} />
              </div>
              <div>
                <p className="text-[15px] font-bold leading-tight">DigiLocker</p>
                <p className="text-[10px] text-white/75">
                  Government of India • MeitY
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10px] font-semibold">
              <BadgeCheck size={11} className="text-emerald-300" />
              Verified
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between px-4 pt-3.5">
          <div>
            <p className="text-[14px] font-bold text-gray-900">Secure Consent</p>
            <p className="mt-0.5 text-[11px] text-gray-500">
              Requested by <b className="text-[#128C7E]">YojanaSetu AI</b>
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-600"
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </div>

        <p className="px-4 pt-2 text-[11.5px] leading-snug text-gray-600">
          Read-only access requested to auto-fill the PM-KISAN application. No
          documents will be stored or shared beyond this session.
        </p>

        <div className="mt-2.5 flex-1 space-y-2 overflow-y-auto px-4 pb-3">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
            3 verified documents found
          </p>
          {DOCUMENTS.map((doc) => (
            <div
              key={doc.name}
              className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${doc.tint}`}
              >
                <doc.icon size={19} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-semibold text-gray-800">
                  {doc.name}
                </p>
                <p className="truncate text-[10.5px] text-gray-500">{doc.detail}</p>
              </div>
              <CheckCircle2 size={18} className="shrink-0 text-emerald-500" />
            </div>
          ))}
        </div>

        <div className="flex gap-2 border-t border-gray-200 bg-white px-4 py-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-[13px] font-semibold text-gray-600"
          >
            Deny
          </button>
          <button
            onClick={onAllow}
            disabled={processing}
            className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-[#128C7E] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0e6f62] disabled:opacity-70"
          >
            {processing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Fetching documents…
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                Allow &amp; Auto-Fill Application
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function FetchingBubble() {
  return (
    <div className="flex justify-start animate-msg-in">
      <div className="w-[86%] rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm">
        <div className="mb-1 flex items-center gap-1.5">
          <TypingDots />
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#128C7E]">
            YojanaSetu AI
          </span>
        </div>
        <p className="text-[12.5px] leading-snug text-gray-700">
          DigiLocker documents verified. Auto-filling your PM-KISAN
          application…
        </p>
      </div>
    </div>
  );
}

function FilledFormCard() {
  return (
    <div className="flex justify-start animate-msg-in">
      <div className="w-[88%] overflow-hidden rounded-2xl rounded-tl-sm bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-3.5 py-2.5">
          <p className="text-[13px] font-bold text-gray-800">
            Auto-Filled Application
          </p>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            <Sparkles size={10} />
            DigiLocker synced
          </span>
        </div>
        <div className="divide-y divide-gray-50 px-3.5">
          {FIELDS.map((f) => (
            <div key={f.label} className="flex items-center gap-2.5 py-2">
              <f.icon size={14} className="shrink-0 text-gray-400" />
              <span className="w-24 shrink-0 text-[11px] text-gray-500">
                {f.label}
              </span>
              <span className="flex-1 truncate text-[12.5px] font-medium text-gray-800">
                {f.value}
              </span>
              <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReceiptCard() {
  return (
    <div className="flex justify-start animate-msg-in">
      <div className="w-[88%] overflow-hidden rounded-2xl rounded-tl-sm border border-emerald-200 bg-[#E9F9F0] shadow-sm">
        <div className="flex items-start gap-3 p-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
            <CheckCircle2 size={24} />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-emerald-900">
              Application Submitted Successfully!
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-800/80">
              Under verification by PM-KISAN portal • ETA 24–48 hrs
            </p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
              <QrCode size={11} />
              Ref ID: #YS-2036-8941
            </span>
          </div>
        </div>
        <div className="flex gap-2 border-t border-emerald-200/70 bg-white/50 px-3.5 py-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-gray-700 shadow-sm">
            <BellRing size={12} className="text-emerald-600" />
            SMS alert sent to +91 ••••••2048
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-gray-700 shadow-sm">
            <MessageCircle size={12} className="text-emerald-600" />
            WhatsApp confirmation delivered
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Prototype() {
  const [step, setStep] = useState<Step>(1);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [demoRunning, setDemoRunning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const applyStep = (n: Step) => {
    setStep(n);
    setSheetOpen(n === 3);
    setProcessing(false);
    if (n !== 4) setDemoRunning(false);
  };

  const goStep = (n: Step) => {
    clearTimers();
    applyStep(n);
  };

  const allowAndSubmit = () => {
    setProcessing(true);
    window.setTimeout(() => {
      setProcessing(false);
      setSheetOpen(false);
      setStep(4);
    }, 1500);
  };

  const runDemo = () => {
    clearTimers();
    setDemoRunning(true);
    setSheetOpen(false);
    setProcessing(false);
    setStep(1);
    const schedule = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    schedule(() => applyStep(2), 1800);
    schedule(() => applyStep(3), 4600);
    schedule(() => {
      setProcessing(true);
      window.setTimeout(() => {
        setProcessing(false);
        setSheetOpen(false);
        setStep(4);
      }, 1500);
    }, 7200);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [step, sheetOpen]);

  useEffect(() => clearTimers, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F3F4F6] px-4 py-6">
      <div className="mb-4 flex flex-col items-center gap-2.5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
            {STEPS.map((s) => (
              <button
                key={s.n}
                onClick={() => goStep(s.n)}
                className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                  step === s.n
                    ? "bg-[#128C7E] text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button
            onClick={runDemo}
            disabled={demoRunning}
            className="rounded-full bg-[#075E54] px-4 py-2 text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#06443c] disabled:opacity-50"
          >
            {demoRunning ? "Demo running…" : "▶ Run full demo"}
          </button>
        </div>
        <p className="text-[11px] text-gray-400">
          Interactive prototype • simulated delays • no real data
        </p>
      </div>

      <div className="relative h-[844px] w-[390px] max-w-full overflow-hidden rounded-[3rem] border-[10px] border-[#111827] bg-white shadow-2xl">
        <div className="flex h-full flex-col">
          <div className="bg-[#075E54] pb-2.5 text-white">
            <div className="flex h-7 items-center justify-between px-7 text-[12px] font-semibold">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <Signal size={13} />
                <Wifi size={13} />
                <BatteryMedium size={15} />
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-3 pb-1 pt-1">
              <button className="text-white/90" aria-label="Back">
                <ArrowLeft size={20} />
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-[#0e8a6d]">
                <Bot size={20} className="text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[14.5px] font-semibold leading-tight">
                  YojanaSetu AI
                  <BadgeCheck size={15} className="fill-emerald-400 text-white" />
                </p>
                <p className="text-[11px] text-emerald-100/90">
                  Govt Scheme Assistant • online
                </p>
              </div>
              <Video size={19} className="text-white/90" />
              <Phone size={17} className="text-white/90" />
              <MoreVertical size={18} className="text-white/90" />
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-3 py-3"
            style={{
              backgroundColor: "#E7E1D8",
              backgroundImage:
                "radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <VoiceBubble />
            {step === 1 && <AnalyzingBubble />}
            {step >= 2 && <MatchCard onVerify={() => goStep(3)} />}
            {step >= 4 && (
              <>
                <FetchingBubble />
                <FilledFormCard />
                <ReceiptCard />
              </>
            )}
          </div>

          <div className="flex items-center gap-2 bg-[#F0F2F5] px-3 py-2.5">
            <Smile size={22} className="shrink-0 text-gray-500" />
            <div className="flex h-10 flex-1 items-center rounded-full bg-white px-4">
              <span className="text-[13.5px] text-gray-400">
                Type a message
              </span>
            </div>
            <Paperclip size={22} className="shrink-0 text-gray-500" />
            <Mic size={22} className="shrink-0 text-gray-500" />
          </div>
        </div>

        <DigiLockerSheet
          open={sheetOpen}
          processing={processing}
          onAllow={allowAndSubmit}
          onClose={() => goStep(2)}
        />
      </div>

      <p className="mt-4 max-w-md text-center text-[11px] leading-relaxed text-gray-400">
        Hackathon prototype for YojanaSetu AI — vernacular voice discovery,
        Bhashini translation, and DigiLocker auto-fill. All responses are
        simulated.
      </p>
    </div>
  );
}
