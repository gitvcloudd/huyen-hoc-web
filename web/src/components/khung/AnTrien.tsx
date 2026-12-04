/* Biểu tượng ấn triện đỏ son chữ 問 viết bằng SVG thuần. */
export default function AnTrien({ size = 36 }: { size?: number }) {
  return (
    <span className="an-trien" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 40 40" width={size} height={size}>
        <rect x="1" y="1" width="38" height="38" rx="6" fill="var(--son)" />
        <rect x="4" y="4" width="32" height="32" rx="4" fill="none" stroke="var(--on-dark)" strokeWidth="1.2" opacity="0.85" />
        <text x="20" y="27.5" textAnchor="middle" fill="var(--on-dark)" fontSize="22" fontFamily='"VTC Han", serif' fontWeight="500">問</text>
      </svg>
    </span>
  );
}
