import { company } from "@/data/company";
import { track } from "./analytics";

export const smsHref = (message: string = company.smsMessage) =>
  `sms:${company.smsNumber}?&body=${encodeURIComponent(message)}`;

export const onSmsClick = (location: string) => () => track("sms_click", { location });
