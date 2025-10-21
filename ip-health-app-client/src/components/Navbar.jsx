import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import NotificationDropdown from "./NotificationDropdown";

export default function Navbar() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <a className="navbar-brand" href="/">IP Health</a>

      <div className="ms-auto d-flex align-items-center gap-2">
        {user ? (
          <>
            {}
            <NotificationDropdown />

            <button
              className="btn btn-light"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <a className="btn btn-light" href="/login">Login</a>
            <a className="btn btn-outline-light" href="/register">Register</a>
          </>
        )}
      </div>
    </nav>
  );
}