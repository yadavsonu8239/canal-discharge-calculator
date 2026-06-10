export interface CalculationInput {
  upstreamLevel: number;
  downstreamLevel: number;
  gateOpening: number;
}

export interface CalculationResult {
  head: number;
  discharge: number;
}

export interface ValidationError {
  field: "upstreamLevel" | "downstreamLevel" | "gateOpening" | "general";
  message: string;
}

export function validateInputs(
  upstreamLevel: string,
  downstreamLevel: string,
  gateOpening: string
): ValidationError[] {
  const errors: ValidationError[] = [];

  const upstream = parseFloat(upstreamLevel);
  const downstream = parseFloat(downstreamLevel);
  const gate = parseFloat(gateOpening);

  if (upstreamLevel.trim() === "" || isNaN(upstream)) {
    errors.push({ field: "upstreamLevel", message: "Please enter a valid upstream level." });
  } else if (upstream < 0) {
    errors.push({ field: "upstreamLevel", message: "Upstream level must be non-negative." });
  }

  if (downstreamLevel.trim() === "" || isNaN(downstream)) {
    errors.push({ field: "downstreamLevel", message: "Please enter a valid downstream level." });
  } else if (downstream < 0) {
    errors.push({ field: "downstreamLevel", message: "Downstream level must be non-negative." });
  }

  if (gateOpening.trim() === "" || isNaN(gate)) {
    errors.push({ field: "gateOpening", message: "Please enter a valid gate opening." });
  } else if (gate <= 0) {
    errors.push({ field: "gateOpening", message: "Gate opening must be greater than 0." });
  }

  if (errors.length === 0 && upstream <= downstream) {
    errors.push({
      field: "general",
      message: "Upstream level must be greater than downstream level to have positive head.",
    });
  }

  return errors;
}

export function calculate(input: CalculationInput): CalculationResult {
  const head = input.upstreamLevel - input.downstreamLevel;
  const discharge = Math.sqrt(head) * 115.2 * input.gateOpening;
  return {
    head: parseFloat(head.toFixed(4)),
    discharge: parseFloat(discharge.toFixed(4)),
  };
}
