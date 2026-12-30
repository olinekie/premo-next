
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
import { getMachines } from "@/lib/machines";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

function getPublicFile(filePath?: string) {
  if (!filePath) return null;

  const publicDir = path.resolve(process.cwd(), "public");
  const relativePath = filePath.replace(/^[/\\]+/, "");
  const absolutePath = path.resolve(publicDir, relativePath);

  if (!absolutePath.startsWith(publicDir + path.sep)) {
    return null;
  }

  return fs.existsSync(absolutePath) ? absolutePath : null;
}

function getFileBuffer(filePath?: string) {
  const resolvedPath = getPublicFile(filePath);

  return resolvedPath
    ? fs.readFileSync(resolvedPath)
    : null;
}

Font.register({
  family: "Arial",
  fonts: [
    {
      src: path.join(process.cwd(), "public/fonts/arial.ttf"),
      fontWeight: "normal",
    },
    {
      src: path.join(process.cwd(), "public/fonts/arialbd.ttf"),
      fontWeight: "bold",
    },
  ],
});

const styles = StyleSheet.create({
  page: {
    paddingTop: 38,
    paddingBottom: 45,
    paddingHorizontal: 42,
    fontFamily: "Arial",
    fontSize: 10,
    color: "#252525",
    backgroundColor: "#FFFFFF",
  },

  cover: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 55,
    backgroundColor: "#FFFFFF",
  },

  coverLogo: {
    width: 220,
    height: 110,
    objectFit: "contain",
    marginBottom: 45,
  },

  coverBrand: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#252525",
    marginBottom: 12,
  },

  coverLine: {
    width: 90,
    height: 5,
    backgroundColor: "#E31B1B",
    marginBottom: 25,
  },

  coverTitle: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    color: "#252525",
    marginBottom: 12,
  },

  coverSubtitle: {
    fontSize: 11,
    color: "#666666",
    textAlign: "center",
    marginBottom: 45,
  },

  coverCount: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#A10F24",
    textAlign: "center",
  },

  coverFooter: {
    position: "absolute",
    bottom: 45,
    fontSize: 9,
    color: "#777777",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: "#E31B1B",
    marginBottom: 17,
  },

  logo: {
    width: 105,
    height: 45,
    objectFit: "contain",
  },

  brand: {
    fontSize: 20,
    fontWeight: "bold",
  },

  headerRight: {
    alignItems: "flex-end",
  },

  headerLabel: {
    fontSize: 8,
    color: "#777777",
    marginBottom: 4,
  },

  offerNumber: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#A10F24",
  },

  title: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#252525",
    marginBottom: 8,
  },

  redLine: {
    width: 50,
    height: 3,
    backgroundColor: "#E31B1B",
    marginBottom: 14,
  },

  imageContainer: {
    height: 175,
    backgroundColor: "#F3F3F3",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    marginBottom: 14,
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
    padding: 10,
    marginBottom: 15,
  },

  priceLabel: {
    fontSize: 8,
    color: "#666666",
    marginBottom: 4,
  },

  price: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#171717",
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#A10F24",
    marginBottom: 7,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#DADADA",
  },

  description: {
    fontSize: 9,
    lineHeight: 1.5,
    color: "#555555",
    marginBottom: 14,
  },

  parameterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },

  parameterName: {
    width: "55%",
    fontSize: 8.5,
    color: "#666666",
  },

  parameterValue: {
    width: "45%",
    fontSize: 8.5,
    fontWeight: "bold",
    textAlign: "right",
    color: "#252525",
  },

  advantages: {
    marginTop: 13,
  },

  advantageRow: {
    flexDirection: "row",
    marginBottom: 5,
  },

  advantageMark: {
    color: "#E31B1B",
    fontWeight: "bold",
    marginRight: 6,
  },

  advantageText: {
    flex: 1,
    fontSize: 8.5,
    lineHeight: 1.4,
    color: "#555555",
  },

  footer: {
    position: "absolute",
    bottom: 20,
    left: 42,
    right: 42,
    paddingTop: 7,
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

export async function GET() {
  const machines = getMachines();

  const logoBuffer = getFileBuffer("/logo.png");

  const pdfDocument = (
    <Document
      title="Katalog maszyn PREMO"
      author="PREMO"
      subject="Aktualna oferta sprzedaży maszyn"
    >
      {/* STRONA TYTUŁOWA */}
      <Page size="A4" style={[styles.page, styles.cover]}>
        {logoBuffer ? (
          <Image src={logoBuffer} style={styles.coverLogo} />
        ) : (
          <Text style={styles.coverBrand}>PREMO</Text>
        )}

        <View style={styles.coverLine} />

        <Text style={styles.coverTitle}>
          KATALOG MASZYN
        </Text>

        <Text style={styles.coverSubtitle}>
          Oferta sprzedaży maszyn i urządzeń
        </Text>

        <Text style={styles.coverCount}>
          {machines.length} {machines.length === 1 ? "maszyna w ofercie" : "maszyn w ofercie"}
        </Text>

        <Text style={styles.coverFooter}>
          premo.net.pl
        </Text>
      </Page>

      {/* STRONA KAŻDEJ MASZYNY */}
      {machines.map((machine) => {
        const imagePath = machine.image || machine.images?.[0];
        const machineImageBuffer = getFileBuffer(imagePath);

        const parameters = [
          ...Object.entries(machine.parameters || {}),
          ...(machine.additionalParameters || []).map(
            (parameter) => [
              parameter.name,
              parameter.value,
            ] as [string, string]
          ),
        ];

        return (
          <Page
            key={machine.id}
            size="A4"
            style={styles.page}
            wrap
          >
            <View style={styles.header}>
              {logoBuffer ? (
                <Image src={logoBuffer} style={styles.logo} />
              ) : (
                <Text style={styles.brand}>PREMO</Text>
              )}

              <View style={styles.headerRight}>
                <Text style={styles.headerLabel}>
                  KATALOG SPRZEDAŻY
                </Text>

                <Text style={styles.offerNumber}>
                  NR {machine.id}
                </Text>
              </View>
            </View>

            <Text style={styles.title}>
              {machine.name}
            </Text>

            <View style={styles.redLine} />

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

            <View style={styles.priceBox}>
              <Text style={styles.priceLabel}>
                CENA OFERTOWA
              </Text>

              <Text style={styles.price}>
                {Number(machine.price).toLocaleString("pl-PL")} zł netto
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              OPIS MASZYNY
            </Text>

            <Text style={styles.description}>
              {machine.description || "Brak opisu."}
            </Text>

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

            {machine.advantages?.length > 0 && (
              <View style={styles.advantages}>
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

            <View style={styles.footer} fixed>
              <Text style={styles.footerText}>
                PREMO | Maszyny i urządzenia
              </Text>

              <Text style={styles.footerText}>
                premo.net.pl
              </Text>
            </View>
          </Page>
        );
      })}
    </Document>
  );

  const pdfBuffer = await renderToBuffer(pdfDocument);

  return new Response(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="katalog-maszyn-premo.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
