export function PercentBarChart({ data }: { data: Array<{ name: string; percent: number; total?: number }> }) {
  return (
    <div className="bars">
      {data.map((row) => (
        <div className="bar-row" key={row.name} title={`${row.total ?? 0} respostas`}>
          <span className="bar-label">{row.name}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${Math.min(100, Math.max(0, row.percent))}%` }} />
          </span>
          <span className="bar-value">{row.percent.toFixed(0)}%</span>
        </div>
      ))}
    </div>
  );
}

export function ProgressLineChart({ values }: { values: Array<number | null> }) {
  const width = 600;
  const height = 220;
  const pad = 28;
  const points = values.map((value, index) => {
    const x = values.length === 1 ? width / 2 : pad + (index * (width - pad * 2)) / (values.length - 1);
    const y = height - pad - ((value ?? 0) / 100) * (height - pad * 2);
    return { x, y, value: value ?? 0, index };
  });
  return (
    <svg className="line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Evolução dos percentuais por simulado">
      {[0, 50, 100].map((tick) => {
        const y = height - pad - (tick / 100) * (height - pad * 2);
        return (
          <g key={tick}>
            <line x1={pad} x2={width - pad} y1={y} y2={y} stroke="#d9dee5" strokeDasharray="3 3" />
            <text x={4} y={y + 4} fontSize="11" fill="#5f6b7a">{tick}%</text>
          </g>
        );
      })}
      <polyline fill="none" stroke="#116a7b" strokeWidth="3" points={points.map((point) => `${point.x},${point.y}`).join(" ")} />
      {points.map((point) => (
        <circle key={point.index} cx={point.x} cy={point.y} r="4" fill="#116a7b">
          <title>{`#${point.index + 1}: ${point.value.toFixed(1)}%`}</title>
        </circle>
      ))}
    </svg>
  );
}
