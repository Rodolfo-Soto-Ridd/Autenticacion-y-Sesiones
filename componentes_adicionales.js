function UserMenu() {
  const { user, logout, hasRole } = useAuth();

  return (
    <div className="user-menu">
      {user && (
        <>
          <span>Hola, {user.nombre}</span>
          <button onClick={logout}>Cerrar sesión</button>
          {hasRole('admin') && (
            <Link to="/admin">Panel Admin</Link>
          )}
        </>
      )}
    </div>
  );
}