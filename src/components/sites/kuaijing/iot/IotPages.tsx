"use client";

import { AirQualityPage } from "./air-quality";
import { AirconPage } from "./aircon";
import { ChargerPage } from "./charger";
import { ParkGatePage, ParkMonitorPage, ParkScreenPage } from "./dark-pages";
import { FaceAccessPage } from "./face-access";
import { FirePage } from "./fire";
import { InfoReleasePage } from "./info-release";
import { MeterPage } from "./meter";
import { ParkPage } from "./park";
import { RobotPage } from "./robot";
import { SmartLockPage } from "./smart-lock";
import { SmartSwitchPage } from "./smart-switch";
import { UnifiedDevicesPage } from "./unified-devices";
import { VideoPage } from "./video";

export function IotStandalone({ slug }: { slug: string }) {
  if (slug === "park-gate") return <ParkGatePage />;
  if (slug === "park-monitor") return <ParkMonitorPage />;
  if (slug === "park-screen") return <ParkScreenPage />;
  return null;
}

export function IotPageRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "unified-devices":
      return <UnifiedDevicesPage />;
    case "park":
      return <ParkPage />;
    case "face-access":
      return <FaceAccessPage />;
    case "video":
      return <VideoPage />;
    case "smart-lock":
      return <SmartLockPage />;
    case "fire":
      return <FirePage />;
    case "charger":
      return <ChargerPage />;
    case "electric-meter":
      return <MeterPage initial="智能电表" />;
    case "water-meter":
      return <MeterPage initial="智能水表" />;
    case "air-quality":
      return <AirQualityPage />;
    case "aircon":
      return <AirconPage />;
    case "info-release":
      return <InfoReleasePage />;
    case "smart-switch":
      return <SmartSwitchPage />;
    case "robot":
      return <RobotPage />;
    default:
      return null;
  }
}
