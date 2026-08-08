# DocMind AI

DocMind AI is a full-stack **PDF question-answering application** that allows users to upload PDF documents and chat with them using a Retrieval-Augmented Generation (RAG) pipeline.

The project is split into three services:

- **React client** — user interface and API communication
- **Node.js/Express server** — authentication, user data, PDF/chat management, and orchestration
- **FastAPI AI service** — PDF ingestion, embeddings, vector search, and LLM-powered answers

---

## Features

### Authentication & User Management

- User registration and login
- JWT-based authentication
- HTTP-only signed authentication cookie
- Password hashing with bcrypt
- Protected routes
- Profile information updates
- Profile image upload
- Logout

### PDF Management

- Upload PDF documents
- PDF-only file validation
- Maximum PDF upload size of **50 MB**
- Maximum AI-processing limit of **500 pages**
- PDF metadata storage
- PDF processing status tracking
- View uploaded documents
- Star/unstar PDFs
- View recently uploaded PDFs
- View starred PDFs

### AI Document Chat

- Create a conversation for a PDF
- Ask questions about an uploaded PDF
- Continue an existing conversation
- Store questions and generated answers
- Retrieve previous chat messages
- Star/unstar conversations
- View recent chats
- View starred chats

### RAG Pipeline

The AI service uses:

- PyMuPDF for PDF loading
- Recursive character text splitting
- Google Gemini embeddings
- ChromaDB for vector storage
- MMR-based retrieval
- Google Gemini chat model
- LangChain for RAG orchestration

The model is instructed to answer **only from the retrieved PDF context** and return a fallback message when the answer cannot be found in the uploaded document.

### Dashboard

The dashboard exposes:

- Total PDFs
- Total chats
- Total chat messages
- Total PDF storage used
- Recent PDFs
- Recent chats

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | UI |
| Vite | Frontend build tool |
| React Router | Routing |
| Tailwind CSS | Styling |
| Axios | HTTP requests |
| React Hook Form | Form handling |
| Zod | Validation |
| React Toastify | Notifications |
| Lucide React | Icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express 5 | REST API |
| MongoDB | Application database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| bcrypt | Password hashing |
| Multer | File uploads |
| Axios | Communication with AI service |
| Zod | Request validation |

### AI Service

| Technology | Purpose |
|---|---|
| Python | AI service runtime |
| FastAPI | AI REST API |
| LangChain | RAG orchestration |
| LangChain Google GenAI | Gemini integration |
| Google Gemini | Embeddings and LLM |
| ChromaDB | Vector database |
| PyMuPDF | PDF extraction |
| RecursiveCharacterTextSplitter | Text chunking |
| Uvicorn | ASGI server |

---

## Architecture

```text
                         ┌──────────────────────┐
                         │      React Client    │
                         │      Vite + React    │
                         └──────────┬───────────┘
                                    │
                                    │ REST API
                                    ▼
                         ┌──────────────────────┐
                         │   Node.js Backend    │
                         │ Express + MongoDB     │
                         │ Authentication        │
                         │ PDF / Chat APIs      │
                         └───────┬─────────┬────┘
                                 │         │
                    PDF upload   │         │ Chat question
                                 │         │
                                 ▼         ▼
                         ┌──────────────────────┐
                         │     FastAPI AI       │
                         │      Service         │
                         └──────────┬───────────┘
                                    │
                    ┌───────────────┼────────────────┐
                    │               │                │
                    ▼               ▼                ▼
               PyMuPDF        Gemini Embeddings   Gemini LLM
                    │               │                │
                    ▼               ▼                │
              Text Chunks ───► ChromaDB ◄───────────┘
                                    │
                                    ▼
                              MMR Retrieval
                                    │
                                    ▼
                              RAG Answer
```

---

## Application Flow

### 1. User Registration / Login

```text
User
 │
 ▼
React Client
 │
 ▼
Express API
 │
 ├── Validate request
 ├── Check/create user
 ├── Hash password
 └── Generate JWT
 │
 ▼
Signed HTTP-only Cookie
```

