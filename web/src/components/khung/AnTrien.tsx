/** Ấn đứng Vấn Thiên Các. Kích thước được tính theo chiều cao. */
export default function AnTrien({ size = 42 }: { size?: number }) {
  return (
    <svg className="an-trien" viewBox="0 0 32 46" width={size * 32 / 46} height={size} aria-hidden="true">
      <rect width="32" height="46" rx="2" className="an-nen" />
      <rect x="2.5" y="2.5" width="27" height="41" rx="1" className="an-vien" />
      <text className="an-chu" textAnchor="middle" fontFamily='"VTC Han", serif' fontSize="14" fontWeight="500">
        <tspan x="16" y="19">問</tspan>
        <tspan x="16" y="36">天</tspan>
      </text>
    </svg>
  );
}
