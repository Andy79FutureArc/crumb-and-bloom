import { PrototypeStubPage } from "@/components/layout/PrototypeStubPage";
import { STORE_CONTACT } from "@/lib/constants";

export default function VisitPage() {
  return (
    <PrototypeStubPage
      eyebrow="VISIT OUR BAKERY"
      title="Visit Us [PLACEHOLDER]"
      description={`Address: ${STORE_CONTACT.address} • Hours: ${STORE_CONTACT.hours} • Phone: ${STORE_CONTACT.phone}`}
      plannedStage="Stage 1 navigation stub — verified address, map directions, and WhatsApp link activate upon content confirmation."
    />
  );
}
