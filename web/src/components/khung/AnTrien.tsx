/* Ấn triện 問 hình thoi xoay 45° có viền đôi lồng trong, viết bằng SVG thuần cho Vấn Thiên Các. */
export default function AnTrien({ size = 48 }: { size?: number }) {
  return (
    <span className="an-trien" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <g transform="translate(50 50) rotate(45)">
          <rect x="-33" y="-33" width="66" height="66" rx="5" className="an-nen" />
          <rect x="-27" y="-27" width="54" height="54" rx="3.2" className="an-vien" />
        </g>
        <text
          x="50"
          y="59.5"
          textAnchor="middle"
          className="an-chu"
          fontFamily='"VTC Han", serif'
          fontSize="36"
          fontWeight="500"
        >
          問
        </text>
      </svg>
    </span>
  );
}
