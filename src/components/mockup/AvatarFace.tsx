type HairStyle = "crop" | "fringe" | "bun" | "side" | "curly" | "long" | "bob" | "afro";

interface FaceSpec {
  readonly bg: string;
  readonly skin: string;
  readonly hair: string;
  readonly shirt: string;
  readonly style: HairStyle;
  readonly glasses?: boolean;
}

const FACES: readonly FaceSpec[] = [
  { bg: "#EDE9FE", skin: "#F3C7A5", hair: "#3B2A24", shirt: "#5B32E8", style: "crop" },
  { bg: "#FEE2E2", skin: "#C98B62", hair: "#1E1A34", shirt: "#B91C1C", style: "fringe", glasses: true },
  { bg: "#DCFCE7", skin: "#F1C27D", hair: "#7C4A21", shirt: "#15803D", style: "bun" },
  { bg: "#DBEAFE", skin: "#E8B58B", hair: "#2D2A4A", shirt: "#2563EB", style: "side" },
  { bg: "#FEF3C7", skin: "#A96B45", hair: "#201A16", shirt: "#B45309", style: "curly" },
  { bg: "#E0E7FF", skin: "#F6D3B4", hair: "#C2410C", shirt: "#4338CA", style: "long", glasses: true },
  { bg: "#FCE7F3", skin: "#8D5A3B", hair: "#111827", shirt: "#BE185D", style: "bob" },
  { bg: "#ECFDF5", skin: "#F2C6A0", hair: "#4B21C4", shirt: "#047857", style: "afro" },
  { bg: "#F5F3FF", skin: "#D9A066", hair: "#B45309", shirt: "#6D28D9", style: "side", glasses: true },
];

const AUTHOR_FACE: Record<string, number> = {
  CoinPulse: 0,
  "The Daily Rage": 1,
  "الغضب اليومي": 1,
  "Mira · Studio 14": 2,
  "ميرا · مرسم 14": 2,
  FlowMax: 3,
  "Harbour Ward": 4,
  "حي الميناء": 4,
  "Tech Brief": 5,
  "موجز التقنية": 5,
  "Coin Shorts": 6,
  NASA: 7,
  "Daily Shorts": 8,
  "مقاطع يومية": 8,
  "Studio 14": 2,
  "مرسم 14": 2,
  "Wealth Rocket": 3,
  "Town Square Debate": 1,
  "نقاش الساحة": 1,
  "Harbour Ward Community": 4,
  "مجتمع حي الميناء": 4,
};

function faceFor(name: string): FaceSpec {
  const fixed = AUTHOR_FACE[name];
  if (fixed !== undefined) return FACES[fixed % FACES.length];
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return FACES[sum % FACES.length];
}

export interface AvatarFaceProps {
  readonly name: string;
  readonly size?: "sm" | "md";
  readonly className?: string;
}

/**
 * Rounded sample-author avatar drawn from layered shapes — no initials,
 * no stock portraits, no external images.
 */
