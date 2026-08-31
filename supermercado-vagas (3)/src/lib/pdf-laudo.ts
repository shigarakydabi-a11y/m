import { jsPDF } from "jspdf";
import { EMPRESA, QUESTOES, type Vaga } from "./quiz-data";

export type Candidato = {
  nome: string;
  cpf: string;
  nascimento: string;
  email: string;
  telefone: string;
  cidade: string;
  foto: string | null;
  assinatura: string | null;
};

export type Resultado = {
  respostas: (number | null)[];
  acertos: number;
  total: number;
  segundos: number;
};

const fmtTempo = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function gerarPdf(candidato: Candidato, vaga: Vaga, resultado: Resultado) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const M = 40;
  const pct = Math.round((resultado.acertos / resultado.total) * 100);
  const aprovado = pct >= 70;

  // Cabeçalho
  doc.setFillColor(17, 78, 48);
  doc.rect(0, 0, W, 92, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.text(EMPRESA.nome, M, 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`CNPJ ${EMPRESA.cnpj}  ·  ${EMPRESA.endereco}`, M, 57);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("LAUDO DE PROVA DE SELEÇÃO", M, 76);

  let y = 120;
  doc.setTextColor(20, 20, 20);
  doc.setFontSize(12);
  doc.text("Dados do candidato", M, y);
  y += 12;
  doc.setDrawColor(220);
  doc.line(M, y, W - M, y);
  y += 18;

  // Foto 3x4 (proporção 3:4 -> 90x120pt)
  const fotoX = W - M - 90;
  const fotoY = y - 6;
  doc.setDrawColor(160);
  doc.rect(fotoX, fotoY, 90, 120);
  if (candidato.foto) {
    try {
      doc.addImage(candidato.foto, "JPEG", fotoX, fotoY, 90, 120);
    } catch {
      /* imagem inválida */
    }
  } else {
    doc.setFontSize(8);
    doc.setTextColor(140);
    doc.text("FOTO 3x4", fotoX + 45, fotoY + 62, { align: "center" });
    doc.setTextColor(20, 20, 20);
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const linhas: [string, string][] = [
    ["Nome", candidato.nome],
    ["CPF", candidato.cpf],
    ["Nascimento", candidato.nascimento],
    ["E-mail", candidato.email],
    ["Telefone", candidato.telefone],
    ["Cidade/UF", candidato.cidade],
    ["Vaga pretendida", `${vaga.titulo} — ${vaga.setor}`],
    ["Data da prova", new Date().toLocaleString("pt-BR")],
  ];
  linhas.forEach(([k, v]) => {
    doc.setFont("helvetica", "bold");
    doc.text(`${k}:`, M, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(v || "-"), M + 105, y, { maxWidth: W - M * 2 - 200 });
    y += 17;
  });

  y = Math.max(y, fotoY + 132);

  // Resumo
  doc.setFillColor(aprovado ? 236 : 253, aprovado ? 250 : 240, aprovado ? 241 : 240);
  doc.roundedRect(M, y, W - M * 2, 66, 8, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  const cols: [string, string][] = [
    ["ACERTOS", `${resultado.acertos} de ${resultado.total}`],
    ["APROVEITAMENTO", `${pct}%`],
    ["TEMPO", fmtTempo(resultado.segundos)],
    ["SITUAÇÃO", aprovado ? "APROVADO" : "NÃO APROVADO"],
  ];
  cols.forEach(([label, valor], i) => {
    const x = M + 22 + i * ((W - M * 2 - 40) / 4);
    doc.setTextColor(110);
    doc.setFontSize(8);
    doc.text(label, x, y + 26);
    doc.setTextColor(aprovado ? 17 : 150, aprovado ? 78 : 30, aprovado ? 48 : 30);
    doc.setFontSize(14);
    doc.text(valor, x, y + 46);
  });
  y += 92;

  // Gabarito
  doc.setTextColor(20, 20, 20);
  doc.setFontSize(12);
  doc.text("Espelho de respostas", M, y);
  y += 12;
  doc.line(M, y, W - M, y);
  y += 16;
  doc.setFontSize(9);

  QUESTOES.forEach((q, i) => {
    if (y > 740) {
      doc.addPage();
      y = 60;
    }
    const marcada = resultado.respostas[i];
    const ok = marcada === q.correta;
    doc.setFont("helvetica", "bold");
    doc.setTextColor(ok ? 20 : 170, ok ? 120 : 40, ok ? 60 : 40);
    doc.text(`${String(i + 1).padStart(2, "0")} ${ok ? "✓" : "✗"}`, M, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(40);
    const texto = doc.splitTextToSize(q.pergunta, W - M * 2 - 40);
    doc.text(texto, M + 34, y);
    y += texto.length * 11 + 2;
    doc.setTextColor(110);
    doc.text(
      `Marcou: ${marcada === null || marcada === undefined ? "em branco" : q.alternativas[marcada]}`,
      M + 34,
      y,
      { maxWidth: W - M * 2 - 40 },
    );
    y += 11;
    if (!ok) {
      doc.setTextColor(20, 120, 60);
      doc.text(`Correta: ${q.alternativas[q.correta]}`, M + 34, y, {
        maxWidth: W - M * 2 - 40,
      });
      y += 11;
    }
    y += 8;
  });

  // Assinatura
  if (y > 640) {
    doc.addPage();
    y = 80;
  }
  y += 20;
  if (candidato.assinatura) {
    try {
      doc.addImage(candidato.assinatura, "PNG", M, y - 50, 200, 60);
    } catch {
      /* ignore */
    }
  }
  doc.setDrawColor(60);
  doc.line(M, y + 16, M + 230, y + 16);
  doc.setTextColor(60);
  doc.setFontSize(9);
  doc.text(candidato.nome || "Assinatura do candidato", M, y + 30);
  doc.text("Assinatura digital do candidato", M, y + 42);

  doc.setFontSize(7.5);
  doc.setTextColor(130);
  doc.text(
    `Documento gerado eletronicamente em ${new Date().toLocaleString("pt-BR")} · ${EMPRESA.nome} · CNPJ ${EMPRESA.cnpj}`,
    M,
    doc.internal.pageSize.getHeight() - 28,
  );

  doc.save(`prova-${vaga.id}-${(candidato.nome || "candidato").replace(/\s+/g, "-").toLowerCase()}.pdf`);
}
