# 📚 DocMind AI

**DocMind AI** is a full-stack **PDF Question-Answering application** that allows users to upload PDF documents and chat with them using **Retrieval-Augmented Generation (RAG)**.

The application combines **React, Node.js, FastAPI, LangChain, Google Gemini, MongoDB, and ChromaDB** to provide context-aware answers based on uploaded documents.

---

## ✨ Features

* 🔐 User registration and login
* 🔑 JWT authentication with HTTP-only cookies
* 📄 Upload and manage PDF documents
* ⭐ Star important PDFs and conversations
* 💬 Chat with uploaded PDFs
* 🧠 RAG-based question answering
* 🔍 MMR-based document retrieval
* 📌 Persistent chat history
* 📊 Dashboard with PDF and chat statistics
* 👤 User profile management
* 🖼️ Profile image upload
* 🛡️ Request and file validation
* 📏 PDF size and page limits

---

## 🏗️ Architecture

```text
                    ┌───────────────────┐
                    │    React Client   │
                    │   Vite + React    │
                    └─────────┬─────────┘
                              │
                         REST API
                              │
                              ▼
                    ┌───────────────────┐
                    │  Node.js Backend  │
                    │ Express + MongoDB │
                    └─────────┬─────────┘
                              │
                              ▼
                    ┌───────────────────┐
                    │  FastAPI Service  │
                    │    RAG Pipeline   │
                    └─────────┬─────────┘
                              │
             ┌────────────────┼────────────────┐
             ▼                ▼                ▼
          PyMuPDF         ChromaDB        Gemini LLM
             │                │
             ▼                ▼
        Text Chunks      Vector Search
                              │
                              ▼
                       MMR Retrieval
                              │
                              ▼
                        RAG Response
```

---

## 🔄 RAG Pipeline

### PDF Processing

```text
PDF Upload
    ↓
PyMuPDF
    ↓
Text Extraction
    ↓
Text Chunking
    ↓
Gemini Embeddings
    ↓
ChromaDB
```

### Question Answering

```text
User Question
     ↓
Node.js Backend
     ↓
FastAPI AI Service
     ↓
ChromaDB Retrieval
     ↓
MMR
     ↓
Top Relevant Chunks
     ↓
Gemini LLM
     ↓
Generated Answer
     ↓
MongoDB
     ↓
React Client
```

The retriever uses the selected `pdfId` to ensure that the AI retrieves information only from the relevant PDF.

If the answer cannot be found in the retrieved context, the system responds:

> I couldn't find that information in the uploaded PDF.

---

## 🧠 RAG Configuration

```text
Search Type: MMR
Fetch Candidates: 20
Final Chunks: 5
Lambda: 0.7
Chunk Size: 1024
Chunk Overlap: 256
```

---

## 🛠️ Tech Stack

### Frontend

* React 19
* Vite
* React Router
* Tailwind CSS
* Axios
* React Hook Form
* Zod
* React Toastify
* Lucide React

### Backend

* Node.js
* Express 5
* MongoDB
* Mongoose
* JWT
* bcrypt
* Multer
* Axios
* Zod

### AI Service

* Python
* FastAPI
* LangChain
* Google Gemini
* ChromaDB
* PyMuPDF
* Uvicorn

---

## 🗄️ Database Design

The application uses four main MongoDB collections:

```text
User
 │
 ├── PDFs
 │    └── Chats
 │         └── Chat Messages
 │
 └── Chats
```

### User

```text
username
email
password
bio
profileImage
createdAt
updatedAt
```

### PDF

```text
userId
pages
url
originalName
storedName
size
mimeType
status
starred
createdAt
updatedAt
```

### Chat

```text
title
userId
pdfId
starred
createdAt
updatedAt
```

### ChatMessage

```text
chatId
query
answer
createdAt
updatedAt
```

---

## 📁 Project Structure

```text
DocMind-AI/
│
├── client/                 # React frontend
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── routes/
│       ├── utils/
│       └── validations/
│
├── server/                 # Node.js backend
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── validations/
│
└── ai-service/             # FastAPI RAG service
    ├── routes/
    └── services/
        ├── embedding.py
        ├── ingestion.py
        ├── llm.py
        ├── rag_service.py
        └── retrieval.py
```