export function AvatarFace({ name, size = "md", className = "" }: AvatarFaceProps) {
  const face = faceFor(name);
  const ink = "#221c33";
  const box = size === "sm" ? "size-6" : "size-9";
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 overflow-hidden rounded-pill ${box} ${className}`}
      style={{ background: `linear-gradient(145deg, ${face.bg} 0%, #ffffff 100%)` }}
    >
      {face.style === "long" && (
        <>
          <span
            className="absolute left-[17%] top-[22%] h-[50%] w-[20%] rounded-full"
            style={{ background: face.hair }}
          />
          <span
            className="absolute right-[17%] top-[22%] h-[50%] w-[20%] rounded-full"
            style={{ background: face.hair }}
          />
        </>
      )}
      {face.style === "bob" && (
        <>
          <span
            className="absolute left-[18%] top-[14%] h-[44%] w-[24%] rounded-full"
            style={{ background: face.hair }}
          />
          <span
            className="absolute right-[18%] top-[14%] h-[44%] w-[24%] rounded-full"
            style={{ background: face.hair }}
          />
        </>
      )}
      {face.style === "afro" && (
        <span
          className="absolute left-[13%] top-[3%] h-[64%] w-[74%] rounded-full"
          style={{ background: face.hair }}
        />
      )}
      <span
        className="absolute bottom-[-18%] left-1/2 h-[46%] w-[82%] -translate-x-1/2 rounded-t-full"
        style={{ background: face.shirt }}
      />
      <span className="absolute top-[41%] size-[12%] rounded-full" style={{ left: "20%", background: face.skin }} />
      <span className="absolute top-[41%] size-[12%] rounded-full" style={{ right: "20%", background: face.skin }} />
      <span
        className="absolute left-1/2 top-[18%] h-[56%] w-[48%] -translate-x-1/2"
        style={{
          background: `linear-gradient(180deg, ${face.skin} 0%, ${face.skin} 82%, rgba(0,0,0,0.08) 100%)`,
          borderRadius: "47% 47% 46% 46% / 44% 44% 56% 56%",
        }}
      />
      {face.style !== "afro" && (
        <span
          className="absolute left-1/2 top-[9%] h-[24%] w-[50%] -translate-x-1/2"
          style={{
            background: `linear-gradient(160deg, ${face.hair} 0%, ${face.hair} 72%, rgba(255,255,255,0.16) 100%)`,
            borderRadius: "999px 999px 42% 42% / 999px 999px 36% 36%",
          }}
        />
      )}
      {face.style === "fringe" && (
        <span
          className="absolute left-[32%] top-[14%] h-[17%] w-[34%] rotate-[14deg] rounded-full"
          style={{ background: face.hair }}
        />
      )}
      {face.style === "side" && (
        <span
          className="absolute left-[28%] top-[17%] h-[15%] w-[38%] -rotate-[16deg] rounded-full"
          style={{ background: face.hair }}
        />
      )}
      {face.style === "bun" && (
        <span
          className="absolute left-1/2 top-[1%] size-[17%] -translate-x-1/2 rounded-full"
          style={{ background: face.hair }}
        />
      )}
      {face.style === "curly" && (
        <>
          <span className="absolute left-[23%] top-[10%] size-[21%] rounded-full" style={{ background: face.hair }} />
          <span className="absolute left-[40%] top-[5%] size-[22%] rounded-full" style={{ background: face.hair }} />
          <span className="absolute right-[23%] top-[10%] size-[21%] rounded-full" style={{ background: face.hair }} />
        </>
      )}
      <span
        className="absolute left-[34%] top-[41%] h-[1.5px] w-[11%] rounded-full"
        style={{ background: face.hair, transform: "rotate(-7deg)" }}
      />
      <span
        className="absolute right-[34%] top-[41%] h-[1.5px] w-[11%] rounded-full"
        style={{ background: face.hair, transform: "rotate(7deg)" }}
      />
      <span className="absolute left-[37%] top-[46%] size-[3px] rounded-full" style={{ background: ink }} />
      <span className="absolute right-[37%] top-[46%] size-[3px] rounded-full" style={{ background: ink }} />
      <span
        className="absolute left-1/2 top-[55%] h-[9%] w-[20%] -translate-x-1/2"
        style={{ borderBottom: `1.6px solid ${ink}`, borderRadius: "0 0 999px 999px" }}
      />
      {face.glasses && (
        <>
          <span
            className="absolute left-[28%] top-[42.5%] h-[14%] w-[19%] rounded-[3px]"
            style={{ border: `1.3px solid ${ink}`, background: "rgba(255,255,255,0.2)" }}
          />
          <span
            className="absolute right-[28%] top-[42.5%] h-[14%] w-[19%] rounded-[3px]"
            style={{ border: `1.3px solid ${ink}`, background: "rgba(255,255,255,0.2)" }}
          />
          <span className="absolute left-[47%] top-[48.5%] h-[1.3px] w-[6%]" style={{ background: ink }} />
        </>
      )}
    </span>
  );
}
