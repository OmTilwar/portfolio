interface ProjectVisualProps {
  id: string;
}

export function ProjectVisual({ id }: ProjectVisualProps) {
  switch (id) {
    case 'amazon-er':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          <rect x="10" y="14" width="200" height="8" fill="#434a38" />
          <rect x="10" y="14" width="200" height="8" fill="#b2c73a" opacity="0.9" />
          <rect x="28" y="30" width="164" height="8" fill="#dde1d2" opacity="0.7" />
          <rect x="52" y="46" width="116" height="8" fill="#dde1d2" opacity="0.55" />
          <rect x="74" y="62" width="72" height="8" fill="#b2c73a" opacity="0.85" />
          <rect x="90" y="78" width="40" height="8" fill="#d2ff00" />
        </svg>
      );
    case 'missense-ml':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          <line x1="26" y1="80" x2="194" y2="80" stroke="#434a38" strokeWidth="1.5" />
          <line x1="26" y1="12" x2="26" y2="80" stroke="#434a38" strokeWidth="1.5" />
          <line x1="26" y1="80" x2="194" y2="12" stroke="#434a38" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M 26 80 C 30 22, 46 15, 194 12" fill="none" stroke="#d2ff00" strokeWidth="2.8" />
          <path d="M 26 80 C 38 34, 64 24, 194 12" fill="none" stroke="#b2c73a" strokeWidth="1.6" opacity="0.65" />
          <circle cx="48" cy="21" r="4" fill="#d2ff00" />
        </svg>
      );
    case 'resume-agent':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          <line x1="34" y1="46" x2="186" y2="46" stroke="#434a38" strokeWidth="1.8" />
          <path d="M 134 46 C 134 14, 86 14, 86 46" fill="none" stroke="#d2ff00" strokeWidth="1.8" strokeDasharray="4 3" />
          <path d="M 186 46 C 186 78, 134 78, 134 46" fill="none" stroke="#b2c73a" strokeWidth="1.5" />
          <circle cx="34" cy="46" r="7" fill="#dde1d2" />
          <circle cx="86" cy="46" r="7" fill="#b2c73a" />
          <circle cx="134" cy="46" r="9" fill="#d2ff00" />
          <circle cx="186" cy="46" r="7" fill="#dde1d2" />
        </svg>
      );
    case 'propvox':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          {[18, 34, 22, 54, 72, 46, 62, 82, 58, 38, 68, 44, 28, 52, 24].map((h, i) => (
            <rect
              key={i}
              x={22 + i * 12}
              y={46 - h / 2}
              width="5"
              height={h}
              fill={i >= 6 && i <= 8 ? '#d2ff00' : i % 2 === 0 ? '#b2c73a' : '#dde1d2'}
              opacity={i >= 6 && i <= 8 ? 1 : 0.65}
            />
          ))}
        </svg>
      );
    case 'finsight':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6].map((col) => {
              const hot = (row === 1 && col === 4) || (row === 2 && col === 2) || (row === 1 && col === 5);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={32 + col * 24}
                  y={14 + row * 18}
                  width="12"
                  height="10"
                  fill={hot ? '#d2ff00' : (row + col) % 3 === 0 ? '#b2c73a' : '#434a38'}
                  opacity={hot ? 1 : 0.85}
                />
              );
            })
          )}
        </svg>
      );
    case 'medvision':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          <rect x="64" y="10" width="92" height="72" fill="none" stroke="#434a38" strokeWidth="1.5" />
          <path d="M 64 26 V 10 H 80 M 140 10 H 156 V 26 M 156 66 V 82 H 140 M 80 82 H 64 V 66" fill="none" stroke="#d2ff00" strokeWidth="2.2" />
          <circle cx="110" cy="46" r="18" fill="none" stroke="#b2c73a" strokeWidth="1.8" />
          <line x1="84" y1="46" x2="136" y2="46" stroke="#dde1d2" strokeWidth="1.2" opacity="0.7" />
          <line x1="110" y1="20" x2="110" y2="72" stroke="#dde1d2" strokeWidth="1.2" opacity="0.7" />
          <circle cx="110" cy="46" r="3.5" fill="#d2ff00" />
        </svg>
      );
    case 'authnet':
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          <circle cx="62" cy="34" r="22" fill="none" stroke="#434a38" strokeDasharray="3 3" />
          <circle cx="148" cy="56" r="24" fill="none" stroke="#b2c73a" opacity="0.5" strokeDasharray="3 3" />
          <circle cx="52" cy="28" r="4" fill="#dde1d2" />
          <circle cx="70" cy="38" r="3.5" fill="#dde1d2" opacity="0.7" />
          <circle cx="58" cy="44" r="3.5" fill="#dde1d2" opacity="0.8" />
          <circle cx="142" cy="50" r="5" fill="#d2ff00" />
          <circle cx="158" cy="60" r="4" fill="#b2c73a" />
          <circle cx="138" cy="66" r="3.5" fill="#b2c73a" opacity="0.8" />
          <line x1="70" y1="38" x2="142" y2="50" stroke="#d2ff00" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 92" className="hof-svg" aria-hidden="true">
          <line x1="30" y1="74" x2="190" y2="74" stroke="#434a38" strokeWidth="1.5" />
          <polyline
            points="34,62 68,48 102,54 136,30 184,22"
            fill="none"
            stroke="#d2ff00"
            strokeWidth="2.4"
          />
          <circle cx="184" cy="22" r="4.5" fill="#d2ff00" />
        </svg>
      );
  }
}
