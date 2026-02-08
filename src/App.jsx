import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import { ShoppingCart } from 'lucide-react'

function App() {
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMenu()
  }, [])

  async function fetchMenu() {
    setLoading(true)
    const { data, error } = await supabase
      .from('menu_items')
      .select(`*, categories(name)`) // Join tabel kategori
      .order('name')
    
    if (error) console.log('Error:', error)
    else setMenu(data || [])
    setLoading(false)
  }

  if (loading) return <div style={{padding: 20}}>Sedang memuat menu...</div>

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', fontFamily: 'sans-serif', paddingBottom: '80px' }}>
      
      {/* HEADER */}
      <div style={{ background: '#d35400', color: 'white', padding: '15px', position: 'sticky', top: 0 }}>
        <h1 style={{ margin: 0, fontSize: '18px' }}>Bakso Mas Suhendra</h1>
        <small>Meja No. 5</small>
      </div>

      {/* DAFTAR MENU */}
      <div style={{ padding: '15px' }}>
        {menu.map((item) => (
          <div key={item.id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '15px', 
            marginBottom: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '12px', color: '#888' }}>{item.categories?.name}</div>
              <h3 style={{ margin: '5px 0' }}>{item.name}</h3>
              <div style={{ fontWeight: 'bold', color: '#d35400' }}>
                Rp {item.price.toLocaleString()}
              </div>
            </div>
            <button style={{ 
              background: '#ffe0b2', 
              color: '#d35400', 
              border: 'none', 
              width: '35px', 
              height: '35px', 
              borderRadius: '50%', 
              fontSize: '20px',
              cursor: 'pointer'
            }}>+</button>
          </div>
        ))}
      </div>

      {/* TOMBOL KERANJANG BAWAH */}
      <div style={{ 
        position: 'fixed', bottom: '20px', left: '20px', right: '20px', maxWidth: '440px', margin: '0 auto' 
      }}>
        <button style={{ 
          width: '100%', 
          background: '#d35400', 
          color: 'white', 
          padding: '15px', 
          borderRadius: '12px', 
          border: 'none', 
          fontWeight: 'bold',
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 12px rgba(211, 84, 0, 0.3)'
        }}>
          <span style={{ display: 'flex', gap: '10px' }}><ShoppingCart size={20}/> 0 Item</span>
          <span>Rp 0</span>
        </button>
      </div>

    </div>
  )
}

export default App