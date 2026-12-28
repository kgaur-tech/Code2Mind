-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Topic" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "parentId" UUID,
    "name" VARCHAR(120) NOT NULL,
    "description" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Concept" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "topicId" UUID NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "slug" VARCHAR(180) NOT NULL,
    "explanation" TEXT,
    "notes" TEXT,
    "examples" JSONB NOT NULL DEFAULT '[]',
    "pseudocode" TEXT,
    "timeComplexity" VARCHAR(80),
    "spaceComplexity" VARCHAR(80),
    "status" VARCHAR(30) NOT NULL DEFAULT 'not_started',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Concept_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Topic_userId_displayOrder_idx" ON "Topic"("userId", "displayOrder");

-- CreateIndex
CREATE INDEX "Topic_parentId_userId_idx" ON "Topic"("parentId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Topic_id_userId_key" ON "Topic"("id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Topic_userId_name_key" ON "Topic"("userId", "name");

-- CreateIndex
CREATE INDEX "Concept_userId_updatedAt_idx" ON "Concept"("userId", "updatedAt");

-- CreateIndex
CREATE INDEX "Concept_topicId_userId_idx" ON "Concept"("topicId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Concept_userId_topicId_slug_key" ON "Concept"("userId", "topicId", "slug");

-- AddForeignKey
ALTER TABLE "Topic" ADD CONSTRAINT "Topic_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Topic" ADD CONSTRAINT "Topic_parentId_userId_fkey" FOREIGN KEY ("parentId", "userId") REFERENCES "Topic"("id", "userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Concept" ADD CONSTRAINT "Concept_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Concept" ADD CONSTRAINT "Concept_topicId_userId_fkey" FOREIGN KEY ("topicId", "userId") REFERENCES "Topic"("id", "userId") ON DELETE CASCADE ON UPDATE CASCADE;

