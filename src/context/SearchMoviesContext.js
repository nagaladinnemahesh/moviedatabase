import {createContext} from 'react'

// create an empty context with default value
const SearchMovieContext = createContext({
  searchTerm: '',
  setSearchTerm: () => {},
})

export default SearchMovieContext
