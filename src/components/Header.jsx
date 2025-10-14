import {useTheme} from './useTheme'
const Header =()=>{

    const { theme, toggleTheme } = useTheme();
    
    return (
        <header>
            <h2> Mi App - Tema: {theme}</h2>
                <h1>🌼 El Mundo de Margarita 🌼</h1>
                <p>Artesanías hechas con amor 💕</p>
            <button onClick={toggleTheme}>Cambiar Tema</button>
        </header>
    )
}

export default Header;