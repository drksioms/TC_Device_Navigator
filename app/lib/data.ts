import devicesData from "../../data/devices.json";
import scenariosData from "../../data/scenarios.json";

export type Reimbursement = {
  code: string;
  points: number;
  unit: "per_day" | "per_course";
  maxDays?: number;
};

export type Device = {
  id: string;
  name: string;
  system: string;
  category: string;
  availableAtTobu: boolean;
  materialReimbursementYen: number | null;
  useDurationDays?: number;
  reuse?: boolean;
  notes: string[];
};

export type Scenario = {
  id: string;
  label: string;
  reimbursement: Reimbursement[];
  criteria: string[];
  deviceIds: string[];
  warnings: string[];
};

export const devices = devicesData as Device[];
export const scenarios = scenariosData as Scenario[];

export function getScenario(id: string) {
  return scenarios.find((scenario) => scenario.id === id);
}

export function displayCriterion(criterion: string) {
  return criterion === "直腸温36℃以下" ? "目標体温36℃以下" : criterion;
}

export function getDevicesForScenario(scenario: Scenario) {
  return scenario.deviceIds
    .filter((deviceId) => !(scenario.id === "post_rosc" && deviceId === "cool_line"))
    .map((deviceId) => devices.find((device) => device.id === deviceId))
    .filter((device): device is Device => Boolean(device?.availableAtTobu));
}
