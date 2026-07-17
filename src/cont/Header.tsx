function Header ({toggleShow}){
    return(
        <>
        <header>
            <button onClick={toggleShow}>{toggleShow ? "show":"hide"}</button>
        </header>
        </>
    )
};
export default Header;