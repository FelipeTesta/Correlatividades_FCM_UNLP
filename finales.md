# Finales 2027 — rastreio de publicações na Cartelera

> **Scan de 22/12/2026**: 69 páginas de cátedra em cartelera.med.unlp.edu.ar + corpo de todas as
> publicações finals-related de out–dez/2026 (incl. anexo em PDF de Medicina Interna F).
> Objetivo: registrar quais cátedras já publicaram as datas dos finais **fev–abr 2027** e quais não
> publicaram — as não-publicadas serão re-verificadas na semana seguinte.
>
> As datas já publicadas foram adicionadas a `APP/finales/finales.json` (147 datas, merge
> idempotente via `tools/add-cartelera-2027.js`). Para re-escanear:
> `node tools/scan-cartelera.js` (dump das 69 páginas) + `node tools/scan-final-sweep.js` (corpos).

**Resumo: 28 de 69 cátedras publicaram (datas na base). 41 não publicaram (re-verificar).**

## ✅ Publicaram — datas fev–abr 2027 já em `finales.json`

Datas no formato DD/MM (ano 2027). Fonte = publicação da própria cátedra na cartelera.

| Cátedra | ID | Matéria (código) | Datas 2027 | Fonte | Obs |
|---|---|---|---|---|---|
| Anatomía B | 4 | Anatomía (A0001) | 10/02, 24/02, 10/03, 22/03, 05/04 | [12234](https://cartelera.med.unlp.edu.ar/publicacion/show/12234) | |
| Bioquímica y Biología Molecular | 58 | Bioq. y Biología Molecular (B0001) | 16/02, 02/03, 10/03, 17/03, 06/04 | [5272](https://cartelera.med.unlp.edu.ar/publicacion/show/5272) | pub. de 2022, **modificada 09/12/2026** com datas 2027 |
| Biología | 1 | Biología (BIOL9) | 11/02 | [12302](https://cartelera.med.unlp.edu.ar/publicacion/show/12302) | só a mesa de fevereiro (protocolo) |
| Ciencias Exactas | 5 | Ciencias Exactas (CE001) | 12/02, 26/02, 12/03, 19/03, 09/04 | [12266](https://cartelera.med.unlp.edu.ar/publicacion/show/12266) | **Libre só 12/02** (fev = "regulares y libres"; mar/abr = regulares) |
| Ciencias Sociales y Medicina | 76 | Cs. Sociales y medicina (CS001) | 16/02, 02/03, 16/03, 23/03, 06/04 | [12132](https://cartelera.med.unlp.edu.ar/publicacion/show/12132) | |
| Cirugía A | 3 | Cirugía I (C1001) | 10/02, 24/02, 10/03, 17/03, 07/04 | [8340](https://cartelera.med.unlp.edu.ar/publicacion/show/8340) | cobre Cirugía 1 e 2; modificada 17/12/2026 |
| Cirugía C | 67 | Cirugía I (C1001) | 11/02, 25/02, 11/03, 18/03, 08/04 | [12258](https://cartelera.med.unlp.edu.ar/publicacion/show/12258) | |
| Cirugía E | 22 | Cirugía I (C1001) | 12/02, 26/02, 12/03, 19/03, 09/04 | [12286](https://cartelera.med.unlp.edu.ar/publicacion/show/12286) | |
| Dermatología | 20 | Dermatología (D0001) | 11/02, 24/02, 10/03, 18/03, 08/04 | [12293](https://cartelera.med.unlp.edu.ar/publicacion/show/12293) | presencial/virtual misto |
| Farmacología Básica | 69 | Farmacología Básica (F9001) | 10/02, 24/02, 10/03, 17/03, 05/04 | [12039](https://cartelera.med.unlp.edu.ar/publicacion/show/12039) | |
| Fisiología y Física Biológica | 21 | Fisiología y Física Biológica (FB001) | 16/02, 02/03, 16/03, 23/03, 06/04 | [12211](https://cartelera.med.unlp.edu.ar/publicacion/show/12211) | |
| Infectología | 29 | Infectología (I0001) | 11/02, 25/02, 11/03, 18/03, 08/04 | [1375](https://cartelera.med.unlp.edu.ar/publicacion/show/1375) | pub. de 2020, **modificada 24/11/2026** |
| Informática Médica | 77 | Informática Médica (IFM02) | 13/02, 27/02, 13/03, 20/03, 10/04 | [12226](https://cartelera.med.unlp.edu.ar/publicacion/show/12226) | mesas aos sábados |
| Inglés Médico | 82 | Inglés Médico (IMD01) | 12/02, 26/02, 15/03, 22/03, 05/04 | [12237](https://cartelera.med.unlp.edu.ar/publicacion/show/12237) + [12238](https://cartelera.med.unlp.edu.ar/publicacion/show/12238) | Reg + Libre (mesas únicas) |
| Inmunología | 27 | Inmunología (IM001) | 15/02, 01/03, 15/03, 22/03, 05/04 | [10119](https://cartelera.med.unlp.edu.ar/publicacion/show/10119) | ⚠ corpo traz cabeçalho "2026", título é 2027 e as datas só fecham como segundas-feiras de 2027; Reg + Libre |
| Medicina Interna A | 60 | Medicina Interna I (MI191) | 11/02, 25/02, 11/03, 18/03, 08/04 | [12209](https://cartelera.med.unlp.edu.ar/publicacion/show/12209) | MI291 não populado (ver Notas) |
| Medicina Interna B | 24 | Medicina Interna I (MI191) | 16/02, 02/03, 16/03, 23/03, 06/04 | [12042](https://cartelera.med.unlp.edu.ar/publicacion/show/12042) | |
| Medicina Interna C | 63 | Medicina Interna I (MI191) | 16/02, 24/02, 16/03, 18/03, 06/04 | [1355](https://cartelera.med.unlp.edu.ar/publicacion/show/1355) | pub. de 2020, **modificada 02/12/2026** |
| Medicina Interna D | 7 | Medicina Interna I (MI191) | 10/02, 24/02, 10/03, 17/03, 07/04 | [12282](https://cartelera.med.unlp.edu.ar/publicacion/show/12282) | |
| Medicina Interna E | 70 | Medicina Interna I (MI191) | 11/02, 25/02, 11/03, 18/03, 08/04 | [12203](https://cartelera.med.unlp.edu.ar/publicacion/show/12203) | |
| Medicina Interna F | 61 | Medicina Interna I (MI191) | 11/02, 24/02, 10/03, 17/03, 06/04 | [12292](https://cartelera.med.unlp.edu.ar/publicacion/show/12292) | datas em **PDF anexo** (Google Drive) |
| Microbiología y Parasitología | 6 | Microbiología y Parasitología (M0001) | 10/02, 24/02, 10/03, 17/03, 09/04 | [8283](https://cartelera.med.unlp.edu.ar/publicacion/show/8283) | pub. de 2024, **modificada 16/12/2026** |
| Neurología | 80 | Neurología (N0001) | 16/02, 02/03, 16/03, 23/03, 06/04 | [12055](https://cartelera.med.unlp.edu.ar/publicacion/show/12055) | |
| Otorrinolaringología | 36 | Otorrinolaringología (O0001) | 11/02, 25/02, 11/03, 18/03, 08/04 | [12281](https://cartelera.med.unlp.edu.ar/publicacion/show/12281) | |
| Patología B | 18 | Patología (PT001) | 15/02, 01/03, 15/03, 22/03, 05/04 | [12283](https://cartelera.med.unlp.edu.ar/publicacion/show/12283) | todas segundas-feiras |
| Pediatría A | 11 | Pediatría (PD001) | 16/02, 02/03, 16/03, 23/03, 06/04 | [12289](https://cartelera.med.unlp.edu.ar/publicacion/show/12289) | |
| Toxicología | 10 | Toxicología (TX001) | 10/02, 24/02, 10/03, 17/03, 07/04 | [12287](https://cartelera.med.unlp.edu.ar/publicacion/show/12287) | "datas até o momento" — podem ser complementadas |
| Trasplante de Órganos | 81 | Trasplante de Órganos (T0100) | 11/02, 25/02, 11/03, 18/03, 08/04 | [12200](https://cartelera.med.unlp.edu.ar/publicacion/show/12200) | **só Regular** (modalidade Libre não especificada) |

## ❌ Não publicaram — re-verificar na próxima semana

Última publicação finals-related vista no scan (pista do padrão da cátedra). ☐ = pendente de re-verificação.

| ✓ | Cátedra | ID | Matéria (código) | Última pub. finals-related | Obs |
|---|---|---|---|---|---|
| ☐ | Anatomía A | 32 | Anatomía (A0001) | 03/12/2026 "Ciclo Lectivo 2027" | publicou cronograma/conteudos 2027, **sem datas de finais** — provável que publique em breve |
| ☐ | Anatomía C | 68 | Anatomía (A0001) | 11/12/2026 "MESA DE EXAMEN FINAL DE DICIEMBRE — 2º LLAMADO" (2026); 21/12 "PRAE 2027" | cátedra ativa, só datas 2026 até agora |
| ☐ | Bioética | 66 | Bioética (BE001) | 02/03/2026 "Mesas Examen Final Libre ciclo lectivo 2026" | |
| ☐ | Bioquímica Clínica I | 9 | Bioquímica Clínica I (BC001) | 03/07/2026 "EXAMEN FINAL 13 DE JULIO" (2026) | |
| ☐ | Bioquímica Clínica II | 8 | Bioquímica Clínica II (BC002) | 03/07/2026 "EXAMEN FINAL 13 DE JULIO" (2026) | |
| ☐ | Cirugía B | 64 | Cirugía I (C1001) | 10/04/2026 "Fechas finales 2026 (maio–dez)" | padrão: publica as datas do ano em abril |
| ☐ | Cirugía D | 19 | Cirugía I (C1001) | 10/04/2026 "Fechas Finales (maio–dez)" | mesmo padrão da Cirugía B |
| ☐ | Cirugía de Tórax | 78 | Cirugía de Tórax (CDT01) | 21/02/2024 "Mesa de Examen" | inerte desde 2024 |
| ☐ | Citología, Histología y Embriología | 26 | Citología, Histología y Embriología (H0001) | — nenhuma pub. de finais | |
| ☐ | Deontología Médica y Medicina Legal | 33 | Deontología (DL001) | 26/03/2024 "Fechas de Examen Final 2026" | |
| ☐ | Diagnóstico y Terapéutica por Imágenes | 74 | Dx y Terapéutica por imágenes (R9001/R9002) | 20/12/2024 "Mesas de examen final febrero/marzo 2025" | |
| ☐ | Discapacidad Intelectual | 89 | Discapacidad Intelectual (DISIN) | 13/11/2026 "CURSADA 2026 — Finalización de la cursada" | |
| ☐ | Ecología Humana y Promoción de la Salud | 56 | Ecología Humana (E0001) | 09/03/2023 "MESAS DE EXAMEN FINAL 2026" | |
| ☐ | Educación para la Salud | 57 | Ed. para la Salud (EDS13) | 21/03/2021 "Evaluación Final 2021" | **sem entrada no finales.json** (matéria optativa do plano) |
| ☐ | El paciente con enfermedad crónica de alto impacto familiar | 83 | Paciente crónico (PENFC) | — nenhuma pub. de finais | |
| ☐ | Enfermedades Poco Frecuentes en Medicina | 88 | Enf. poco frecuentes (ENFPF) | — nenhuma pub. de finais | |
| ☐ | Epidemiología | 84 | Epidemiología (EP001) | 06/05/2026 "PARO DOCENTE 12/5/26 — Info EXAMEN FINAL" | |
| ☐ | Farmacología Aplicada | 23 | Farmacología Aplicada (F9002) | 27/10/2026 "MESA DE EXAMEN DE NOVIEMBRE" (reprogramação 2026) | |
| ☐ | Filosofía Médica | 65 | Filosofía Médica (FM001) | 14/02/2024 "Exámenes Finales 2026. Fechas" | |
| ☐ | Genética | 35 | Genética (GE001) | 08/01/2026 "Próximas fechas de final (maio–dez 2026)" | |
| ☐ | Ginecología A | 30 | Ginecología (G0001) | 21/04/2026 "Examen Final 2026 — FECHAS" | |
| ☐ | Ginecología B | 25 | Ginecología (G0001) | 14/02/2024 "Exámenes Finales 2026. Fechas" | |
| ☐ | Historia de la Medicina | 73 | Historia de la Medicina (HM001) | 29/10/2026 "1er. Turno Noviembre — Examen Final REGULAR" (2026) | |
| ☐ | Informática Básica | 79 | Informática Básica (IFB01) | 17/10/2026 "Examen final libre — 16/12/2026" | |
| ☐ | Literatura, Cine y Medicina | 72 | Lit., Cine y Medicina (LCM01) | 24/02/2026 "Exámenes Finales REGULARES 2026" | |
| ☐ | Medicina General y Familiar | 204 | Medicina General y Familiar (MGF) | 15/09/2025 "Mesa de examen final 17/9 cancelada" (paro) | |
| ☐ | Neuroanatomía Semiológica | 85 | Neuroanatomía Semiológica (NEUAT) | 02/02/2026 "Ciclo Lectivo 2026" (cursada) | |
| ☐ | Neurocirugía | 206 | Neurocirugía (NCG) | — nenhuma pub. de finais | |
| ☐ | Obstetricia | 17 | Obstetricia (OB001) | 12/08/2026 "MESA DE EXAMEN FINAL DEL 13 DE AGOSTO" (2026) | |
| ☐ | Oftalmología | 34 | Oftalmología (OF001) | 15/12/2026 "Mesa diciembre 2026" | |
| ☐ | Ortopedia y Traumatología | 37 | Ortopedia (OR001) | 25/03/2026 "MESAS FINALES 2026" | |
| ☐ | Patología A | 71 | Patología (PT001) | 26/03/2026 "EXAMENES FINALES MAYO A DICIEMBRE 2026" | |
| ☐ | Pediatría B | 16 | Pediatría (PD001) | 13/03/2026 "Mesa Final 2do. turno Marzo" (2026) | |
| ☐ | Psicología Médica | 62 | Psicología Médica (PG001) | 24/03/2026 "EXAMEN FINAL JUEVES 26 DE MARZO 2026" | |
| ☐ | Psiquiatría | 31 | Psiquiatría II (P9002) | 21/10/2025 "Abierta mesa final octubre" (2025) | |
| ☐ | Salud Ambiental | 54 | Salud Ambiental (SA001) | 09/03/2023 "MESAS DE EXAMEN FINAL 2026" | |
| ☐ | Salud Pública | 75 | Salud Pública II (HG002) | — nenhuma pub. de finais | |
| ☐ | Salud y Medicina Comunitaria | 55 | Salud y Med. Comunitaria (S0003) | 09/03/2023 "MESAS DE EXAMEN FINAL 2026" | |
| ☐ | Seminarios de Investigación Científica | 87 | Seminario de Investigación (SIC01) | 09/09/2026 "FECHAS DE EXAMEN FINAL 2026 (set–dez)" | |
| ☐ | Terapia Intensiva | 28 | Terapia Intensiva (TIN01) | 06/02/2024 "EXAMEN FINAL 2026. LIBRE" | |
| ☐ | Urología | 38 | Urología (U0001) | 24/09/2026 "Tolerancia de horario para Parciales y Finales" (2026) | |

## Notas

1. **`fetch-finales.js` (Guaraní) descarta datas futuras** que não estén no Guaraní (política para a
   tabela legada). **Decisão do usuário (22/12/2026): manter as datas da Cartelera como estão e rodar
   o script SOMENTE em 2027, quando o SIU Guaraní lançar as datas oficiais** — nesse ponto as datas do
   Guaraní substituem/unem às da Cartelera (em caso de divergência, o Guaraní é a fonte oficial).
   **Não adaptar o script** para "preservar" as datas da Cartelera.
2. **MI291 (Medicina Interna II)** não recebeu as datas 2027: espelha MI191 (datas out–dez/2026
   idênticas entre os dois códigos), mas a suposição de calendário compartilhado não foi confirmada.
   Decidir com o usuário antes de popular.
3. **Sem página de cátedra mapeada na Cartelera** (não dá para re-verificar por aqui — monitorar
   Guaraní ou mapear IDs novos): Semiología A–F (SEM91), Calidad de la Atención Médica (CATME),
   Estadística Aplicada (EACS1), Informática Aplicada (IAA01), Introducción a la Epistemología
   (IES01), Nutrición Clínica (NUTRI).
4. Inmunología e Inglés Médico: as mesas únicas valem para Regular e Libre (ambas as chaves
   populadas no finales.json). Ciencias Exactas: Libre só herda a mesa de fevereiro.
5. Toxicología publicou "datas até o momento" — re-checar se houve complementação.
