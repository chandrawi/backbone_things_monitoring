import { useNavigate } from "@solidjs/router";
import { user_logout } from "bbthings_grpc/auth";
import { session, setSession } from "~/lib/store";
import { useBbthings } from "~/context/BbthingsContext";

export default function Logout() {
  const navigate = useNavigate();

  const { authServer, unsetAuthToken, unsetResourceToken } = useBbthings();

  // logout using user_id and auth_token then delete saved tokens and user id
  user_logout(authServer(), {
    user_id: session().user ?? "",
    auth_token: authServer().auth_token
  }).then(() => {
    unsetAuthToken();
    unsetResourceToken();
    setSession({
      user: null,
      valid: false
    });
    navigate("/auth/login", {replace:true});
  }).catch((error) => {
    console.error(error);
    setSession({
      user: session().user,
      valid: false
    });
    navigate("/auth/login", {replace:true});
  });

  return (<></>);
}
