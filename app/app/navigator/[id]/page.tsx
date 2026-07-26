import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDevicesForScenario,
  getScenario,
  scenarios,
} from "@/lib/data";
import StepNavigator from "./step-navigator";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return scenarios.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const scenario = getScenario(id);
  return { title: scenario ? `${scenario.label}｜ステップ確認` : "ステップ確認" };
}

export default async function NavigatorPage({ params }: PageProps) {
  const { id } = await params;
  const scenario = getScenario(id);
  if (!scenario) notFound();

  const warnings =
    scenario.id === "post_rosc"
      ? scenario.warnings.filter((warning) => !warning.includes("COOL LINE"))
      : scenario.warnings;
  const displayScenario =
    scenario.id === "post_rosc"
      ? {
          ...scenario,
          deviceIds: scenario.deviceIds.filter((deviceId) => deviceId !== "cool_line"),
          warnings,
        }
      : scenario;

  return (
    <StepNavigator
      scenario={displayScenario}
      devices={getDevicesForScenario(scenario)}
      warnings={warnings}
    />
  );
}
