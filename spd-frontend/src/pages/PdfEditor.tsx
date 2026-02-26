import { useState } from "react";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

export default function PdfEditor() {
  const [numPages, setNumPages] = useState<number>();
  const [razaoSocial, setRazaoSocial] = useState("");

  function onLoadSuccess({ numPages }: any) {
    setNumPages(numPages);
  }

  return (
    <div className="relative">

      <Document
        file="http://localhost:3003/templates/termo.pdf"
        onLoadSuccess={onLoadSuccess}
      >
        <Page pageNumber={1} />
      </Document>

      {/* CAMPO EDITÁVEL SOBRE O PDF */}
      <input
        value={razaoSocial}
        onChange={(e) => setRazaoSocial(e.target.value)}
        className="absolute border bg-white"
        style={{
          top: 420,
          left: 100,
          width: 300
        }}
      />

    </div>
  );
}
