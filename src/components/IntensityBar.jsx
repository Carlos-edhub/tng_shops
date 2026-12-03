const PALETTE = ['#203B36', '#2B4D46', '#3A6B62', '#5E8B82', '#8FB5AC'];

export default function IntensityBar({ value = 3, label, variant = 'card' }) {
  if (variant === 'detail') {
    const detailColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4'];
    const barColor = detailColors[value - 1] || detailColors[2];
    return (
      <div className="intensity-row">
        <span className="intensity-label-detail">{label}</span>
        <div className="intensity-track-detail">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="intensity-segment-detail"
              style={{
                background: i <= value ? barColor : 'var(--border)',
                boxShadow: i <= value ? `0 0 6px ${barColor}40` : 'none',
              }}
            />
          ))}
        </div>
        <span className="intensity-value-detail" style={{ color: barColor }}>
          {value}/5
        </span>
      </div>
    );
  }

  return (
    <div className="intensity-bar">
      <span className="intensity-label">{label}</span>
      <div className="intensity-track">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="intensity-segment"
            style={{
              background: i <= value ? PALETTE[value - 1] : 'var(--border)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
