export type ServiceArea = { name: string; slug: string; active: boolean };
/** Only publish cities confirmed by the client. Metro list pending. */
export const serviceAreas: ServiceArea[] = [{ name: "Atlanta, GA", slug: "atlanta", active: true }];
export const activeAreas = () => serviceAreas.filter((a) => a.active);
