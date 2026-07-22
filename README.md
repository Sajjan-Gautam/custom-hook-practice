# 🌐 Custom `useFetch` Hook (React)

A React project that introduces custom hooks by building a reusable `useFetch` hook. Instead of repeating the same data-fetching logic across multiple components, this project extracts it into a single reusable hook and demonstrates its flexibility by consuming three different public APIs.

## ✨ Features

- Reusable custom `useFetch` hook
- Fetches data from multiple APIs
- Displays a random joke
- Displays a random user profile
- Displays a random dog image
- Loading and error state handling
- Refetch functionality for new data
- Clean and responsive UI

## 🧠 Concepts Practiced

- Creating custom React hooks
- Reusing logic across multiple components
- `useState` and `useEffect` inside custom hooks
- Fetching data from REST APIs
- Managing loading, success, and error states
- Returning reusable values from a custom hook
- Component composition
- Separation of concerns

## 🌍 APIs Used

### 😂 Random Joke API
Displays a random joke with its setup and punchline.

### 👤 Random User API
Displays a randomly generated user's:
- Profile photo
- Name
- Email
- Location

### 🐶 Dog API
Displays a random dog image with the ability to fetch another one.

## 📦 Tech Used

- React
- JavaScript (ES6+)
- Fetch API
- CSS or Tailwind CSS

## ▶️ How to Use

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`
4. Explore all three API examples
5. Generate new jokes, users, and dog images using the provided buttons

## 📚 Part of a Larger Series

This project is part of a structured React learning curriculum focused on building reusable and scalable applications. It introduces **custom hooks**, one of React's most powerful features, by extracting repeated fetching logic into a single reusable function that can be shared across multiple components. This pattern promotes cleaner code, better organization, and improved maintainability in real-world React applications.