
import { ApolloProvider } from '@apollo/client';
import { client } from './apolloClient';
import { BookList } from './components/BookList';
import './App.css';


function App() {
  return (
    <ApolloProvider client={client}>
      <div className="App">
        <header className="app-header">
          <h1>📚 Book Review App</h1>
          <p>Discover and review your favorite books</p>
        </header>
        <main>
          <BookList />
        </main>
      </div>
    </ApolloProvider>
  );
}

export default App;