The backend stores the JWT in a signed HTTP-only cookie. Protected endpoints use the authentication middleware to verify the token and load the current user.

---

### 2. PDF Upload Flow

```text
User selects PDF
       │
       ▼
React Client
       │
       ▼
POST /api/v1/pdfs/upload
       │
       ▼
Multer saves PDF
       │
       ▼
Extract PDF metadata
       │
       ▼
Create PDF document in MongoDB
       │
       ▼
POST to FastAPI AI service
       │
       ▼
Load PDF with PyMuPDF
       │
       ▼
Split text into chunks
       │
       ▼
Generate Gemini embeddings
       │
       ▼
Store vectors in ChromaDB
       │
       ▼
Mark PDF as ready
```

The current chunking configuration is:

```text
chunk_size     = 1024
chunk_overlap  = 256
```

Each chunk receives metadata including:

```text
pdfId
chunk
```

The `pdfId` metadata is later used to restrict retrieval to the selected document.

---

### 3. Question Answering Flow

```text
User asks question
       │
       ▼
React Client
       │
       ▼
POST /api/v1/chats
       │
       ▼
Express Backend
       │
       ├── Create/find chat
       ├── Store user question
       │
       ▼
FastAPI AI Service
       │
       ▼
ChromaDB Retriever
       │
       ├── Filter by pdfId
       ├── Fetch 20 candidates
       └── Select 5 using MMR
       │
       ▼
Retrieved document context
       │
       ▼
Prompt + Context + Question
       │
       ▼
Gemini Chat Model
       │
       ▼
Generated answer
       │
       ▼
Express Backend
       │
       ▼
Store answer in MongoDB
       │
       ▼
React Client
```

---

## RAG Configuration

DocMind AI uses **Maximum Marginal Relevance (MMR)** retrieval.

Current configuration:

```python
search_type = "mmr"

k = 5
fetch_k = 20
lambda_mult = 0.7
```

In simple terms:

1. Retrieve 20 potentially relevant chunks.
2. MMR balances relevance and diversity.
3. Select the best 5 chunks.
4. Pass those chunks to the Gemini model.
5. Generate the answer using the retrieved context.

The retriever also applies a metadata filter:

```text
pdfId == selected PDF ID
```

This prevents the question from retrieving chunks belonging to other PDFs.

---

## AI Prompt Behavior

The RAG prompt explicitly instructs the model to use the supplied context.

If the answer cannot be found in the retrieved context, the model is instructed to respond:

```text
I couldn't find that information in the uploaded PDF.
```

This reduces the chance of the model answering unrelated questions from its general knowledge.

---

## Project Structure

```text
DocMind-AI/
│
├── ai-service/
│   ├── app.py
│   ├── requirements.txt
│   │
│   ├── routes/
│   │   ├── chat.py
│   │   └── upload.py
│   │
│   └── services/
│       ├── embedding.py
│       ├── ingestion.py
│       ├── llm.py
│       ├── rag_service.py
│       └── retrieval.py
│
├── client/
│   ├── package.json
│   ├── vite.config.js
│   │
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── routes/
│       ├── utils/
│       ├── validations/
│       ├── App.jsx
│       └── main.jsx
│
└── server/
    ├── package.json
    ├── server.js
    │
    └── src/
        ├── config/
        ├── controllers/
        ├── middlewares/
        ├── models/
        ├── routes/
        ├── services/
        ├── utils/
        └── validations/
```

---

## Database Design

MongoDB currently contains four main collections.

### User

```text
User
├── username
├── email
├── password
├── bio
├── profileImage
│   ├── url
│   └── filename
├── createdAt
└── updatedAt
```

### PDF

```text
Pdf
├── userId
├── pages
├── url
├── storedName
├── originalName
├── size
│   ├── bytes
│   └── formatted
├── mimeType
├── status
├── starred
├── createdAt
└── updatedAt
```

Possible PDF states:

```text
uploading
processing
ready
failed
```

### Chat

