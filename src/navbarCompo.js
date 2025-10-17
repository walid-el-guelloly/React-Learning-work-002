// import "./navbarCompoStyle.css"
let stylenav = {
    backgroundColor: '#0a716c',
    color: 'white',
    height: '40%',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '10px 10px 8px 10px #888888',
    

}
function NavbarCompo() {
  return (
    <div style={stylenav}>
        <h1 style={{fontSize: '50px'}}>Walid El Guelloly</h1>
    </div>
  );    
}

export default NavbarCompo;
