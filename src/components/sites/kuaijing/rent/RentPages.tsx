"use client";

import type { ReactNode } from "react";

import { ContractListPage, DiscountPage, RentInPage } from "./pages/contracts";
import {
  ClauseTypesPage,
  CreateTemplatePage,
  EcontractPage,
  ExpireReminderPage,
  PrintTemplatePage,
  RetreatAgreementPage,
  ShareReminderPage,
} from "./pages/settings";
import { ContractWizardPage, TemplateNewPage } from "./pages/wizard";
import "../operation/operation.css";
import "../finance/finance.css";
import "../cost/cost.css";
import "./rent.css";

const RENT_SETTINGS: Record<string, () => ReactNode> = {
  econtract: () => <EcontractPage />,
  "clause-types": () => <ClauseTypesPage />,
  "expire-reminder": () => <ExpireReminderPage />,
  "share-reminder": () => <ShareReminderPage />,
  "print-template": () => <PrintTemplatePage />,
  "retreat-agreement": () => <RetreatAgreementPage />,
  "create-template": () => <CreateTemplatePage />,
};

export function RentPageRenderer({ slug }: { slug: string }) {
  if (slug === "rent-in") return <RentInPage />;
  if (slug === "contract-new") return <ContractWizardPage />;
  if (slug === "intent-new") return <ContractWizardPage intent />;
  if (slug === "template-new") return <TemplateNewPage />;

  const settings = RENT_SETTINGS[slug];
  if (settings) return <>{settings()}</>;

  const split = slug.lastIndexOf("-");
  const prefix = split > 0 ? slug.slice(0, split) : slug;
  const variant = split > 0 ? slug.slice(split + 1) : slug;

  if (variant === "discount") return <DiscountPage />;
  return <ContractListPage prefix={prefix} variant={variant} />;
}
