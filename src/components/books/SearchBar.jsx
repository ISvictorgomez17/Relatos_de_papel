import { Search } from 'lucide-react'
export default function SearchBar({ value, onChange }) {
  return <label className="search-bar">
    <Search size={19}/>
    <input value={value} 
      onChange={e => onChange(e.target.value)} 
      placeholder="Buscar por título de libro..." aria-label="Buscar por título"
    />
      {value && <button type="button" onClick={() => onChange('')}>Limpiar</button>}
  </label>
}
