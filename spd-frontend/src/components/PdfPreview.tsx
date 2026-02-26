export default function PdfPreview() {
  const pdfUrl = "http://localhost:3003/templates/Parecer Tecnico V1.pdf";

  return (
    <iframe
      src={pdfUrl}
      width="100%"
      height="500px"
      className="rounded border"
    />
  );
}