---

## 🔌 Main API Endpoints

### Authentication

```http
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
```

### Users

```http
GET   /api/v1/users/me
PATCH /api/v1/users/profile
PATCH /api/v1/users/profile-image
```

### PDFs

```http
GET   /api/v1/pdfs
GET   /api/v1/pdfs/star
GET   /api/v1/pdfs/recent
POST  /api/v1/pdfs/upload
PATCH /api/v1/pdfs/:pdfId/star
```

### Chats

```http
GET   /api/v1/chats
GET   /api/v1/chats/star
GET   /api/v1/chats/recent
GET   /api/v1/chats/:chatId/messages
POST  /api/v1/chats
PATCH /api/v1/chats/:chatId/star
```

### AI Service

```http
POST /api/v1/upload/
POST /api/v1/chat/
```

---

## ⚙️ Environment Variables

### Client

Create `client/.env`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

### Server

Create `server/.env`:

```env
PORT=4000
CLIENT_URL=http://localhost:5173

MONGO_DB_URL=your_mongodb_connection_string

TOKEN_SECRET=your_jwt_secret
SIGNED_COOKIE_SECRET=your_cookie_secret

AI_SERVICE_URL=http://localhost:8000
```

### AI Service

Create `ai-service/.env`:

```env
GOOGLE_API_KEY=your_google_api_key
BACKEND_URL=http://localhost:4000
```

> ⚠️ Never commit API keys, database credentials, or JWT secrets to GitHub.

---

## 🚀 Installation

### Prerequisites

Make sure you have:

* Node.js
* npm
* Python 3.10+
* MongoDB
* Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/guptamarcos/DocMind-AI
cd DocMind-AI
```

### 2. Start Frontend

```bash
cd client
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

### 3. Start Backend

Open another terminal:

```bash
cd server
npm install
npm run dev
```

Backend:

```text
http://localhost:4000
```

### 4. Start AI Service

Open another terminal:

```bash
cd ai-service

python -m venv venv
```

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / macOS

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start FastAPI:

```bash
uvicorn app:app --reload --port 8000
```

AI Service:

```text
http://localhost:8000
```

---

## 👨‍💻 Application Flow

```text
1. Register / Login
        ↓
2. Upload PDF
        ↓
3. PDF is processed
        ↓
4. Text is extracted and chunked
        ↓
5. Embeddings are generated
        ↓
6. Vectors are stored in ChromaDB
        ↓
7. User asks a question
        ↓
8. Relevant chunks are retrieved
        ↓
9. Gemini generates an answer
        ↓
10. Conversation is stored
```

---

## 🔒 Security

The application implements:

* JWT authentication
* HTTP-only cookies
* Signed cookies
* bcrypt password hashing
* Protected API routes
* Zod request validation
* PDF MIME-type validation
* PDF size restrictions
* PDF page restrictions
* CORS configuration

---

## 🚧 Future Improvements

* [ ] Improve resource authorization checks
* [ ] Delete PDF embeddings when a PDF is removed
* [ ] Add pagination and search
* [ ] Add streaming AI responses
* [ ] Move PDF processing to background jobs
* [ ] Improve error recovery
* [ ] Move local file storage to cloud storage
* [ ] Use persistent/managed vector storage for production

---

## 📌 Why This Project?

DocMind AI demonstrates practical experience with:

* Full-stack development
* REST API design
* Authentication
* MongoDB data modeling
* File uploads
* Python microservices
* FastAPI
* LangChain
* Embeddings
* Vector databases
* RAG
* MMR retrieval
* LLM integration
* Document processing
* Persistent chat systems

---

## 📝 Resume Description

**DocMind AI — Full-Stack RAG Document Assistant**

> Built a full-stack PDF question-answering platform using React, Node.js, FastAPI, LangChain, Gemini, and ChromaDB, implementing PDF ingestion, embeddings, MMR-based retrieval, context-grounded generation, JWT authentication, PDF management, and persistent chat history.

---

## 👤 Author

**Gauri Shankar**
