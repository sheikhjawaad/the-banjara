import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";

import logo from "../assets/images/logo.png";

const SHIPPING_CHARGE = 99;

const styles = StyleSheet.create({
  page: {
    padding: 42,
    fontSize: 10,
    color: "#1a1a1a",
    fontFamily: "Helvetica",
    backgroundColor: "#ffffff",
  },

  /* ===== HEADER ===== */
  header: {
    marginBottom: 26,
    borderBottom: "2 solid #f5a524",
    paddingBottom: 16,
  },

  logo: {
    width: 140,
    marginBottom: 10,
  },

  invoiceTitle: {
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },

  meta: {
    fontSize: 9,
    color: "#555",
  },

  /* ===== SECTIONS ===== */
  section: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 9,
    color: "#888",
    textTransform: "uppercase",
    marginBottom: 6,
    letterSpacing: 0.5,
  },

  text: {
    fontSize: 10,
    lineHeight: 1.5,
  },

  /* ===== PRODUCTS ===== */
  productCard: {
    flexDirection: "row",
    marginBottom: 12,
    paddingBottom: 12,
    borderBottom: "1 solid #ececec",
  },

  productImage: {
    width: 56,
    height: 56,
    borderRadius: 6,
    objectFit: "cover",
    marginRight: 12,
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 4,
  },

  productMeta: {
    fontSize: 9,
    color: "#666",
  },

  productPrice: {
    fontSize: 11,
    fontWeight: "bold",
    textAlign: "right",
  },

  /* ===== TOTALS ===== */
  totalsBox: {
    marginTop: 20,
    padding: 14,
    backgroundColor: "#faf7f2",
    borderRadius: 8,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
    fontSize: 10,
  },

  grandTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingTop: 8,
    borderTop: "1 solid #ddd",
    fontSize: 14,
    fontWeight: "bold",
  },

  /* ===== FOOTER ===== */
  footer: {
    marginTop: 28,
    paddingTop: 14,
    borderTop: "1 solid #ddd",
    fontSize: 9,
    color: "#555",
    lineHeight: 1.6,
  },
});

export default function InvoicePDF({ order }) {
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const shipping = SHIPPING_CHARGE;
  const grandTotal = subtotal + shipping;

  return (
    <Document>
      <Page size="A4" style={styles.page}>

        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <Image src={logo} style={styles.logo} />

          <Text style={styles.invoiceTitle}>INVOICE</Text>

          <View style={styles.metaRow}>
            <Text style={styles.meta}>Order ID: {order.id}</Text>
            <Text style={styles.meta}>
              Date:{" "}
              {order.createdAt?.toDate
                ? order.createdAt.toDate().toLocaleDateString("en-IN")
                : ""}
            </Text>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.meta}>
              Payment: {order.paymentMethod?.toUpperCase() || "COD"}
            </Text>
            <Text style={styles.meta}>Brand: THE BANJARA</Text>
          </View>
        </View>

        {/* ===== CUSTOMER ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivered To</Text>
          <Text style={styles.text}>{order.address.fullName}</Text>
          <Text style={styles.text}>{order.address.street}</Text>
          <Text style={styles.text}>
            {order.address.city}, {order.address.state} –{" "}
            {order.address.pincode}
          </Text>
          <Text style={styles.text}>
            Phone: {order.address.phone}
          </Text>
        </View>

        {/* ===== PRODUCTS ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>

          {order.items.map((item, i) => (
            <View key={i} style={styles.productCard}>
              {item.images?.[0] && (
                <Image
                  src={item.images[0]}
                  style={styles.productImage}
                />
              )}

              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productMeta}>
                  Quantity: {item.qty}
                </Text>
              </View>

              <Text style={styles.productPrice}>
                ₹{item.qty * item.price}
              </Text>
            </View>
          ))}
        </View>

        {/* ===== TOTALS ===== */}
        <View style={styles.totalsBox}>
          <View style={styles.totalRow}>
            <Text>Subtotal</Text>
            <Text>₹{subtotal}</Text>
          </View>

          <View style={styles.totalRow}>
            <Text>Shipping</Text>
            <Text>₹{shipping}</Text>
          </View>

          <View style={styles.grandTotal}>
            <Text>Total Payable</Text>
            <Text>₹{grandTotal}</Text>
          </View>
        </View>

        {/* ===== FOOTER / POLICIES ===== */}
        <View style={styles.footer}>
          <Text>
            Return & Refund Policy:
          </Text>
          <Text>
            Products can be returned within 7 days of delivery if unused
            and in original condition. Refunds are processed within
            5–7 business days after quality inspection.
          </Text>

          <Text style={{ marginTop: 8 }}>
            Shipping Policy:
          </Text>
          <Text>
            Orders are processed within 24–48 hours and delivered within
            5–7 working days.
          </Text>

          <Text style={{ marginTop: 10 }}>
            This is a system-generated invoice. No signature required.
          </Text>
        </View>

      </Page>
    </Document>
  );
}
