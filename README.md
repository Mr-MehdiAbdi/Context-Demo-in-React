# React Context API - Learning Project

A minimal and simple project to learn and understand the **Context API** concept in React.

## 📚 What is Context API?

Context API is a tool in React for sharing data between components without the need for prop drilling.

### The Problem It Solves:

```
App
├── Component A
│   └── Component B
│       └── Component C (needs data from App)
```

Without Context, you need to pass data through all components: App → A → B → C.

### With Context, we have direct access:

```
App (Provider)
├── Component C (Consumer - direct access)
```

## 🏗️ Project Structure

```
src/
├── AuthContext.jsx          # Define Context
├── App.jsx                  # Root component - Provider
├── App.css                  # Styles
├── components/
│   ├── Header.jsx          # Header - uses Context (useContext)
│   └── Profile.jsx         # Profile - reads and updates Context
├── main.jsx
└── index.css
```

## 🔑 Key Concepts

### 1. **createContext** - Create a Context

```javascript
const AuthContext = createContext(null);
```

### 2. **Provider** - Provide data to components

```javascript
<AuthContext.Provider value={{ user, setUser }}>
  <App />
</AuthContext.Provider>
```

### 3. **useContext** - Consume context data

```javascript
const { user, setUser } = useContext(AuthContext);
```

## 💻 How to Use

### Prerequisites:

- Node.js (v16+)

### Installation and Running:

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## ✨ Important Notes

- ✅ Context is suitable for global data (theme, auth, language, etc.)
- ❌ For frequently changing data, Redux or Zustand might be better
- 💡 You can have multiple contexts
- 🔄 Changes in context value will re-render all consumers

## 📝 Important Files

- **AuthContext.jsx**: Context definition
- **App.jsx**: Root component with Provider
- **components/Header.jsx**: Consuming Context
- **components/Profile.jsx**: Reading and updating Context
