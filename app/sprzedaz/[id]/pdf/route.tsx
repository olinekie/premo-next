
import { NextResponse } from "next/server";
import { notFound } from "next/navigation";
import { getMachineById } from "@/lib/machines";
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  Font,
  renderToBuffer,
} from "@react-pdf/renderer";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

type RouteProps = {
  params: Promise<{
    id: string;
  }>;
};

// Wyszukuje zdjęcia i logo w folderze public
function getPublicFile(filePath?: string) {
  if (!filePath) return null;

  const publicDir = path.resolve(process.cwd(), "public");
  const relativePath = filePath.replace(/^[/\\]+/, "");
  const absolutePath = path.resolve(publicDir, relativePath);

  // Zabezpieczenie przed wyjściem poza folder public
  if (!absolutePath.startsWith(publicDir + path.sep)) {
    return null;
  }

  return fs.existsSync(absolutePath) ? absolutePath : null;
}

Font.register({
  family: "Arial",
  fonts: [
    {
      src: path.join(
        process.cwd(),
        "public/fonts/arial.ttf"
      ),
      fontWeight: "normal",
    },
    {
      src: path.join(
        process.cwd(),
        "public/fonts/arialbd.ttf"
      ),
      fontWeight: "bold",
    },
  ],
});

const styles = StyleSheet.create({
  page: {
    paddingTop: 35,
    paddingBottom: 45,
    paddingHorizontal: 42,
    fontFamily: "Arial",
    fontSize: 10,
    color: "#252525",
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: "#E31B1B",
  },

  logo: {
    width: 125,
    height: 55,
    objectFit: "contain",
  },

  brand: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#252525",
  },

  headerRight: {
    alignItems: "flex-end",
  },

  headerLabel: {
    fontSize: 8,
    color: "#777777",
    marginBottom: 5,
  },

  offerNumber: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#A10F24",
  },

  title: {
    marginTop: 24,
    marginBottom: 8,
    fontSize: 21,
    fontWeight: "bold",
    color: "#252525",
  },

  redLine: {
    width: 55,
    height: 3,
    backgroundColor: "#E31B1B",
    marginBottom: 17,
  },

  imageContainer: {
    height: 205,
    backgroundColor: "#F3F3F3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    padding: 8,
  },

  machineImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },

  noImage: {
    fontSize: 10,
    color: "#777777",
  },

  priceBox: {
    backgroundColor: "#F3F3F3",
    borderLeftWidth: 4,
    borderLeftColor: "#E31B1B",
    padding: 12,
    marginBottom: 20,
  },

  priceLabel: {
    fontSize: 8,
    color: "#666666",
    marginBottom: 5,
  },

  price: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#171717",
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#A10F24",
    marginBottom: 9,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#DADADA",
  },

  description: {
    fontSize: 9,
    lineHeight: 1.6,
    color: "#555555",
    marginBottom: 19,
  },

  parameterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
    borderBottomWidth: 0.6,
    borderBottomColor: "#E5E5E5",
  },

  parameterName: {
    width: "55%",
    fontSize: 9,
    color: "#666666",
  },

  parameterValue: {
    width: "45%",
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "right",
    color: "#252525",
  },

  advantages: {
    marginTop: 18,
  },

  advantageRow: {
    flexDirection: "row",
    marginBottom: 7,
  },

  advantageMark: {
    color: "#E31B1B",
    fontWeight: "bold",
    marginRight: 7,
  },

  advantageText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.5,
    color: "#555555",
  },

  footer: {
    position: "absolute",
    bottom: 20,
    left: 42,
    right: 42,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#DADADA",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  footerText: {
    fontSize: 8,
    color: "#777777",
  },
});

export async function GET(
  request: Request,
  { params }: RouteProps
) {
  const { id } = await params;
  const machine = getMachineById(id);

  if (!machine) {
    notFound();
  }

const logoPath = getPublicFile("/logo.png");

const machineImagePath = getPublicFile(
  machine.image || machine.images?.[0]
);

// React-PDF otrzymuje zawartość pliku, a nie samą ścieżkę
const logoBuffer = logoPath
  ? fs.readFileSync(logoPath)
  : null;

const machineImageBuffer = machineImagePath
  ? fs.readFileSync(machineImagePath)
  : null;

  const parameters = [
    ...Object.entries(machine.parameters || {}),
    ...(machine.additionalParameters || []).map(
      (parameter) => [parameter.name, parameter.value] as [string, string]
    ),
  ];

  const pdfDocument = (
    <Document
      title={`Oferta - ${machine.name}`}
      author="PREMO"
      subject="Oferta sprzedaży maszyny"
    >
      <Page size="A4" style={styles.page} wrap>

        {/* NAGŁÓWEK */}
        <View style={styles.header}>
          {logoBuffer ? (
  <Image src={logoBuffer} style={styles.logo} />
          ) : (
            <Text style={styles.brand}>PREMO</Text>
          )}

          <View style={styles.headerRight}>
            <Text style={styles.headerLabel}>
              OFERTA SPRZEDAŻY MASZYNY
            </Text>
            <Text style={styles.offerNumber}>
              NR {machine.id}
            </Text>
          </View>
        </View>

        {/* NAZWA MASZYNY */}
        <Text style={styles.title}>
          {machine.name}
        </Text>

        <View style={styles.redLine} />

        {/* ZDJĘCIE */}
        <View style={styles.imageContainer}>
          {machineImageBuffer ? (
  <Image
    src={machineImageBuffer}
    style={styles.machineImage}
  />
          ) : (
            <Text style={styles.noImage}>
              Zdjęcie maszyny niedostępne
            </Text>
          )}
        </View>

        {/* CENA */}
        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>
            CENA OFERTOWA
          </Text>

          <Text style={styles.price}>
            {machine.price.toLocaleString("pl-PL")} zł netto
          </Text>
        </View>

        {/* OPIS */}
        <Text style={styles.sectionTitle}>
          OPIS MASZYNY
        </Text>

        <Text style={styles.description}>
          {machine.description || "Brak opisu."}
        </Text>

        {/* PARAMETRY */}
        {parameters.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>
              PARAMETRY TECHNICZNE
            </Text>

            {parameters.map(([name, value], index) => (
              <View
                style={styles.parameterRow}
                key={`${name}-${index}`}
              >
                <Text style={styles.parameterName}>
                  {name}
                </Text>

                <Text style={styles.parameterValue}>
                  {String(value ?? "")}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* ZALETY */}
        {machine.advantages?.length > 0 && (
          <View style={styles.advantages} wrap={false}>
            <Text style={styles.sectionTitle}>
              DODATKOWE ZALETY
            </Text>

            {machine.advantages.map((advantage, index) => (
              <View
                style={styles.advantageRow}
                key={index}
              >
                <Text style={styles.advantageMark}>✓</Text>
                <Text style={styles.advantageText}>
                  {advantage}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* STOPKA */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            PREMO | Maszyny i urządzenia
          </Text>

          <Text style={styles.footerText}>
            premo.net.pl
          </Text>
        </View>

      </Page>
    </Document>
  );

  const pdfBuffer = await renderToBuffer(pdfDocument);

  const safeId = machine.id.replace(/[^a-zA-Z0-9_-]/g, "-");

  return new Response(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="oferta-${safeId}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
