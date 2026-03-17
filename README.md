# gRPC Tutorial with Next.js and TypeScript

This tutorial demonstrates how to build a gRPC service with a TypeScript server and a Next.js client application. The example implements a coffee ordering system that showcases both unary and server streaming gRPC patterns.

## Project Structure

```
grpc-tutorial/
├── server/                 # gRPC server implementation
│   ├── index.ts           # Main server file
│   ├── protos/            # Protocol buffer definitions
│   └── package.json       # Server dependencies
└── client/                # Next.js client application
    ├── app/               # Next.js app directory
    │   ├── price/         # Coffee price calculation page
    │   ├── randomFlavors/ # Streaming flavors page
    │   └── api/           # API routes
    ├── protos/            # Generated types and client
    └── package.json       # Client dependencies
```

## Features

### 1. Unary RPC - Coffee Price Calculator

- **Endpoint**: `/price`
- **Functionality**: Calculate total price based on number of coffees
- **Pattern**: Simple request-response
- **Implementation**: Server action with form submission

### 2. Server Streaming RPC - Random Flavors

- **Endpoint**: `/randomFlavors`
- **Functionality**: Stream random flavor IDs from server to client
- **Pattern**: Single request, multiple responses
- **Implementation**: Real-time streaming with React hooks

## Protocol Buffer Definition

The service is defined in `coffee.proto`:

```protobuf
service Coffee {
  rpc Price(PriceRequest) returns (PriceResponse) {};
  rpc RandomFlavors(FlavorRequest) returns (stream FlavorResponse) {};
}
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### 1. Start the gRPC Server

```bash
cd server
npm install
npm run serve
```

The server will start on port `8082`.

### 2. Start the Next.js Client

```bash
cd client
npm install
npm run dev
```

The client will start on port `3000`.

### 3. Generate Protocol Buffer Types (if needed)

**Server:**

```bash
cd server
npm run proto:gen
```

**Client:**

```bash
cd client
npm run proto:types
```

## Usage Examples

### Coffee Price Calculator

1. Navigate to `http://localhost:3000/price`
2. Enter the number of coffees you want
3. Click "Get order price" to see the total cost ($20 per coffee)

### Random Flavors Stream

1. Navigate to `http://localhost:3000/randomFlavors`
2. Click "Get Random Flavors" to start the stream
3. Watch as random flavor IDs appear in real-time

## Technical Implementation

### Server Architecture

- **Framework**: Node.js with `@grpc/grpc-js`
- **Language**: TypeScript
- **Port**: 8082
- **Security**: Insecure credentials (development only)

### Client Architecture

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **gRPC Client**: `@grpc/grpc-js` with generated types

### Key Components

#### Server (`server/index.ts`)

- Implements `Price` method for unary RPC
- Implements `RandomFlavors` method for server streaming
- Uses `setInterval` to simulate streaming data

#### Client Price Page (`client/app/price/page.tsx`)

- Server-side form handling with Next.js actions
- Calls gRPC service via server action
- Displays calculated price

#### Client Streaming Page (`client/app/randomFlavors/page.tsx`)

- Client-side streaming with React hooks
- Uses Fetch API with ReadableStream
- Real-time UI updates

### Data Flow

1. **Unary RPC Flow**:

   ```
   Form Submit → Server Action → gRPC Client → gRPC Server → Response → UI Update
   ```

2. **Streaming RPC Flow**:
   ```
   Button Click → API Route → gRPC Stream → Transform Stream → Client Stream → UI Updates
   ```

## Development Notes

- The tutorial uses insecure gRPC credentials for simplicity
- Protocol buffer types are auto-generated for type safety
- The client uses both server actions and API routes to demonstrate different patterns
- Streaming is implemented using Node.js Transform streams and Web Streams API

## Learn More

This tutorial is based on the article: [Is gRPC an Alternative to REST for Front-end Developers?](https://tech.metalab.com/is-grpc-an-alternative-to-rest-for-front-end-developers-de40edb8e19d)
