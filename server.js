const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/prescriptions", (req, res) => {
  res.json([{ id: 1, doctor: "Dr. Smith", medicine: "Paracetamol" }]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const PDFDocument = require("pdfkit");

app.get("/api/prescriptions/:id/pdf", (req, res) => {
  const { id } = req.params;

  // Simple: pick the first demo prescription
  const prescription = { id: 1, doctor: "Dr. Smith", medicine: "Paracetamol" };

  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=prescription-${id}.pdf`
  );
  doc.pipe(res);

  doc.fontSize(18).text("Prescription", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Doctor: ${prescription.doctor}`);
  doc.text(`Medicine: ${prescription.medicine}`);
  // add more fields as needed

  doc.end();
});
