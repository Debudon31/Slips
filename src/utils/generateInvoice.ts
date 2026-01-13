import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateInvoice(order: any) {
  const doc = new jsPDF();
  const generatedAt = new Date();

  /* ================= BRAND HEADER ================= */
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("OTAKU", 14, 18);

  doc.setFontSize(20);
  doc.text("BALLERZ", 14, 27);

  doc.setLineWidth(0.5);
  doc.line(14, 32, 196, 32);

  /* ================= INVOICE / ORDER META ================= */
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");

  const baseId = order.id;

  doc.text(`Invoice No: OB-INV-${baseId}`, 14, 40);
  doc.text(`Order ID: OB-ORD-${baseId}`, 14, 46);

  doc.text(
    `Order Date: ${
      order.createdAt?.toDate
        ? order.createdAt.toDate().toLocaleDateString("en-IN")
        : "-"
    }`,
    14,
    52
  );

  doc.text(
    `Invoice Generated: ${generatedAt.toLocaleDateString("en-IN")}`,
    14,
    58
  );

  const paymentMethod = order.cod ? "Cash on Delivery (20% Paid)" : (order.paymentMethod ?? "Online Payment");
  const paymentStatus = order.cod && order.paymentStatus === "partial" ? "Partial Payment (20% Paid)" : (order.paymentStatus === "completed" ? "Paid" : (order.paymentStatus ?? "Paid"));

  doc.text(
    `Payment Method: ${paymentMethod}`,
    14,
    64
  );

  doc.text(
    `Payment Status: ${paymentStatus}`,
    14,
    70
  );

  /* ================= BILLING DETAILS ================= */
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Billed To", 14, 82);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(`Name: ${order.customer?.name ?? "-"}`, 14, 88);
  doc.text(`Email: ${order.customer?.email ?? "-"}`, 14, 94);
  doc.text(`Phone: ${order.customer?.phone ?? "-"}`, 14, 100);

  const fullAddress = [
    order.customer?.address,
    order.customer?.city,
    order.customer?.state,
    order.customer?.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  doc.text("Shipping Address:", 14, 108);
  doc.text(fullAddress || "-", 14, 114, { maxWidth: 180 });

  /* ================= PRICE CALCULATION ================= */
  const subtotal = order.items.reduce((sum: number, item: any) => {
    const base = item.product?.Price ?? 0;
    const custom =
      item.isCustomized && item.customPrice ? item.customPrice : 0;
    return sum + (base + custom) * item.Quantity;
  }, 0);

  const grandTotal = order.total ?? 0;
  const discountAmount = subtotal - grandTotal;
  const discountPercent =
    discountAmount > 0 && subtotal > 0
      ? Math.round((discountAmount / subtotal) * 100)
      : 0;

  /* ================= ORDER TABLE ================= */
  autoTable(doc, {
    startY: 126,
    head: [["Item", "Qty", "Price", "Total"]],
    body: order.items.map((item: any) => {
      const base = item.product?.Price ?? 0;
      const custom =
        item.isCustomized && item.customPrice ? item.customPrice : 0;

      const itemPrice = base + custom;
      const itemTotal = itemPrice * item.Quantity;

      let name = item.product?.Description ?? "Product";
      if (item.isCustomized && item.customizationText) {
        name += ` (Custom: "${item.customizationText}")`;
      }

      return [
        name,
        item.Quantity,
        custom > 0
          ? `Rs. ${base} + Rs. ${custom}`
          : `Rs. ${base}`,
        `Rs. ${itemTotal}`,
      ];
    }),
    styles: {
      fontSize: 10,
    },
    headStyles: {
      fillColor: [0, 0, 0],
      textColor: 255,
    },
  });

  const finalY = (doc as any).lastAutoTable.finalY || 140;

  /* ================= TOTALS ================= */
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Subtotal: Rs. ${subtotal}`, 14, finalY + 10);

  let yOffset = 10;
  if (discountAmount > 0) {
    yOffset += 6;
    doc.text(
      `Discount (${discountPercent}%): -Rs. ${discountAmount}`,
      14,
      finalY + yOffset
    );
  }

  if (order.cod) {
    yOffset += 6;
    const upfront = order.codUpfrontAmount || 0;
    doc.text(
      `Paid Upfront (20%): Rs. ${upfront}`,
      14,
      finalY + yOffset
    );
    yOffset += 6;
    const remaining = order.codRemainingAmount || (grandTotal - upfront);
    doc.text(
      `Pay on Delivery: Rs. ${remaining}`,
      14,
      finalY + yOffset
    );
  }

  yOffset += 8;
  doc.setFont("helvetica", "bold");
  doc.text(`Grand Total: Rs. ${grandTotal}`, 14, finalY + yOffset);

  /* ================= FOOTER INFO ================= */
  const footerStartY = finalY + yOffset + 12;
  doc.setFont("helvetica", "normal");

/* Delivery info */
doc.setFontSize(10);
doc.text(
  "Estimated Delivery: 5-9 working days",
  14,
  footerStartY
);

/* Return policy */
doc.text(
  "Easy returns within 7 days of delivery. Product must be unused and in original packaging.",
  14,
  footerStartY + 8,
  { maxWidth: 180 }
);

/* Policy reference (slightly smaller, more breathing room) */

doc.text(
  "Thank you for shopping with Otaku Ballerz.",
  14,
  footerStartY + 18,
  { maxWidth: 180 }
);

/* Closing line */
doc.setFontSize(9);
doc.text(
  "For any queries regarding returns or delivery, please refer to our Refund Policy and Shipping Policy available on our website",
  14,
  footerStartY + 30
);


  /* ================= SAVE ================= */
  doc.save(`OTAKU_BALLERZ_INVOICE_${order.id}.pdf`);
}
