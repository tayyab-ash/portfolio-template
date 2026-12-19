const LANES = [
  { x: 70, label: "BROWSER" },
  { x: 280, label: "SERVICE PROVIDER" },
  { x: 490, label: "IDENTITY PROVIDER" },
];

interface Step {
  from: number;
  to: number;
  y: number;
  label: string;
  dashed?: boolean;
}

const STEPS: Step[] = [
  { from: 70, to: 280, y: 78, label: "1  GET /protected" },
  { from: 280, to: 70, y: 112, label: "2  302 · AuthnRequest", dashed: true },
  { from: 70, to: 490, y: 146, label: "3  /saml/sso · AuthnRequest" },
  { from: 490, to: 70, y: 214, label: "5  signed Response · ACS URL", dashed: true },
  { from: 70, to: 280, y: 248, label: "6  POST /acs · SAMLResponse" },
  { from: 280, to: 70, y: 316, label: "8  session established", dashed: true },
];

/** Place a label in the open gap between lifelines, not on top of one. */
function labelX(from: number, to: number) {
  const left = Math.min(from, to);
  const right = Math.max(from, to);
  const gap = [70, 280, 490].find((lane, i, lanes) => {
    const next = lanes[i + 1];
    return next !== undefined && lane >= left - 1 && next <= right + 1;
  });
  if (gap === undefined) return (from + to) / 2;
  const next = [70, 280, 490][[70, 280, 490].indexOf(gap) + 1];
  return (gap + next) / 2;
}

function Arrow({ from, to, y, label, dashed }: Step) {
  const dir = to > from ? 1 : -1;
  const tip = to - dir * 4;
  const mid = labelX(from, to);
  return (
    <g>
      <path
        d={`M${from + dir * 4} ${y + 0.5}H${tip}`}
        className={dashed ? "stroke-faint" : "stroke-muted"}
        strokeDasharray={dashed ? "3 3" : undefined}
        fill="none"
      />
      <path d={`M${tip - dir * 5} ${y - 2.5}L${tip} ${y + 0.5}L${tip - dir * 5} ${y + 3.5}Z`} className="fill-muted" />
      <text
        x={mid}
        y={y - 6}
        textAnchor="middle"
        fontSize="9"
        paintOrder="stroke"
        strokeWidth="5"
        className="fill-muted stroke-canvas"
      >
        {label}
      </text>
    </g>
  );
}

/** SP-initiated SAML 2.0 sign-in for one service provider. The same login can start at the IdP. */
export function SamlSsoDiagram() {
  return (
    <svg viewBox="0 0 560 350" role="img" aria-labelledby="saml-title saml-desc" className="h-auto w-full font-mono">
      <title id="saml-title">SAML 2.0 SP-initiated single sign-on</title>
      <desc id="saml-desc">
        The browser requests a protected page, the service provider redirects it with an AuthnRequest, and the identity
        provider stores that request. The user signs in with email and password. The identity provider returns a signed
        response, and the browser posts it to the assertion consumer URL. The service provider checks the signature,
        audience, and recipient before creating a session. The same sign-in can start at the identity provider.
      </desc>

      {LANES.map((lane) => (
        <g key={lane.label}>
          <text x={lane.x} y="24" textAnchor="middle" fontSize="9" letterSpacing="0.12em" className="fill-fg">
            {lane.label}
          </text>
          <path d={`M${lane.x + 0.5} 38V336`} className="stroke-line-strong" />
          <rect x={lane.x - 3} y="34" width="7" height="7" className="fill-canvas stroke-muted" />
        </g>
      ))}

      {STEPS.map((step) => (
        <Arrow key={step.label} {...step} />
      ))}

      {/* Self-actions */}
      <g fontSize="9">
        <rect x="484" y="166" width="13" height="26" className="fill-surface stroke-line-strong" />
        <text x="476" y="183" textAnchor="end" className="fill-faint">
          4 email + password
        </text>
        <rect x="274" y="268" width="13" height="26" className="fill-surface stroke-accent/60" />
        <text x="296" y="279" className="fill-accent">
          7 verify signature,
        </text>
        <text x="296" y="291" className="fill-accent">
          {"   audience, recipient"}
        </text>
      </g>
    </svg>
  );
}
