"use client";

import type { ReactNode } from "react";

import { ContractPage } from "./pages/contracts";
import { BillFormPage, CustomerDepositPage, OverduePage, PayablePage, PaymentStreamPage } from "./pages/bills";
import {
  BudgetPlanPage,
  BudgetReportPage,
  BudgetSubjectPage,
  ClauseTypesPage,
  CreateTemplatePage,
  ExpireReminderPage,
  FeeTypesPage,
  TemplateNewPage,
  TerminateTemplatePage,
} from "./pages/settings";
import { PurchaseApplyPage, PurchaseOrderPage } from "./pages/purchase";
import { ContractWizardPage } from "./pages/wizard";
import "../operation/operation.css";
import "../finance/finance.css";
import "./cost.css";

const COST_COMPONENTS: Record<string, () => ReactNode> = {
  contracts: () => <ContractPage variant="contracts" />,
  "contract-change": () => <ContractPage variant="change" />,
  "contract-renew": () => <ContractPage variant="renew" />,
  "contract-terminate": () => <ContractPage variant="terminate" />,
  "contract-new": () => <ContractWizardPage />,
  payable: PayablePage,
  "payment-stream": () => <PaymentStreamPage />,
  "receipt-stream": () => <PaymentStreamPage receipt />,
  overdue: OverduePage,
  "fee-types": FeeTypesPage,
  "budget-subject": BudgetSubjectPage,
  "budget-plan": BudgetPlanPage,
  "budget-report": BudgetReportPage,
  "clause-types": ClauseTypesPage,
  "expire-reminder": ExpireReminderPage,
  "terminate-template": TerminateTemplatePage,
  "create-template": CreateTemplatePage,
  "template-new": TemplateNewPage,
  "purchase-apply": PurchaseApplyPage,
  "purchase-order": PurchaseOrderPage,
  "purchase-contract": () => <ContractPage variant="purchase" />,
  "purchase-contract-new": () => <ContractWizardPage purchase />,
  "bill-new": BillFormPage,
  "customer-deposit": CustomerDepositPage,
};

export function CostPageRenderer({ slug }: { slug: string }) {
  const Component = COST_COMPONENTS[slug];
  if (!Component) return null;
  return <Component />;
}
