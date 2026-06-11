import { pdf } from "@react-pdf/renderer";
import InvoicePDF from "../invoice/InvoicePDF";

export const generateInvoice = async (order) => {
  try {
    const blob = await pdf(
      <InvoicePDF order={order} />
    ).toBlob();

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice_${order.id}.pdf`;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error("Invoice generation failed:", err);
    alert("Failed to generate invoice");
  }
};
