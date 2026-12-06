import AnTrien from "@/components/khung/AnTrien";
import { KHAI_MON_UI, TEN_TRANG } from "@/chu/vi";

const HANG_DINH = [0, 1, 2, 3, 4] as const;

function PanoTrong({ ben }: { ben: "trai" | "phai" }) {
  return (
    <div className={`km-canh is-${ben}`}>
      <div className="km-xa is-tren">
        {HANG_DINH.map((i) => (
          <span key={`t-${i}`} className="km-dinh" />
        ))}
      </div>

      <div className="km-pano">
        <span className="km-goc is-tl" />
        <span className="km-goc is-tr" />
        <span className="km-goc is-bl" />
        <span className="km-goc is-br" />
        <svg className="km-hoa-van" viewBox="0 0 200 320" fill="none" aria-hidden="true">
          <rect x="14" y="14" width="172" height="292" stroke="currentColor" strokeWidth="1" opacity="0.42" />
          <rect x="24" y="24" width="152" height="272" stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
          <path d="M14 42 H42 V14 M158 14 V42 H186 M14 278 H42 V306 M158 306 V278 H186" stroke="currentColor" strokeWidth="1" opacity="0.48" />
          <circle cx="100" cy="160" r="34" stroke="currentColor" strokeWidth="0.85" opacity="0.25" />
          <circle cx="100" cy="160" r="22" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 3" opacity="0.22" />
        </svg>
      </div>

      <div className="km-xa is-duoi">
        {HANG_DINH.map((i) => (
          <span key={`d-${i}`} className="km-dinh" />
        ))}
      </div>

      <svg className={`km-vong-cua is-${ben}`} viewBox="0 0 64 92" fill="none" aria-hidden="true">
        <polygon points="32,4 50,12 58,28 50,44 32,52 14,44 6,28 14,12" className="km-mat-dong" />
        <circle cx="32" cy="28" r="14" className="km-mat-trong" />
        <circle cx="32" cy="28" r="5.5" className="km-chot-dong" />
        <g className="km-vong-ring">
          <circle cx="32" cy="54" r="19" className="km-vong-tron" />
        </g>
      </svg>
    </div>
  );
}

/** Hoạt cảnh Khai Môn đại môn lần đầu phiên truy cập. */
export default function KhaiMon() {
  return (
    <div id="khai-mon" className="khai-mon" aria-hidden="true">
      <div className="km-cua">
        <PanoTrong ben="trai" />
        <PanoTrong ben="phai" />
        <div className="km-khe-sang" />
        <div className="km-then" />
        <div className="km-khoa-an">
          <div className="km-an-wrap">
            <AnTrien size={74} />
          </div>
          <div className="km-nhan-tren">{KHAI_MON_UI.nhanTren}</div>
          <div className="km-ten">{TEN_TRANG}</div>
          <div className="km-phu-de">{KHAI_MON_UI.phuDe}</div>
        </div>
      </div>
    </div>
  );
}
