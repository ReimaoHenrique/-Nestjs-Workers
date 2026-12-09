-- CreateTable
CREATE TABLE IF NOT EXISTS "obras" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "numeroContrato" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "contratante" TEXT NOT NULL,
    "responsavelNome" TEXT NOT NULL,
    "responsavelId" TEXT,
    "endereco" TEXT NOT NULL,
    "bairro" TEXT,
    "cidade" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "dataInicio" DATETIME NOT NULL,
    "previsaoTermino" DATETIME,
    "prazoContratualDias" INTEGER NOT NULL,
    "prazoDecorridoDias" INTEGER NOT NULL DEFAULT 0,
    "prazoAVencerDias" INTEGER NOT NULL DEFAULT 0,
    "percentualPrazoDecorrido" REAL NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'EM_ANDAMENTO',
    "observacao" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "obras_numeroContrato_key" ON "obras"("numeroContrato");

-- CreateTable
CREATE TABLE IF NOT EXISTS "diarios_obra" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "numeroSequencial" INTEGER NOT NULL,
    "data" DATETIME NOT NULL,
    "diaSemana" TEXT,
    "status" TEXT NOT NULL DEFAULT 'RASCUNHO',
    "horaEntrada" TEXT,
    "horaSaida" TEXT,
    "intervaloInicio" TEXT,
    "intervaloFim" TEXT,
    "horasTrabalhadas" TEXT,
    "observacoesGerais" TEXT,
    "criadoPorNome" TEXT,
    "criadoPorId" TEXT,
    "atualizadoPorNome" TEXT,
    "atualizadoPorId" TEXT,
    "obraId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "diarios_obra_obraId_fkey" FOREIGN KEY ("obraId") REFERENCES "obras" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "diarios_obra_obraId_numeroSequencial_key" ON "diarios_obra"("obraId", "numeroSequencial");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "diarios_obra_obraId_data_key" ON "diarios_obra"("obraId", "data");

-- CreateTable
CREATE TABLE IF NOT EXISTS "registros_clima" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "turno" TEXT NOT NULL,
    "tempo" TEXT,
    "condicao" TEXT NOT NULL DEFAULT 'CLARO',
    "praticavel" BOOLEAN NOT NULL DEFAULT true,
    "observacao" TEXT,
    "diarioId" TEXT NOT NULL,
    CONSTRAINT "registros_clima_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "registros_clima_diarioId_turno_key" ON "registros_clima"("diarioId", "turno");

-- CreateTable
CREATE TABLE IF NOT EXISTS "efetivos_diario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "funcao" TEXT NOT NULL,
    "categoria" TEXT NOT NULL DEFAULT 'PROPRIA',
    "empresa" TEXT,
    "quantidade" INTEGER NOT NULL DEFAULT 0,
    "diarioId" TEXT NOT NULL,
    CONSTRAINT "efetivos_diario_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "equipamentos_diario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "descricao" TEXT NOT NULL,
    "quantidade" INTEGER NOT NULL DEFAULT 1,
    "horaInicio" TEXT,
    "horaFim" TEXT,
    "totalHoras" REAL,
    "observacao" TEXT,
    "diarioId" TEXT NOT NULL,
    CONSTRAINT "equipamentos_diario_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "atividades_executadas" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "item" TEXT,
    "descricao" TEXT NOT NULL,
    "realizado" TEXT,
    "porcentagem" REAL,
    "status" TEXT NOT NULL DEFAULT 'EM_ANDAMENTO',
    "bloco" TEXT,
    "pavimento" TEXT,
    "unidadeLocal" TEXT,
    "localDetalhe" TEXT,
    "horaInicio" TEXT,
    "horaFim" TEXT,
    "totalHoras" REAL,
    "comentario" TEXT,
    "maoDeObraResumo" TEXT,
    "camposPersonalizados" TEXT,
    "diarioId" TEXT NOT NULL,
    CONSTRAINT "atividades_executadas_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "ocorrencias_diario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tipo" TEXT NOT NULL DEFAULT 'OUTROS',
    "descricao" TEXT NOT NULL,
    "tags" TEXT,
    "horaInicio" TEXT,
    "horaFim" TEXT,
    "totalHoras" REAL,
    "camposPersonalizados" TEXT,
    "impactaPrazo" BOOLEAN NOT NULL DEFAULT false,
    "diarioId" TEXT NOT NULL,
    CONSTRAINT "ocorrencias_diario_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "comentarios_diario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "autorNome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "dataHora" DATETIME,
    "camposPersonalizados" TEXT,
    "diarioId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "comentarios_diario_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "fotos_diario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fotoId" TEXT NOT NULL,
    "url" TEXT,
    "bloco" TEXT,
    "pavimento" TEXT,
    "unidadeLocal" TEXT,
    "legenda" TEXT,
    "latitude" REAL,
    "longitude" REAL,
    "dataCaptura" DATETIME,
    "diarioId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "fotos_diario_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "assinaturas_diario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "papel" TEXT NOT NULL,
    "signatarioNome" TEXT NOT NULL,
    "signatarioId" TEXT,
    "assinaturaUrl" TEXT,
    "assinaturaSvg" TEXT,
    "hashValidacao" TEXT,
    "assinadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diarioId" TEXT NOT NULL,
    CONSTRAINT "assinaturas_diario_diarioId_fkey" FOREIGN KEY ("diarioId") REFERENCES "diarios_obra" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "assinaturas_diario_diarioId_papel_signatarioNome_key" ON "assinaturas_diario"("diarioId", "papel", "signatarioNome");