```text
Chat
├── title
├── userId
├── pdfId
├── starred
├── createdAt
└── updatedAt
```

### ChatMessage

```text
ChatMessage
├── chatId
├── query
├── answer
├── createdAt
└── updatedAt
```

Relationship:

```text
User
 ├── PDFs
 │     └── Chats
 │           └── Chat Messages
 │
 └── Chats
```

---

## API Endpoints

### Authentication

Base URL:

```text
/api/v1/auth
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a user |
| POST | `/login` | Login |
| POST | `/logout` | Logout |

---

### User

Base URL:

```text
/api/v1/users
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/me` | Get current user |
| PATCH | `/profile` | Update profile |
| PATCH | `/profile-image` | Update profile image |

All user endpoints require authentication.

---

### PDFs

Base URL:

```text
/api/v1/pdfs
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get user's PDFs |
| GET | `/star` | Get starred PDFs |
| GET | `/recent` | Get recent PDFs |
| POST | `/upload` | Upload a PDF |
| PATCH | `/:pdfId/star` | Toggle PDF starred state |

---

### Chats

Base URL:

```text
/api/v1/chats
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get user's chats |
| GET | `/star` | Get starred chats |
| GET | `/recent` | Get recent chats |
| GET | `/:chatId/messages` | Get chat messages |
| POST | `/` | Create chat/send question |
| PATCH | `/:chatId/star` | Toggle chat starred state |

---

### Dashboard

```text
GET /api/v1/dashboard
```

Returns dashboard statistics such as:

- Total PDFs
- Total chats
- Total messages
- Storage used

---

### AI Service

#### Upload / Ingestion

```text
POST /api/v1/upload/
```

Request:

```json
{
  "pdfId": "PDF_ID",
  "pdfPath": "/path/to/file.pdf"
}
```

#### Chat

```text
POST /api/v1/chat/
```

Request:

```json
{
  "pdfId": "PDF_ID",
  "question": "What is this document about?"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "answer": "..."
  }
}
```

---

## Environment Variables

### Client

Create:

```text
client/.env
```

```env
VITE_BACKEND_URL=http://localhost:4000
```

### Server

Create:

```text
server/.env
```

Required variables used by the code include:

```env
PORT=4000
CLIENT_URL=http://localhost:5173

MONGO_DB_URL=your_mongodb_connection_string

TOKEN_SECRET=your_jwt_secret
SIGNED_COOKIE_SECRET=your_cookie_secret

AI_SERVICE_URL=http://localhost:8000

