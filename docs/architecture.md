# Athena Architecture

## Vision

Athena is an enterprise-grade Advanced RAG platform built using
TypeScript and Node.js.

The project focuses on clean architecture, modularity and
production-ready engineering practices.

---

## Current Architecture

Client

↓

Express

↓

Routes

↓

Controllers

↓

Services

↓

LLM Provider

↓

OpenAI / Mock

---

## Module Structure

Every AI capability follows:

step-back/

controller

service

prompt

types

route

index

Future modules:

rewrite

hyde

translation

routing

reranking

guardrails

---

## Provider Architecture

LLMProvider Interface

↓

OpenAI

↓

Mock

Future:

Claude

Gemini

Ollama

Azure OpenAI