PRODUCTION_ENV=development
```

### AI Service

Create:

```text
ai-service/.env
```

```env
GOOGLE_API_KEY=your_google_api_key
BACKEND_URL=http://localhost:4000
```

Do not commit real API keys, database credentials, JWT secrets, or cookie secrets to Git.

---

## Installation

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Python 3.10+
- MongoDB
- A Google Gemini API key

---

## 1. Clone the Repository

```bash
git clone <your-repository-url>
cd DocMind-AI
```

---

## 2. Install Client Dependencies

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

The Vite development server will normally run on:

```text
http://localhost:5173
```

---

## 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

Start in development mode:

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

The backend defaults to:

```text
http://localhost:4000
```

---

## 4. Install AI Service Dependencies

Open another terminal:

```bash
cd ai-service
```

Create a virtual environment:

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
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

The AI service will run on:

```text
http://localhost:8000
```

---

## Running the Complete Application

You need three processes running:

### Terminal 1 — Frontend

```bash
cd client
npm run dev
```

### Terminal 2 — Node.js Backend

```bash
cd server
npm run dev
```

### Terminal 3 — AI Service

```bash
cd ai-service
uvicorn app:app --reload --port 8000
```

Then open:

```text
http://localhost:5173
```

---

## Security

The project already implements several useful security practices:

- Password hashing with bcrypt
- JWT authentication
- HTTP-only cookies
- Signed cookies
- Protected Express routes
- Request validation with Zod
- PDF MIME-type validation
- PDF upload size restriction
- PDF page-count restriction
- CORS configuration

However, before production deployment, additional authorization and security hardening is recommended.

---

## Important Implementation Notes

### Local Vector Storage

ChromaDB is currently configured with:

```text
./vector_db
```

This means the vector store is local to the AI service environment.

For production, consider a managed or persistent vector database depending on deployment requirements.

### PDF Storage

Uploaded PDFs are currently stored on the backend filesystem:

```text
server/src/uploads/pdfs
```

This is convenient for local development but is not ideal for horizontally scaled production deployments.

A cloud object-storage solution can be introduced later.

---

## Current Limitations / Future Improvements

The codebase is functional, but several areas are worth improving before calling it production-ready.

### 1. Authorization Checks

Some operations such as toggling a PDF/chat's starred state should verify that the resource belongs to the authenticated user.

For example, the current PDF star operation looks up the PDF by ID without directly checking `userId`.

Recommended approach:

```js
Pdf.findOne({
  _id: pdfId,
  userId: req.user._id
});
```

The same principle should be applied to chat operations.

### 2. Chat Message Authorization

`getChatMessages()` receives the authenticated user but currently does not use that user to verify ownership of the requested chat.

A safer query should verify:

```text
chatId + userId
```

before returning messages.

### 3. Vector Cleanup

The current client notes already identify an important missing feature:

> Remove PDF chunks from the vector database when a PDF is deleted.

A production version should implement vector-document lifecycle management so deleted documents do not leave stale embeddings.

### 4. Pagination and Search

The current PDF and chat APIs return collections without pagination.

For larger datasets, implement:

```text
page
limit
search
sort
```

This is particularly important for:

- Chat history
- PDF library
- Starred items

### 5. Faster Chat Response

The current chat flow waits synchronously for the AI service response.

Streaming responses could improve the user experience:

```text
User question
      ↓
Backend
      ↓
AI service
      ↓
Token stream
      ↓
Frontend
```

### 6. Background PDF Processing

PDF ingestion currently occurs as part of the upload request.

For larger PDFs, a background job architecture would be more reliable:

```text
Upload
  ↓
Save PDF
  ↓
Queue job
  ↓
Worker
  ↓
Extract
  ↓
Chunk
  ↓
Embed
  ↓
Store vectors
  ↓
ready
```

Redis + BullMQ/Celery or another queue system could be introduced.

### 7. Error Recovery

If AI ingestion fails after the MongoDB PDF record is created, the PDF can remain in a processing state.

A robust implementation should explicitly update the status:

```text
processing → ready
processing → failed
```

and store an optional processing error.

---

## Development Scripts

### Client

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Server

```bash
npm run dev
npm start
```

---

## Example Usage

1. Create an account.
2. Log in.
3. Open the document section.
4. Upload a PDF.
5. Wait until the document is processed.
6. Open a chat for the PDF.
7. Ask a question about the document.
8. DocMind retrieves relevant chunks from ChromaDB.
9. Gemini generates an answer using the retrieved context.
10. The conversation is stored for later access.
11. Star important PDFs or conversations for quick access.

---

## Why This Project Is Resume-Worthy

DocMind AI demonstrates more than a simple LLM API integration.

It combines:

- Full-stack React development
- REST API design
- Authentication and authorization
- MongoDB data modeling
- File uploads
- Python microservices
- FastAPI
- LangChain
- Embeddings
- Vector databases
- RAG
- MMR retrieval
- LLM integration
- API-to-API communication
- Document processing
- Persistent chat history

A concise resume description could be:

> **DocMind AI — Full-Stack RAG Document Assistant:** Built a full-stack PDF question-answering platform using React, Node.js, FastAPI, LangChain, Gemini, and ChromaDB, implementing document ingestion, embeddings, MMR-based retrieval, context-grounded generation, JWT authentication, persistent chat history, and PDF management.

---

## License

This project currently does not specify a dedicated open-source license.

If you plan to publish the repository publicly, add an appropriate `LICENSE` file.

---

## Author

**Gauri Shankar**

